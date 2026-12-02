# Changed — Bundle Modifications Report (Part 029 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `29 / 79` (**329** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (518 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 303. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10935-L10953` → after: `L38521-L38529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38521-L38529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38521-L38529) · [Before (L10935-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10935-L10953)

```diff
-       let {
-         count: Lr,
-         claiming: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return 0 === Lr ? null : (0, yr.jsx)(Rr.j, {
-         className: "SeasonPassClaimAllButton",
-         loading: tr,
-         onClick: () => {
-           fN.f.claimAll().catch((rr => {
-             console.error("Failed to claim all season pass rewards", rr)
-           }))
-         },
-         children: pr("seasonPass:claimAll", {
- ... (3 more removed lines; see GitHub link above)
+       let oU = nU.get(UU);
+       if (void 0 === oU) {
+         var yU, qU;
+         oU = pU(UU.blendWeight) + (null !== (yU = null === (qU = UU.animTimeUpdate) || void 0 === qU ? void 0 : qU.cost) && void 0 !== yU ? yU : 0);
+         for (const yU of UU.bones)
+           for (const UU of [yU.rotation, yU.position, yU.scale]) null !== UU && (oU += hU(UU));
+         nU.set(UU, oU)
+       }
+       return oU
```

#### 304. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L10957-L11047` → after: `L38533-L38538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38533-L38538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38533-L38538) · [Before (L10957-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L10957-L11047)

```diff
-       let {
-         view: Lr,
-         claiming: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)(), {
-         userContext: sr
-       } = (0, vr.b)(), {
-         config: Kr,
-         state: Cr,
-         tier: Sr,
-         xpIntoTier: Rr,
-         xpForNextTier: Nr
-       } = Lr, qr = Date.now(), Br = (0, EN.j)(Lr, qr), ar = Sr >= Kr.tierCount, er = Br && !ar && Nr > 0, Zr = Nr > 0 && !ar ? Math.min(100, Rr / Nr * 100) : 100, wr = null !== Lr.xpBoost && Lr.xpBoost.endsAtMs > qr ? Lr.xpBoost : null;
-       return (0, yr.jsxs)("header", {
- ... (75 more removed lines; see GitHub link above)
+       let oU = 0,
+         yU = !1;
+       for (const DU of UU.keyframes) oU = Math.max(oU, PU(DU.pre) + (DU.hasPrePost ? PU(DU.post) : 0)), yU ||= DU.catmullRom;
+       const qU = UU.keyframes.length,
+         RU = Math.ceil(Math.log2(qU));
+       return yU && qU > 1 ? VU + RU + (qU >= 3 ? MU : qU) * oU : DU + RU + Math.min(kU, qU) * oU
```

#### 305. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11060-L11082` → after: `L38542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38542) · [Before (L11060-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11060-L11082)

```diff
-       let {
-         reward: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)(), {
-         userContext: pr
-       } = (0, vr.b)(), sr = (0, Zr.c)(), Kr = pr.getOwnedCosmeticPacks(), Cr = (0, rR.q)(Lr);
-       if ("cosmetic" !== Lr.kind || null === Lr.pack || !Kr.includes(Lr.pack) || null === Cr) return null;
-       if (0 === Object.keys(Cr.cosmetics).length) return null;
-       const Sr = (0, ON.f)(pr.dailyDrop, Kr),
-         Nr = (0, oN.g)(Cr.cosmetics, pr.getPlayerCosmetics(), Kr, ((rr, Lr) => (0, ON.g)(Sr, rr, Lr))),
-         qr = 0 === Nr.length;
-       return (0, yr.jsxs)(Rr.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: qr,
- ... (7 more removed lines; see GitHub link above)
+       return pU(UU[0]) + pU(UU[1]) + pU(UU[2])
```

#### 306. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11085-L11105` → after: `L38545-L38546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38545-L38546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38545-L38546) · [Before (L11085-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11085-L11105)

```diff
-     function dN(rr, Lr, tr, pr) {
-       const sr = (0, yr.jsxs)(yr.Fragment, {
-         children: [(0, yr.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, yr.jsx)(iN.e, {
-             reward: Lr
-           })
-         }), (0, yr.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, yr.jsx)("b", {
-             children: rr("seasonPass:skipCardTitle", {
-               tier: tr
-             })
-           }), (0, yr.jsx)("span", {
-             children: rr("seasonPass:skipCardDetail", {
-               reward: (0, rR.i)(Lr, rr)
- ... (5 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return "number" === typeof UU ? 0 : UU.cost
```

#### 307. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11107-L11112` → after: `L38548-L38556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38548-L38556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38548-L38556) · [Before (L11107-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11107-L11112)

```diff
-     async function IN(rr, Lr) {
-       const tr = await fN.f.skipToTier(rr, Lr);
-       return sS.i.refresh(), null === tr && (0, uL.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${rr}:${Lr}`
-       }), tr
+ 
+     function mU(UU) {
+       let oU = 0;
+       for (const yU of UU.layers) {
+         let UU = null === yU.fallback ? 0 : CU(yU.fallback);
+         for (const oU of yU.states.values()) UU = Math.max(UU, CU(oU));
+         oU += UU
+       }
+       return oU
```

#### 308. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11116-L11198` → after: `L38560-L38599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38560-L38599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38560-L38599) · [Before (L11116-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11116-L11198)

```diff
-       let {
-         reward: Lr,
-         rewardKey: tr,
-         tileState: sr,
-         claiming: Kr,
-         hasHyperRank: Cr,
-         skipPrice: Sr,
-         confirmedSkipPrice: Nr,
-         onClaim: qr,
-         closePreview: Br,
-         reopenPreview: ar
-       } = rr;
-       const {
-         t: er
-       } = (0, kr.z)(), Zr = (0, Qr.usePurchasesAllowed)(), [vr, wr] = (0, pr.useState)(!1), [xr, jr] = (0, pr.useState)(null), gr = (0, pr.useRef)(!1), cr = (0, pr.useRef)(!0), {
-         tier: lr
- ... (67 more removed lines; see GitHub link above)
+       let oU = 0,
+         yU = 0;
+       for (const qU of UU.children) {
+         const UU = TU(qU.clip.clip);
+         UU > oU ? (yU = oU, oU = UU) : UU > yU && (yU = UU)
+       }
+       return oU + yU + ZU * UU.children.length
+     }
+   },
+   40483: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU,
+       f: () => DU,
+       j: () => RU,
+       n: () => ZU,
+       q: () => MU
+ ... (24 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11203-L11213` → after: `L38603-L38624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38603-L38624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38603-L38624) · [Before (L11203-L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11203-L11213)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const pr = eL.NotificationProvider.showCustomPopup({
-         body: (0, yr.jsx)(QN, {
-           reward: rr,
-           rewardKey: Lr,
-           confirmedSkipPrice: tr
-         })
-       });
-       MN = pr, pr.getResult().finally((() => {
-         MN === pr && (MN = null)
-       }))
+       const yU = UU.gate < 0 ? 1 : oU[UU.gate],
+         qU = (oU[UU.from] * UU.scale + UU.offset) * yU;
+       return Math.min(UU.max, Math.max(UU.min, qU))
+     }
+   },
+   40028: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       i: () => ZU,
+       j: () => nU,
+       k: () => VU,
+       m: () => DU,
+       n: () => TU
+     });
+     const qU = Math.PI / 180,
+       RU = 180 / Math.PI;
+ ... (6 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11216-L11218` → after: `L38627-L38628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38627-L38628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38627-L38628) · [Before (L11216-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11216-L11218)

```diff
-     function mN() {
-       var rr;
-       null === (rr = MN) || void 0 === rr || rr.tearDownNotification()
+     function VU(UU, oU, yU, qU, RU) {
+       MU(qU, 0, UU), MU(qU, 3, oU), MU(qU, 6, yU), kU(qU[1], qU[2], qU[4], qU[5], qU[7], qU[8], RU)
```

#### 311. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11227-L11310` → after: `L38631-L38632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38631-L38632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38631-L38632) · [Before (L11227-L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11227-L11310)

```diff
-     function QN(rr) {
-       var Lr;
-       let {
-         reward: tr,
-         rewardKey: pr,
-         confirmedSkipPrice: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), {
-         userContext: Sr
-       } = (0, vr.b)(), Rr = (0, fN.g)("listen"), Nr = "loaded" === Rr.status ? Rr.view : null, qr = (0, rR.y)(tr), Br = null === qr && null !== (0, rR.q)(tr), {
-         tier: ar,
-         track: er
-       } = pr, Zr = null !== Nr && ar === Nr.config.tierCount, wr = null !== (Lr = null === Nr || void 0 === Nr ? void 0 : Nr.tileState(pr)) && void 0 !== Lr ? Lr : null, xr = (0, TN.g)((0, rR.k)(tr));
-       return (0, yr.jsxs)("div", {
- ... (68 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU, qU, RU, DU, VU) {
+       VU[0] = oU * yU * RU - UU * qU * DU, VU[1] = UU * qU * RU + oU * yU * DU, VU[2] = UU * yU * DU - oU * qU * RU, VU[3] = UU * yU * RU + oU * qU * DU
```

#### 312. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11313-L11329` → after: `L38635-L38638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38635-L38638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38635-L38638) · [Before (L11313-L11329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11313-L11329)

```diff
-     function VN(rr, Lr, tr, pr) {
-       let {
-         tier: sr,
-         track: Kr
-       } = tr;
-       const Cr = "hyper" === Kr && !Lr.state.hasHyperRank;
-       switch (pr) {
-         case "claimed":
-           return rr("seasonPass:claimed");
-         case "claimable":
-           return rr("seasonPass:previewClaimable");
-         case "needsHyper":
-           return rr("seasonPass:previewNeedsHyper");
-         default:
-           return (0, EN.j)(Lr) ? rr(Cr ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: sr
- ... (1 more removed lines; see GitHub link above)
+     function MU(UU, oU, yU) {
+       if (UU[oU] !== yU) {
+         const RU = yU * qU * .5;
+         UU[oU] = yU, UU[oU + 1] = Math.cos(RU), UU[oU + 2] = Math.sin(RU)
```

#### 313. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11333-L11362` → after: `L38642-L38650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38642-L38650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38642-L38650) · [Before (L11333-L11362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11333-L11362)

```diff
-     function zN(rr) {
-       let {
-         reward: Lr
-       } = rr;
-       const {
-         userContext: tr
-       } = (0, vr.b)(), sr = (0, pr.useRef)(null), {
-         previewEmote: Kr,
-         playEmote: Cr
-       } = (0, WN.e)(), br = (0, pr.useMemo)((() => (0, rR.q)(Lr)), [Lr]), kr = br.emote;
-       return (0, yr.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, yr.jsx)(pr.Suspense, {
-           fallback: (0, yr.jsx)(ur.e, {}),
-           children: (0, yr.jsx)(TS.b, {
-             ref: sr,
- ... (14 more removed lines; see GitHub link above)
+     function ZU(UU, oU, yU, qU, DU) {
+       const VU = 1 - 2 * (oU * oU + yU * yU),
+         kU = 2 * (UU * oU - qU * yU),
+         MU = 2 * (UU * oU + qU * yU),
+         ZU = 1 - 2 * (UU * UU + yU * yU),
+         nU = 2 * (UU * yU - qU * oU),
+         TU = 2 * (oU * yU + qU * UU),
+         hU = 1 - 2 * (UU * UU + oU * oU);
+       DU[1] = Math.asin(-Math.min(1, Math.max(-1, nU))) * RU, Math.abs(nU) < .9999999 ? (DU[0] = Math.atan2(TU, hU) * RU, DU[2] = Math.atan2(MU, VU) * RU) : (DU[0] = 0, DU[2] = Math.atan2(-kU, ZU) * RU)
```

#### 314. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11365-L11396` → after: `L38653-L38662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38653-L38662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38653-L38662) · [Before (L11365-L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11365-L11396)

```diff
-     function UN(rr) {
-       let {
-         waitingCount: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)();
-       return (0, Qr.usePurchasesAllowed)(), (0, Gr.i)(), (0, nb.o)() ? (0, yr.jsxs)("div", {
-         className: "SeasonPassHyperUpsell",
-         children: [Lr > 0 && (0, yr.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === Lr ? tr("seasonPass:hyperRewardWaiting") : tr("seasonPass:hyperRewardsWaiting", {
-             count: Lr
-           })
-         }), (0, yr.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
- ... (16 more removed lines; see GitHub link above)
+     function nU(UU, oU, yU) {
+       const qU = UU[0],
+         RU = UU[1],
+         DU = UU[2],
+         VU = UU[3],
+         kU = oU[0],
+         MU = oU[1],
+         ZU = oU[2],
+         nU = oU[3];
+       yU[0] = VU * kU + qU * nU + RU * ZU - DU * MU, yU[1] = VU * MU - qU * ZU + RU * nU + DU * kU, yU[2] = VU * ZU + qU * MU - RU * kU + DU * nU, yU[3] = VU * nU - qU * kU - RU * MU - DU * ZU
```

#### 315. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11399-L11450` → after: `L38665-L38666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38665-L38666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38665-L38666) · [Before (L11399-L11450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11399-L11450)

```diff
-     function ry(rr) {
-       let {
-         view: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, kr.z)(), {
-         config: sr,
-         state: Kr
-       } = Lr, Cr = sr.tierCount, br = (0, EN.j)(Lr) ? (0, DN.h)(sr, Kr.xp, Cr) : null, [Sr, Nr] = (0, pr.useState)(null), qr = (0, pr.useRef)(!0);
-       if ((0, pr.useEffect)((() => (qr.current = !0, () => {
-           qr.current = !1
-         })), []), null === br && null === Sr) return null;
-       return (0, yr.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, yr.jsx)(cL.i, {
- ... (36 more removed lines; see GitHub link above)
+     function TU(UU, oU) {
+       return UU <= 0 ? 1 : 1 - Math.exp(-UU * oU)
```

#### 316. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11452` → after: `L38668-L38685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38668-L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38668-L38685) · [Before (L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11452)

```diff
-     var Ly = tr(36051);
+   },
+   40440: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => NU,
+       f: () => xU,
+       i: () => tU,
+       k: () => vU,
+       n: () => XU,
+       q: () => WU,
+       u: () => jU,
+       y: () => uU
+     });
+     var qU = yU(730),
+       RU = yU(727),
+       DU = yU(39925),
+       VU = yU(40449),
+ ... (2 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11455-L11571` → after: `L38688-L38695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38688-L38695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38688-L38695) · [Before (L11455-L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11455-L11571)

```diff
-       var Lr, tr;
-       let {
-         view: sr,
-         claimingKeys: Kr,
-         hyperWaitingCount: br,
-         onClaim: Sr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, kr.z)(), Nr = (0, pr.useRef)(null), qr = (0, pr.useRef)(null);
-       (0, pR.b)(qr);
-       const {
-         config: Br,
-         tier: ar,
-         xpIntoTier: er,
-         xpForNextTier: Zr,
- ... (101 more removed lines; see GitHub link above)
+       return {
+         constant: UU,
+         input: -1
+       }
+     }
+ 
+     function nU(UU, oU) {
+       return void 0 === UU ? 0 : PU(UU, 0, .001, 1e3, oU)
```

#### 318. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11642` → after: `L38699-L38701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38699-L38701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38699-L38701) · [Before (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11642)

```diff
-       return rr ? null : "claimed" === Lr ? "bolt" : "padlock"
+       if (void 0 === UU || "add" === UU) return VU.e.Add;
+       if ("override" === UU) return VU.e.Override;
+       throw new MU(`${oU} must be "add" or "override"`)
```

#### 319. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11645-L11689` → after: `L38704-L38709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38704-L38709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38704-L38709) · [Before (L11645-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11645-L11689)

```diff
-     function Ky(rr) {
-       let {
-         tier: Lr,
-         track: tr,
-         reward: pr,
-         tileState: sr,
-         claiming: Kr,
-         ownedSuperGems: Cr,
-         hyperMark: br,
-         final: Sr,
-         onClaim: Rr
-       } = rr;
-       const {
-         t: Nr
-       } = (0, kr.z)();
-       return pr ? (0, yr.jsx)("div", {
- ... (29 more removed lines; see GitHub link above)
+     function hU(UU, oU) {
+       if (void 0 === UU) return null;
+       if (!Array.isArray(UU) || 0 === UU.length || UU.length > 128) throw new MU(`${oU} must list 1-128 bone names`);
+       for (const yU of UU)
+         if ("string" !== typeof yU || 0 === yU.length || yU.length > 128) throw new MU(`${oU} must list bone names`);
+       return UU
```

#### 320. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11692-L11696` → after: `L38712-L38715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38712-L38715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38712-L38715) · [Before (L11692-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11692-L11696)

```diff
-     function Cy(rr) {
-       let {
-         show: Lr
-       } = rr;
-       return Lr ? (0, yr.jsx)(by, {}) : null
+     function PU(UU, oU, yU, qU, RU) {
+       if (void 0 === UU) return oU;
+       if ("number" !== typeof UU || !Number.isFinite(UU) || UU < yU || UU > qU) throw new MU(`${RU} must be a number from ${yU} to ${qU}`);
+       return UU
```

#### 321. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11699-L11727` → after: `L38718-L38720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38718-L38720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38718-L38720) · [Before (L11699-L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11699-L11727)

```diff
-     function by() {
-       const {
-         t: rr
-       } = (0, kr.z)(), Lr = (0, fN.g)();
-       return (0, pr.useEffect)((() => mN), []), (0, yr.jsxs)("div", {
-         className: "SeasonPassScreen",
-         children: ["loading" === Lr.status && (0, yr.jsx)(ur.e, {}), "error" === Lr.status && (0, yr.jsxs)("div", {
-           className: "SeasonPassScreenNotice",
-           children: [(0, yr.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: rr("seasonPass:errorLoad")
-           }), (0, yr.jsx)(Rr.d, {
-             className: "SeasonPassScreenRetry",
-             onClick: () => {
-               fN.f.retry()
-             },
- ... (13 more removed lines; see GitHub link above)
+     function pU(UU, oU) {
+       if (!(0, kU.i)(UU)) throw new MU(`${oU} must be an object`);
+       return UU
```

#### 322. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11730-L11759` → after: `L38723-L38760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38723-L38760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38723-L38760) · [Before (L11730-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11730-L11759)

```diff
-     function ky(rr) {
-       let {
-         view: Lr,
-         claimingKeys: tr
-       } = rr;
-       const pr = Lr.config.tiers.filter((rr => "needsHyper" === Lr.tileState({
-           tier: rr.tier,
-           track: "hyper"
-         }))).length,
-         sr = tr.size > 0;
-       return (0, yr.jsxs)("div", {
-         className: "SeasonPassScreenLoaded",
-         children: [(0, yr.jsx)(FN, {
-           view: Lr,
-           claiming: sr
-         }), (0, yr.jsx)(ty, {
- ... (14 more removed lines; see GitHub link above)
+     function mU(UU, oU, yU) {
+       for (const qU of Object.keys(UU))
+         if (!oU.includes(qU)) throw new MU(`${yU}: unknown key "${qU}"`)
+     }
+     var CU = yU(40472),
+       wU = yU(40478),
+       KU = yU(40455),
+       FU = yU(40483);
+     const eU = 65536,
+       lU = 1e6,
+       sU = ["clip", "blend", "rate", "stride", "rest"],
+       rU = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;
+ 
+     function aU(UU, oU, yU) {
+       const qU = UU => ({
+         binding: null,
+ ... (22 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11763-L11765` → after: `L38764-L38770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38764-L38770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38764-L38770) · [Before (L11763-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11763-L11765)

```diff
-       fN.f.claim(rr).catch((rr => {
-         console.error("Failed to claim season pass reward", rr)
-       }))
+       if (UU.length > eU) return null;
+       try {
+         const oU = JSON.parse(UU);
+         return (0, kU.i)(oU) && "string" === typeof oU.target ? oU.target : null
+       } catch {
+         return null
+       }
```

#### 324. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11767-L11831` → after: `L38772-L38803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38772-L38803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38772-L38803) · [Before (L11767-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11767-L11831)

```diff
-     var Ry = tr(3462),
-       Ny = tr(5963);
-     var yy = tr(4359),
-       qy = tr(36060);
-     const By = rr => {
-         let {
-           action: Lr,
-           padAction: tr
-         } = rr;
-         const {
-           isTouchScreen: pr
-         } = (0, Er.q)(["isTouchScreen"]), sr = (0, bs.v)();
-         return pr && !sr ? null : (0, yr.jsx)(rs.d, {
-           className: "EverythingMenuTabKey",
-           noaAction: Lr,
-           padHidesKey: !0,
- ... (49 more removed lines; see GitHub link above)
+     class JU {
+       constructor(UU, oU) {
+         this.source = UU, this.options = oU, this.inputIndexByName = new Map;
+         for (const [yU, qU] of FU.f) this.inputIndexByName.set(yU, qU)
+       }
+       compile(UU) {
+         const oU = pU(UU, "the file");
+         if (mU(oU, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), oU.format_version !== VU.c) throw new MU(`format_version must be "${VU.c}"`);
+         const yU = oU.target;
+         if ("string" !== typeof yU || 0 === yU.length || yU.length > 128) throw new MU("target must be the name of a mob or vehicle");
+         const qU = this.compileFilters(GU(oU, "inputs")),
+           {
+             variables: RU,
+             constants: DU
+           } = this.compileVariables(GU(oU, "variables")),
+           kU = oU.layers;
+ ... (16 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11833-L11849` → after: `L38805-L38858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38805-L38858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38805-L38858) · [Before (L11833-L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11833-L11849)

```diff
-           Yr = !1,
-           Fr = null !== tr;
-         (0, pr.useEffect)((() => {
-           tr === OL.o.CUSTOMISATION ? (0, uL.reportAnalyticsClick)({
-             id: "customise.open",
-             value: (0, Ry.g)()
-           }) : null === tr && Er.d.get("everythingMenuOverLoadingScreen") && Er.d.set({
-             everythingMenuOverLoadingScreen: !1
-           })
-         }), [tr]);
-         const nr = tr !== OL.o.COSMETIC_SHOP && !Kr;
-         async function Dr() {
-           await async function() {
-             if (!wr) return;
-             await wr(), xr(null)
-           }(), Er.d.set({
- ... (1 more removed lines; see GitHub link above)
+           hU = (0, wU.f)(TU);
+         if (hU > wU.d) throw new MU(`its layers cost ${hU} to play each frame, over the ${wU.d} limit: use fewer layers or lighter clips`);
+         return TU
+       }
+       compileFilters(UU) {
+         const oU = pU(UU, "inputs"),
+           yU = Object.keys(oU);
+         if (yU.length > 32) throw new MU("inputs: at most 32 inputs");
+         return yU.map(((UU, yU) => {
+           const qU = `inputs.${UU}`;
+           if (!rU.test(UU) || this.inputIndexByName.has(UU)) throw new MU(`${qU}: input names must be identifiers distinct from the engine inputs`);
+           const RU = pU(oU[UU], qU);
+           mU(RU, ["from", "gate", "scale", "offset", "min", "max", "rise", "fall"], qU);
+           const DU = PU(RU.rise, 0, 0, 1e3, `${qU}.rise`),
+             VU = {
+               name: UU,
+ ... (38 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11852-L11868` → after: `L38861-L38907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38861-L38907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38861-L38907) · [Before (L11852-L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11852-L11868)

```diff
-         const Tr = (0, pr.useRef)(null),
-           Jr = (0, pr.useCallback)((() => null !== Tr.current && (0, KN.g)(Tr.current)), []);
- 
-         function Wr() {
-           Jr() || Dr()
-         }(0, pr.useEffect)((() => (0, hk.M)(Jr)), [Jr]);
-         const Pr = (0, pr.useMemo)((() => "inGame" === Lr ? {
-             text: rr("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, sN.e)()
-             }
-           } : (0, ir.isDiscordClient)() ? {
-             text: rr("settingsMenu:exitGame"),
-             onClick: () => {
-               oL.h.discordActivity().then((rr => {
-                 rr.exit("User exited the game")
- ... (1 more removed lines; see GitHub link above)
+         return {
+           variables: qU,
+           constants: RU
+         }
+       }
+       compileLayer(UU, oU) {
+         const yU = pU(UU, oU);
+         mU(yU, ["name", "states", ...sU, "mode", "bones", "weight", "transition"], oU);
+         const qU = yU.name;
+         if ("string" !== typeof qU || !rU.test(qU)) throw new MU(`${oU}.name must be an identifier`);
+         oU = `layer "${qU}"`;
+         const RU = new Map;
+         let DU = null;
+         if (void 0 !== yU.states) {
+           var kU;
+           if (sU.some((UU => void 0 !== yU[UU]))) throw new MU(`${oU}: use either "states" or a single "clip"/"blend", not both`);
+ ... (31 more added lines; see GitHub link above)
```

#### 327. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11870-L11881` → after: `L38909-L38941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38909-L38941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38909-L38941) · [Before (L11870-L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11870-L11881)

```diff
-           } : null), [Lr, rr]),
-           or = Fr && !Kr,
-           Or = "inGame" !== Lr,
-           Ar = or && Or,
-           dr = Or || !1;
-         (0, pr.useLayoutEffect)((() => {
-           if (Ar) return Er.d.set({
-             menuCoversPage: !0
-           }), () => {
-             Er.d.set({
-               menuCoversPage: !1
-             })
+             const ZU = this.compileState(kU, qU, `${oU} state "${qU}"`);
+             return yU.set(qU, ZU), ZU
+           };
+         for (const VU of qU) DU(VU)
+       }
+       compileState(UU, oU, yU) {
+         const qU = pU(UU, yU);
+         mU(qU, sU, yU);
+         const RU = void 0 === qU.rate ? ZU(1) : this.valueSource(qU.rate, `${yU}.rate`);
+         if (RU.input < 0 && RU.constant < 0) throw new MU(`${yU}.rate must not be negative`);
+         const DU = function(UU, oU) {
+             if (void 0 === UU) return 0;
+             const yU = PU(UU, 0, .001, 1, oU),
+               qU = Math.round(1 / yU);
+             if (qU > 32 || Math.abs(yU - 1 / qU) > 5e-4) throw new MU(`${oU} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             return 1 / qU
+ ... (17 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L11883-L12071` → after: `L38943-L38993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38943-L38993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38943-L38993) · [Before (L11883-L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L11883-L12071)

```diff
-         }), [Ar]);
-         const Ir = (0, pr.useRef)(null);
-         ! function(rr, Lr) {
-           (0, pr.useEffect)((() => {
-             var tr;
-             const pr = (0, Ny.i)();
-             if (!Lr || null === pr || !(0, Ny.e)({
-                 site: ir.siteUsed,
-                 isMobileApp: (0, jr.isMobileApp)(),
-                 isTouchScreen: Er.d.get("isTouchScreen")
-               })) return;
-             const sr = null === (tr = rr.current) || void 0 === tr ? void 0 : tr.querySelector(".EverythingMenuBackButton");
-             return sr ? pr(sr) : void 0
-           }), [rr, Lr])
-         }(Ir, or && !(0, hk.k)(tr) && "inGame" === Lr);
-         const Xr = (0, yr.jsx)("div", {
- ... (173 more removed lines; see GitHub link above)
+         }
+         if (void 0 !== qU.stride) throw new MU(`${yU}: give each blend clip its own stride`);
+         if (void 0 === qU.blend) throw new MU(`${yU}: needs a "clip" or a "blend"`);
+         const kU = pU(qU.blend, `${yU}.blend`);
+         mU(kU, ["input", "clips"], `${yU}.blend`);
+         const TU = kU.clips;
+         if (!Array.isArray(TU) || 0 === TU.length || TU.length > 16) throw new MU(`${yU}.blend.clips must list 1-16 clips`);
+         const hU = TU.map(((UU, oU) => this.compileBlendChild(UU, `${yU}.blend.clips[${oU}]`)));
+         for (let ZU = 1; ZU < hU.length; ZU++)
+           if (hU[ZU].at <= hU[ZU - 1].at) throw new MU(`${yU}.blend.clips must be in increasing "at" order`);
+         return {
+           name: oU,
+           children: VU(hU),
+           blendInput: this.input(kU.input, `${yU}.blend.input`),
+           rate: RU,
+           restCycle: DU
+ ... (35 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12073-L12092` → after: `L38995-L39039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R38995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L38995-L39039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L38995-L39039) · [Before (L12073-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12073-L12092)

```diff
-         })
-       }))
-   },
-   36027: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Br,
-       c: () => er
-     });
-     tr(36035);
-     var pr = tr(72),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(1317),
-       br = tr(1678),
-       kr = tr(3890),
-       Sr = tr(1554),
- ... (4 more removed lines; see GitHub link above)
+         }
+         return qU
+       }
+       clip(UU, oU) {
+         if ("string" !== typeof UU || 0 === UU.length) throw new MU(`${oU} must name a clip`);
+         const yU = (0, CU.l)(this.options.pools, UU);
+         if ("ambiguous" === yU) throw new MU(`${oU}: several clips are called "${UU}"; use the full animation name`);
+         if ("noClip" === yU) throw new MU(`${oU}: no clip named "${UU}"`);
+         return yU
+       }
+       engineInput(UU, oU) {
+         const yU = "string" === typeof UU ? FU.f.get(UU) : void 0;
+         if (void 0 === yU) throw new MU(`${oU} must be one of ${[...FU.f.keys()].join(", ")}`);
+         return yU
+       }
+       input(UU, oU) {
+ ... (29 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12095-L12106` → after: `L39042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39042) · [Before (L12095-L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12095-L12106)

```diff
-       let {
-         endsAt: Lr,
-         className: tr
-       } = rr;
-       return (0, qr.jsxs)("span", {
-         className: Kr()("NewPlayerDealClock", tr),
-         children: [(0, qr.jsx)(Sr.d, {
-           name: "hourglass"
-         }), (0, qr.jsx)(kr.g, {
-           toTime: Lr
-         })]
-       })
+       return LU.has(UU)
```

#### 331. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12110-L12160` → after: `L39046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39046) · [Before (L12110-L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12110-L12160)

```diff
-       let {
-         offered: Lr,
-         needsLogin: tr,
-         busy: pr,
-         highlight: sr,
-         onBuy: kr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, Cr.z)(), {
-         pack: Br
-       } = Lr, ar = (0, Nr.h)(Lr.package);
-       return (0, qr.jsxs)("div", {
-         className: Kr()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: sr
-         }),
- ... (35 more removed lines; see GitHub link above)
+       return jU(UU) ? gU : zU
```

#### 332. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12163-L12194` → after: `L39050-L39058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39050-L39058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39050-L39058) · [Before (L12163-L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12163-L12194)

```diff
-     function er(rr) {
-       let {
-         view: Lr,
-         needsLogin: tr,
-         busy: sr,
-         highlight: br,
-         onBuy: kr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, Cr.z)();
-       return (0, qr.jsxs)("div", {
-         className: Kr()("NewPlayerDealPacks", Lr.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Lr.packs.map(((rr, Lr) => (0, qr.jsxs)(pr.Fragment, {
-           children: [Lr > 0 && (0, qr.jsx)("div", {
-             className: "NewPlayerDealDivider",
- ... (16 more removed lines; see GitHub link above)
+     function uU(UU, oU) {
+       const yU = "builtIn" === oU,
+         qU = yU ? BU : IU,
+         RU = [],
+         DU = (UU, oU) => {
+           RU.push({
+             severity: KU.d.Error,
+             source: UU,
+             message: oU
```

#### 333. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12196` → after: `L39060-L39124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39060-L39124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39060-L39124) · [Before (L12196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12196)

```diff
-         })]
+         },
+         VU = Object.keys(UU);
+       let kU = 0;
+       for (const mU of VU) kU += mU.length + ("string" === typeof UU[mU] ? UU[mU].length : 0);
+       if (!yU && (VU.length > QU || kU > AU)) return DU("animations", `${VU.length} files and ${kU} characters, over the ${QU} file or ${AU} character limit`), {
+         pool: new CU.e([]),
+         bindings: new Map,
+         targetClips: new Map,
+         diagnostics: RU
+       };
+       const MU = [],
+         ZU = new Map,
+         nU = new Map;
+       for (const mU of VU.sort()) {
+         var TU;
+         const oU = UU[mU],
+ ... (49 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12200` → after: `L39183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39183) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12200)

```diff
-   36037: (rr, Lr, tr) => {
+   40489: (UU, oU, yU) => {
```

#### 335. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12203` → after: `L39186-L39187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39186-L39187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39186-L39187) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12203)

```diff
-       g: () => Hr
+       g: () => VU,
+       j: () => DU
```

#### 336. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12205-L12250` → after: `L39189-L39230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39189-L39230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39189-L39230) · [Before (L12205-L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12205-L12250)

```diff
-     tr(36035);
-     var pr = tr(4523),
-       sr = tr(1703),
-       Kr = tr(3215),
-       Cr = tr(4513),
-       br = tr(4496),
-       kr = tr(4515),
-       Sr = tr(4472),
-       Rr = tr(1317),
-       Nr = tr(1583),
-       yr = tr(1239),
-       qr = tr(1678),
-       Br = tr(1554),
-       ar = tr(3592),
-       er = tr(3907),
-       Zr = tr(3867),
- ... (30 more removed lines; see GitHub link above)
+     var qU = yU(40455);
+     class RU {
+       constructor(UU, oU) {
+         this.binding = UU, this.rig = oU, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = UU.layers.map((UU => {
+           for (const oU of kU(UU)) this.boneIndices(oU);
+           return this.mask(UU.bones, `layer "${UU.name}"`)
+         }));
+         const yU = new Map;
+         for (const qU of UU.actions.values()) this.boneIndices(qU.clip.clip), yU.set(qU.name, this.mask(qU.bones, `action "${qU.name}"`));
+         this.actionMasks = yU
+       }
+       get missingBones() {
+         return this.missing
+       }
+       get animatesAnyBone() {
+         return this.animatesRig
+ ... (26 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12256-L12263` → after: `L39235-L39246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39235-L39246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39235-L39246) · [Before (L12256-L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12256-L12263)

```diff
-       Nr.NotificationProvider.showCustomPopup({
-         body: Lr => (0, xr.jsx)(ur, {
-           gems: rr,
-           close: Lr
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       const oU = new Set,
+         yU = (UU, yU) => {
+           const qU = null === yU ? null : new Set(yU.map((UU => UU.toLowerCase())));
+           for (const RU of UU.bones) {
+             const UU = RU.name.toLowerCase();
+             (null === qU || qU.has(UU)) && oU.add(UU)
+           }
+         };
+       for (const qU of UU.layers)
+         for (const UU of kU(qU)) yU(UU, qU.bones);
+       for (const qU of UU.actions.values()) yU(qU.clip.clip, qU.bones);
+       return oU
```

#### 338. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12266-L12290` → after: `L39249-L39251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39249-L39251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39249-L39251) · [Before (L12266-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12266-L12290)

```diff
-     function ur(rr) {
-       let {
-         gems: Lr,
-         close: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Rr.z)();
-       return (0, xr.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, xr.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, xr.jsx)(Br.d, {
-             name: "circle-check"
-           }), (0, xr.jsx)(ar.b, {
-             amount: Lr
- ... (9 more removed lines; see GitHub link above)
+     function* VU(UU) {
+       for (const oU of UU.layers) yield* MU(oU);
+       for (const oU of UU.actions.values()) yield oU.clip
```

#### 339. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12293-L12323` → after: `L39254-L39262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39254-L39262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39254-L39262) · [Before (L12293-L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12293-L12323)

```diff
-     function Hr(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: tr
-       } = (0, yr.b)(), pr = (rr, tr) => {
-         Lr(), (0, Cr.c)(rr, tr, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: sr,
-         notice: kr,
-         buy: Sr
-       } = (0, br.e)(pr), Rr = (0, vr.l)(), Nr = tr.mayBuy() || (0, Kr.guestsMayBuy)(), qr = null === Rr ? !Nr : Rr.guest && !tr.isLoggedIn();
-       return {
-         purchaseUnderWay: sr,
-         notice: kr,
- ... (15 more removed lines; see GitHub link above)
+     function* kU(UU) {
+       for (const oU of MU(UU)) yield oU.clip
+     }
+ 
+     function* MU(UU) {
+       for (const yU of [...UU.states.values(), UU.fallback])
+         for (const UU of null !== (oU = null === yU || void 0 === yU ? void 0 : yU.children) && void 0 !== oU ? oU : []) {
+           var oU;
+           yield UU.clip
```

#### 340. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12328` → after: `L39266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39266) · [Before (L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12328)

```diff
-   35823: (rr, Lr, tr) => {
+   40453: (UU, oU, yU) => {
```

#### 341. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12330` → after: `L39268-L39274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39268-L39274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39268-L39274) · [Before (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12330)

```diff
-       b: () => er
+       b: () => PU,
+       e: () => pU,
+       h: () => lU,
+       i: () => rU,
+       j: () => KU,
+       l: () => CU,
+       p: () => wU
```

#### 342. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12332-L12368` → after: `L39276-L39280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39276-L39280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39276-L39280) · [Before (L12332-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12332-L12368)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(5791),
-       Cr = tr(1317),
-       br = tr(1554),
-       kr = tr(1678),
-       Sr = tr(1716),
-       Rr = tr(1583),
-       Nr = tr(3782),
-       yr = tr(1423);
-     const qr = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
- ... (21 more removed lines; see GitHub link above)
+     var qU = yU(40455),
+       RU = yU(40464);
+     const DU = /^-?\d+(\.\d+f?)?$/,
+       VU = "{([",
+       kU = "})]";
```

#### 343. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12371-L12385` → after: `L39283-L39308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39283-L39308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39283-L39308) · [Before (L12371-L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12371-L12385)

```diff
-       let {
-         platform: Lr
-       } = rr;
-       const tr = "youtube" === Lr;
-       return (0, yr.jsxs)("span", {
-         className: sr()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: tr
-         }),
-         children: [tr && (0, yr.jsx)(Nr.d, {
-           variant: "white"
-         }), !tr && (0, yr.jsx)(br.d, {
-           name: qr[Lr].icon,
-           kit: "brands"
-         })]
-       })
+       return "" === UU || "0" === UU || UU.length > RU.c ? UU : DU.test(UU) ? (-parseFloat(UU)).toString() : function(UU, oU) {
+         if (UU.includes("return ")) return function(UU, oU) {
+           let yU = "",
+             qU = 0,
+             RU = 0;
+           for (;;) {
+             const DU = UU.indexOf("return ", RU);
+             if (-1 === DU) break;
+             const VU = DU + 7,
+               kU = nU(UU, VU);
+             if (-1 !== kU) {
+               if (yU += UU.substring(qU, VU) + oU(UU.substring(VU, kU)), qU = kU, kU === UU.length) break;
+               RU = kU + 1
+             } else RU = TU(UU, VU) + 1
+           }
+           return yU + UU.substring(qU)
+ ... (10 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12389-L12408` → after: `L39312-L39326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39312-L39326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39312-L39326) · [Before (L12389-L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12389-L12408)

```diff
-       let {
-         platform: Lr,
-         link: tr,
-         editable: pr,
-         userContext: sr,
-         onLinksUpdated: Nr
-       } = rr;
-       const {
-         t: ar
-       } = (0, Cr.z)(), er = qr[Lr];
-       if (!tr && !pr) return null;
- 
-       function Zr() {
-         var rr;
-         if (!sr || !Nr) return;
-         Rr.NotificationProvider.showInputPopup({
- ... (4 more removed lines; see GitHub link above)
+       let oU, yU = !0,
+         qU = 0,
+         RU = "";
+       for (const DU of UU) {
+         if (0 === qU) {
+           let UU, qU = !0;
+           if ("-" === DU && "*" !== oU && "/" !== oU) {
+             yU || oU || (RU += "+"), yU = !1;
+             continue
+           }
+           if (" " === DU || "\n" === DU) qU = !1;
+           else {
+             if ("+" === DU && "*" !== oU && "/" !== oU) {
+               RU += "-", yU = !1;
+               continue
```

#### 345. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12410-L12424` → after: `L39328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39328) · [Before (L12410-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12410-L12424)

```diff
-           },
-           prefixText: Kr.x[Lr],
-           placeholderText: "playBloxd",
-           initialValue: null !== (rr = null === tr || void 0 === tr ? void 0 : tr.handle) && void 0 !== rr ? rr : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: tr ? "general:remove" : void 0
-         }).getResult().then((async rr => {
-           if ("notificationTornDown" !== rr && null !== rr) try {
-             "submit" === rr.type ? await Sr.c.setSocialLink(sr, Lr, rr.value) : await Sr.c.clearSocialLink(sr, Lr), Nr()
-           } catch (tr) {
-             console.error("Failed to update social link", tr), Rr.NotificationProvider.showAlertPopup({
-               title: tr.errorMessageForUser,
-               confirmText: "general:ok"
-             })
+             "?:".includes(DU) ? (yU = !0, UU = DU) : yU ? (RU += "-", yU = !1) : "+-*/&|".includes(DU) && (UU = DU)
```

#### 346. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12426` → after: `L39330-L39332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39330-L39332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39330-L39332) · [Before (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12426)

```diff
-         }))
+           qU && (oU = UU)
+         }
+         VU.includes(DU) ? qU++ : kU.includes(DU) && qU--, RU += DU
```

#### 347. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12428-L12467` → after: `L39334-L39341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39334-L39341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39334-L39341) · [Before (L12428-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12428-L12467)

```diff
-       if (tr) {
-         const rr = `@${tr.handle}`;
-         return (0, yr.jsxs)("a", {
-           className: "PlayerProfileSocialLink",
-           style: {
-             background: er.color
-           },
-           href: tr.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, yr.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, yr.jsx)(Br, {
-               platform: Lr
-             }), (0, yr.jsx)("span", {
-               className: "PlayerProfileSocialLinkText",
- ... (24 more removed lines; see GitHub link above)
+       return RU
+     }
+ 
+     function nU(UU, oU) {
+       if (oU >= UU.length || hU(UU[oU])) return -1;
+       for (let yU = oU + 1; yU < UU.length; yU++) {
+         if (";" === UU[yU]) return yU;
+         if (hU(UU[yU])) return -1
```

#### 348. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12469-L12496` → after: `L39343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39343) · [Before (L12469-L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12469-L12496)

```diff
-       return (0, yr.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: er.color
-         },
-         ...(0, kr.P)(),
-         onClick: () => {
-           Zr()
-         },
-         children: [(0, yr.jsx)(Br, {
-           platform: Lr
-         }), (0, yr.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, yr.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (12 more removed lines; see GitHub link above)
+       return UU.length
```

#### 349. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12499-L12521` → after: `L39346-L39349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39346-L39349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39346-L39349) · [Before (L12499-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12499-L12521)

```diff
-     function er(rr) {
-       let {
-         socialLinks: Lr,
-         editable: tr = !1,
-         userContext: pr,
-         onLinksUpdated: sr
-       } = rr;
-       if (!tr && 0 === Lr.length) return null;
-       const Cr = new Map(Lr.map((rr => [rr.platform, rr]))),
-         br = tr ? Kr.t : Lr.map((rr => rr.platform));
-       return (0, yr.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, yr.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: br.map((rr => (0, yr.jsx)(ar, {
-             platform: rr,
- ... (7 more removed lines; see GitHub link above)
+     function TU(UU, oU) {
+       for (let yU = oU; yU < UU.length; yU++)
+         if (hU(UU[yU])) return yU;
+       return UU.length
```

#### 350. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12543-L12550` → after: `L39352-L39353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39352-L39353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39352-L39353) · [Before (L12543-L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12543-L12550)

```diff
-     function Zr() {
-       const {
-         t: rr
-       } = (0, kr.z)();
-       return (0, er.jsx)("div", {
-         className: "SmallTextBold",
-         children: rr("payments:legalDocumentLoadFailed")
-       })
+     function hU(UU) {
+       return "\n" === UU || "\r" === UU || "\u2028" === UU || "\u2029" === UU
```

#### 351. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12552-L12554` → after: `L39355-L39357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39355-L39357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39355-L39357) · [Before (L12552-L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12552-L12554)

```diff
-     const vr = (0, pr.lazy)((() => (0, yr.b)(Promise.all([tr.e(141), tr.e(727)]).then((() => tr(7791))), (rr => rr.default), Zr))),
-       wr = (0, pr.lazy)((() => (0, yr.b)(tr.e(144).then((() => tr(7806))), (rr => rr.default), Zr))),
-       xr = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
+     class PU extends Error {}
+     const pU = 3600,
+       mU = /^(\d+(\.\d*)?|\.\d+)$/;
```

#### 352. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12557-L12567` → after: `L39360-L39362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39360-L39362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39360-L39362) · [Before (L12557-L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12557-L12567)

```diff
-       rr.preventDefault(), Br.NotificationProvider.showCustomPopup({
-         body: (0, er.jsx)("div", {
-           className: "AppLegalDocument",
-           children: (0, er.jsx)(pr.Suspense, {
-             fallback: (0, er.jsx)(ar.e, {}),
-             children: (0, er.jsx)(Lr, {})
-           })
-         }),
-         middleScreenPopupClassName: "AppLegalDocumentPopup",
-         unlockPointerKey: "appLegalDocument"
-       })
+       const yU = mU.test(UU) ? Number(UU) : NaN;
+       if (!(yU >= 0 && yU <= pU)) throw new PU(`${oU}: keyframe time "${UU}" must be a number of seconds from 0 to ${pU}`);
+       return yU
```

#### 353. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12570-L12606` → after: `L39365-L39369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39365-L39369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39365-L39369) · [Before (L12570-L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12570-L12606)

```diff
-     function gr(rr) {
-       let {
-         price: Lr,
-         perks: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, kr.z)();
-       return (0, er.jsxs)("div", {
-         className: "StoreSubscriptionTerms",
-         children: [tr, (0, er.jsx)("div", {
-           className: "SmallTextLight",
-           children: pr("payments:subscriptionRenewsMonthly", {
-             price: Lr
-           })
-         }), (0, er.jsxs)("div", {
- ... (21 more removed lines; see GitHub link above)
+     function wU(UU, oU) {
+       const yU = UU.lerp_mode;
+       if (void 0 === yU || "linear" === yU) return !1;
+       if ("catmullrom" === yU) return !0;
+       throw new PU(`${oU}: lerp_mode ${JSON.stringify(yU)} is not supported (linear or catmullrom)`)
```

#### 354. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12611-L12612` → after: `L39372-L39382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39372-L39382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39372-L39382) · [Before (L12611-L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12611-L12612)

```diff
-     function fr(rr) {
-       return null === rr.displayPrice ? rr.price : null
+     function KU(UU, oU, yU) {
+       if (rU(UU)) {
+         const qU = UU.pre,
+           RU = UU.post,
+           DU = [];
+         qU && DU.push(FU(qU, oU, yU));
+         const VU = Array.isArray(qU) && Array.isArray(RU) && qU.length === RU.length && qU.every(((UU, oU) => UU === RU[oU]));
+         if (RU && !VU && DU.push(FU(RU, oU, yU)), 0 === DU.length) throw new PU(`${yU}: a keyframe needs "post" and optionally "pre"`);
+         return DU
+       }
+       return [FU(UU, oU, yU)]
```

#### 355. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12623-L12660` → after: `L39385-L39394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39385-L39394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39385-L39394) · [Before (L12623-L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12623-L12660)

```diff
-     function Tr(rr) {
-       const {
-         userContext: Lr
-       } = (0, Dr.b)(), {
-         purchaseUnderWay: tr,
-         notice: sr,
-         subscribe: br,
-         subscriptionsRecordedLater: kr
-       } = (0, Yr.e)(), [Sr, Rr] = (0, pr.useState)(null), [Nr, yr] = (0, pr.useState)(0), qr = (0, nr.d)(), Br = Lr !== ir.NULL_USER_CONTEXT, ar = Br && (Lr.mayBuy() || (0, Kr.guestsMayBuy)()), er = null !== Sr && Sr.loadedFor === Lr ? Sr.offer : null, Zr = null === sr || void 0  … [truncated]
-       return (0, pr.useEffect)((() => {
-         if (!Br) return;
-         let tr = !1;
-         return async function(rr, Lr) {
-           const {
-             offering: tr
-           } = await (0, Fr.getBillingClient)().getOfferings(rr), pr = null === tr || void 0 === tr ? void 0 : tr.packages.find(Cr.isPricedPackage);
- ... (22 more removed lines; see GitHub link above)
+     function FU(UU, oU, yU) {
+       if ("number" === typeof UU || "string" === typeof UU) return [UU, UU, UU];
+       if (Array.isArray(UU)) return function(UU, oU) {
+         switch (oU) {
+           case qU.h.Position:
+             return [eU(UU[0]), UU[1], UU[2]];
+           case qU.h.Rotation:
+             return [eU(UU[0]), eU(UU[1]), UU[2]];
+           case qU.h.Scale:
+             return UU
```

#### 356. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12662-L12675` → after: `L39396-L39401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39396-L39401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39396-L39401) · [Before (L12662-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12662-L12675)

```diff
-       }), [rr, Lr, Br, ar, Nr, kr]), {
-         offer: er,
-         purchaseUnderWay: tr,
-         notice: sr,
-         pendingIntentId: Zr,
-         mountedRef: qr,
-         checkOut: async function(rr) {
-           const tr = await br(rr);
-           qr.current && ("unknownPackage" === tr.kind && Rr({
-             loadedFor: Lr,
-             offer: {
-               kind: "unavailable"
-             }
-           }), yr((rr => rr + 1)))
+       }(function(UU, oU) {
+         for (const yU of UU)
+           if ("number" !== typeof yU && "string" !== typeof yU) throw new PU(`${oU}: vector elements must be numbers or Molang strings`);
+         if (1 === UU.length) {
+           const oU = UU[0];
+           return [oU, oU, oU]
```

#### 357. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12677` → after: `L39403-L39406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39403-L39406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39403-L39406) · [Before (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12677)

```diff
-       }
+         if (3 !== UU.length) throw new PU(`${oU}: vectors must have 1 or 3 elements`);
+         return UU
+       }(UU, yU), oU);
+       throw new PU(`${yU}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 358. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12681-L12690` → after: `L39410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39410) · [Before (L12681-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12681-L12690)

```diff
-       let {
-         onOfferedChange: Lr,
-         labelKey: tr,
-         gold: pr
-       } = rr;
-       return (0, Kr.usePurchasesAllowed)() && (0, Kr.subscriptionsSold)() ? (0, er.jsx)(Wr, {
-         onOfferedChange: Lr,
-         labelKey: tr,
-         gold: pr
-       }) : null
+       return "number" === typeof UU ? 0 === UU ? 0 : -UU : MU(UU)
```

#### 359. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12694-L12791` → after: `L39414-L39420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39414-L39420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39414-L39420) · [Before (L12694-L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12694-L12791)

```diff
-       let {
-         onOfferedChange: Lr,
-         labelKey: tr = "payments:subscribeContinue",
-         gold: Kr = !1
-       } = rr;
-       const {
-         t: yr
-       } = (0, kr.z)(), qr = Kr ? Nr.j : Nr.r, {
-         offer: Br,
-         purchaseUnderWay: ar,
-         notice: Zr,
-         pendingIntentId: vr,
-         mountedRef: wr,
-         checkOut: xr
-       } = Tr((0, Hr.l)(sr.f.id).placementId), [jr, Er] = (0, pr.useState)(!1), {
-         bundles: Yr
- ... (82 more removed lines; see GitHub link above)
+       let oU = !1;
+       for (let RU = 0; RU < UU.length; RU++) {
+         const DU = UU[RU],
+           VU = UU[RU + 1];
+         void 0 !== VU && 2 === VU.dataPoints.length && (yU = DU.dataPoints[DU.dataPoints.length - 1], qU = VU.dataPoints[0], String(yU[0]) === String(qU[0]) && String(yU[1]) === String(qU[1]) && String(yU[2]) === String(qU[2])) ? (VU.dataPoints.splice(0, 1), sU(DU), oU = !0) : vo … [truncated]
+       }
+       var yU, qU
```

#### 360. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12802-L12803` → after: `L39423-L39424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39423-L39424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39423-L39424) · [Before (L12802-L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12802-L12803)

```diff
-     function Kr() {
-       return (0, pr.purchasesAllowed)() && (0, sr.c)(Date.now())
+     function sU(UU) {
+       UU.step = !0, UU.catmullRom = !1
```

#### 361. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12806-L12807` → after: `L39427-L39428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39427-L39428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39427-L39428) · [Before (L12806-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12806-L12807)

```diff
-     function Cr() {
-       return (0, pr.usePurchasesAllowed)(), Kr()
+     function rU(UU) {
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 362. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12810` → after: `L39431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39431) · [Before (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12810)

```diff
-   35979: (rr, Lr, tr) => {
+   40432: (UU, oU, yU) => {
```

#### 363. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12814-L12816` → after: `L39435-L39646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39435-L39646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39435-L39646) · [Before (L12814-L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12814-L12816)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1423);
+     const qU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       RU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       DU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       VU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       kU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       MU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       ZU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       nU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       TU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       hU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
+       PU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       pU = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
+       mU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cave Golem","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.336,"offset":11.92,"min":41.28,"max":64.16,"rise":12,"fall":12},"armsFree":{"from":"aimi … [truncated]
+       CU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"City Mini","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpeed","mi … [truncated]
+       wU = JSON.parse('{"format_version":"1.8.0","animations":{"animation.cosmetic.furry_kitsune_tails":{"loop":true,"animation_length":2,"bones":{"KitsuneTail":{"rotation":{"0.0":{"post":[0,22.5,0],"lerp_mode":"catmullrom"},"1.0":{"post":[0,-22.5,0],"lerp_mode":"catmullrom"},"2. … [truncated]
+       KU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cow","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hit_ … [truncated]
+ ... (196 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12818-L12832` → after: `L39648-L39649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39648-L39649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39648-L39649) · [Before (L12818-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12818-L12832)

```diff
-     function Cr(rr) {
-       let {
-         owned: Lr,
-         total: tr
-       } = rr;
-       return tr <= 1 ? null : (0, Kr.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: tr
-         }, ((rr, tr) => (0, Kr.jsx)("span", {
-           className: sr()("TierPip", {
-             Filled: tr < Lr
-           })
-         }, tr)))
-       })
+     function My() {
+       return ky ??= (0, Dy.y)(Vy, "builtIn"), ky
```

#### 365. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12835` → after: `L39652-L39725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39652-L39725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39652-L39725) · [Before (L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12835)

```diff
-   36024: (rr, Lr, tr) => {
+   40464: (UU, oU, yU) => {
+     function qU(UU, oU, yU) {
+       if ("+" !== UU && "-" !== UU && "*" !== UU && "/" !== UU) return null;
+       const qU = oU.evaluate,
+         RU = yU.evaluate,
+         DU = yU.constant;
+       if (null !== DU) {
+         if ("/" === UU) return 0 === DU ? () => 0 : UU => qU(UU) / DU;
+         if (void 0 !== oU.query) {
+           const yU = oU.query;
+           switch (UU) {
+             case "+":
+               return UU => UU.queries[yU] + DU;
+             case "-":
+               return UU => UU.queries[yU] - DU
+           }
+ ... (58 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12837` → after: `L39727-L39730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39727-L39730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39727-L39730) · [Before (L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12837)

```diff
-       d: () => Kr
+       c: () => vU,
+       g: () => zU,
+       k: () => SU,
+       n: () => LU
```

#### 367. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12839-L12840` → after: `L39732-L40009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R39732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L39732-L40009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L39732-L40009) · [Before (L12839-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12839-L12840)

```diff
-     var pr = tr(72),
-       sr = tr(5004);
+     var RU = yU(40028);
+     const DU = UU => {
+         if (UU < 1 / 2.75) return 7.5625 * UU * UU;
+         if (UU < 2 / 2.75) {
+           const oU = UU - 1.5 / 2.75;
+           return 7.5625 * oU * oU + .75
+         }
+         if (UU < 2.5 / 2.75) {
+           const oU = UU - 2.25 / 2.75;
+           return 7.5625 * oU * oU + .9375
+         }
+         const oU = UU - 2.625 / 2.75;
+         return 7.5625 * oU * oU + .984375
+       },
+       VU = UU => UU < .5 ? .5 * (UU => 1 - DU(1 - UU))(2 * UU) : .5 * DU(2 * UU - 1) + .5,
+       kU = 1.70158,
+ ... (262 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12842-L12849` → after: `L40011-L40108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40011-L40108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40011-L40108) · [Before (L12842-L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12842-L12849)

```diff
-     function Kr() {
-       const [rr, Lr] = (0, pr.useState)(!1);
-       return (0, pr.useLayoutEffect)((() => {
-         let rr = !0;
-         return (0, sr.e)().then((() => {
-           rr && Lr(!0)
-         })), () => {
-           rr = !1
+     function LU(UU) {
+       return {
+         constant: UU,
+         readsClock: !1,
+         readsAnimTime: !1,
+         cost: 0,
+         evaluate: () => UU
+       }
+     }
+     class IU {
+       constructor(UU, oU) {
+         this.tokens = UU, this.variableSlots = oU, this.index = 0, this.depth = 0, this.nodeCount = 0, this.readsClock = !1, this.readsAnimTime = !1
+       }
+       get nodes() {
+         return this.nodeCount
+       }
+ ... (82 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12851-L12883` → after: `L40110-L40132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40110-L40132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40110-L40132) · [Before (L12851-L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12851-L12883)

```diff
-       }), []), rr
-     }
-   },
-   36040: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(2237),
-       sr = tr(1716);
-     const Kr = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(rr, Lr) {
-         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
-         for (const [pr, sr] of Lr) this.pending.set(pr, sr);
- ... (17 more removed lines; see GitHub link above)
+         throw new HU(null !== (oU = OU.get(RU)) && void 0 !== oU ? oU : `unknown identifier '${UU.text}'`, UU.offset)
+       }
+       parseMath(UU, oU) {
+         if ("pi" === UU) return this.constantNode(Math.PI);
+         if (UU.startsWith("random") || UU.startsWith("die_roll")) throw new HU(`'${oU.text}' is non-deterministic and not supported`, oU.offset);
+         const yU = wU.get(UU);
+         if (void 0 === yU) throw new HU(`unknown function '${oU.text}'`, oU.offset);
+         this.expect("(");
+         const qU = [];
+         if (!this.accept(")")) {
+           do {
+             qU.push(this.parseExpression())
+           } while (this.accept(","));
+           this.expect(")")
+         }
+         if (qU.length !== yU.arity) throw new HU(`'${oU.text}' takes ${yU.arity} argument(s) but was given ${qU.length}`, oU.offset);
+ ... (7 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12885-L12888` → after: `L40134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40134) · [Before (L12885-L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12885-L12888)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), sr.c.updateCosmetics(rr, Lr).catch((rr => {
-           console.error("Failed to update cosmetics", rr)
-         }))
+         return 1 === qU.length ? this.compositeNode(qU, (UU => RU(DU(UU), 0, 0))) : 2 === qU.length ? this.compositeNode(qU, (UU => RU(DU(UU), VU(UU), 0))) : this.compositeNode(qU, (UU => RU(DU(UU), VU(UU), kU(UU))))
```

#### 371. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12890` → after: `L40136-L40183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40136-L40183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40136-L40183) · [Before (L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12890)

```diff
-     };
+       constantNode(UU) {
+         return this.countNode(), LU(UU)
+       }
+       dynamicNode(UU) {
+         return this.countNode(), {
+           constant: null,
+           evaluate: UU
+         }
+       }
+       leafNode(UU) {
+         return this.countNode(), UU
+       }
+       compositeNode(UU, oU) {
+         return UU.every((UU => null !== UU.constant)) ? (this.countNode(), LU(oU(gU))) : this.dynamicNode(oU)
+       }
+       countNode() {
+ ... (32 more added lines; see GitHub link above)
```

#### 372. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12893-L12899` → after: `L40186-L40204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40186-L40204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40186-L40204) · [Before (L12893-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12893-L12899)

```diff
-       for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
-       if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
-       else
-         for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
-           XK: tr,
-           MK: sr
-         })
+       try {
+         if (UU.length > vU) throw new HU(`expression is longer than ${vU} characters`, vU);
+         if ("" === UU.trim()) return {
+           ok: !0,
+           value: LU(0)
+         };
+         const yU = new IU(xU(UU), oU.variableSlots),
+           qU = yU.parseProgram();
+         return {
+           ok: !0,
+           value: null === qU.constant ? new jU(qU.evaluate, yU.readsClock, yU.readsAnimTime, yU.nodes) : LU(BU(qU.constant))
+         }
+       } catch (yU) {
+         if (yU instanceof HU) return {
+           ok: !1,
+           error: `${yU.message} at offset ${yU.offset}`
+ ... (3 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12902` → after: `L40207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40207) · [Before (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12902)

```diff
-   36042: (rr, Lr, tr) => {
+   41351: (UU, oU, yU) => {
```

#### 374. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12906-L12911` → after: `L40210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40210) · [Before (L12906-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12906-L12911)

```diff
-       g: () => Rr,
-       i: () => Zr,
-       k: () => Sr,
-       m: () => Nr,
-       n: () => ar,
-       r: () => qr
+       e: () => NU
```

#### 375. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12913-L12918` → after: `L40212-L40230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40212-L40230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40212-L40230) · [Before (L12913-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12913-L12918)

```diff
-     var pr = tr(3293),
-       sr = tr(1773),
-       Kr = tr(3299),
-       Cr = tr(1781),
-       br = tr(36044),
-       kr = tr(1378);
+     var qU = yU(11120),
+       RU = yU(11150);
+     const DU = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var VU = yU(11164),
+       kU = yU(41147),
+       MU = yU(11155);
+     const ZU = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (3 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12920-L12921` → after: `L40232-L40234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40232-L40234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40232-L40234) · [Before (L12920-L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12920-L12921)

```diff
-     function Sr(rr, Lr, tr) {
-       return !(0, pr.s)(rr, Lr) && !(0, pr.y)(rr, Lr, tr)
+     function nU(UU) {
+       let [oU, yU] = UU;
+       return [-yU, oU]
```

#### 377. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12924-L12928` → after: `L40237-L40238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40237-L40238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40237-L40238) · [Before (L12924-L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12924-L12928)

```diff
-     function Rr(rr, Lr, tr, pr) {
-       return Object.entries(rr).filter((rr => {
-         let [sr, Kr] = rr;
-         return Lr[sr] !== Kr && !Sr(sr, Kr, tr) && !pr(sr, Kr)
-       }))
+     function TU(UU, oU) {
+       return UU[0] === oU[0] && UU[1] === oU[1]
```

#### 378. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12932` → after: `L40242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40242) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12932)

```diff
-       return !(0, pr.v)(rr, Lr)
+       return UU[0] * oU[0] + UU[1] * oU[1] === 0
```

#### 379. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12936-L12939` → after: `L40270-L40271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40270-L40271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40270-L40271) · [Before (L12936-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12936-L12939)

```diff
-       return Object.entries(rr).filter((rr => {
-         let [Lr, tr] = rr;
-         return !(0, pr.s)(Lr, tr)
-       }))
+       var oU, yU;
+       return null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.meta.rootName) && void 0 !== oU ? oU : ""
```

#### 380. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12942-L12946` → after: `L40274-L40275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40274-L40275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40274-L40275) · [Before (L12942-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12942-L12946)

```diff
-     function qr(rr, Lr) {
-       return Nr(rr, Lr) && yr(rr).some((rr => {
-         let [tr, sr] = rr;
-         return (0, pr.y)(tr, sr, Lr)
-       }))
+     function rU(UU) {
+       return sU(UU) === pU.m && (0, pU.Y)(qU.i[UU].name)
```

#### 381. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12950` → after: `L40287-L40292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40287-L40292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40287-L40292) · [Before (L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12950)

```diff
-       return sr.j.find((Lr => (0, sr.c)(Lr) === rr))
+       var oU, yU;
+       const RU = null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta;
+       return (null === RU || void 0 === RU ? void 0 : RU.rootName) !== OU.l ? null : {
+         rot: null !== (yU = RU.rot) && void 0 !== yU ? yU : 1,
+         half: (0, OU.d)(RU.rootName, RU.metaStr)
+       }
```

#### 382. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12953-L12954` → after: `L40295-L40296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40295-L40296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40295-L40296) · [Before (L12953-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12953-L12954)

```diff
-     function ar(rr, Lr) {
-       return sr.o.includes(rr) && null === (0, pr.o)(rr, Lr)
+     function YU(UU, oU, yU, qU) {
+       return GU(UU(oU, yU, qU))
```

#### 383. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12957-L12961` → after: `L40299-L40300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40299-L40300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40299-L40300) · [Before (L12957-L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12957-L12961)

```diff
-     function er(rr, Lr, tr) {
-       var sr;
-       if (!Sr(rr, Lr, tr)) return null;
-       const Cr = (0, Kr.j)(rr, Lr).cosmeticPack;
-       return ar(Cr, tr) ? Cr : null !== (sr = (0, pr.i)(rr, Lr).find((rr => ar(rr, tr)))) && void 0 !== sr ? sr : null
+     function QU(UU, oU) {
+       return null !== oU ? (0, OU.c)(OU.l, UU, oU) : 1 === UU ? OU.l : `${OU.l}|meta|rot${UU}`
```

#### 384. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12964-L12984` → after: `L40303-L40339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40303-L40339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40303-L40339) · [Before (L12964-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12964-L12984)

```diff
-     function Zr(rr, Lr, tr) {
-       const Kr = function(rr, Lr) {
-           for (const [sr, Kr] of Object.entries(Cr.b)) {
-             var tr;
-             if (!(0, br.e)(Kr.cosmetics, rr) || !Nr(Kr.cosmetics, Lr)) continue;
-             const Cr = null !== (tr = Br(sr)) && void 0 !== tr ? tr : Kr.cosmeticPack;
-             if (Object.entries(Kr.cosmetics).every((rr => {
-                 let [tr, sr] = rr;
-                 return !Sr(tr, sr, Lr) || (0, pr.e)(Cr, tr, sr)
-               })) && ar(Cr, Lr)) return Cr
-           }
-           return null
-         }(Lr, tr),
-         Rr = null === Kr ? [] : [{
-           kind: "characters",
-           pack: Kr
- ... (5 more removed lines; see GitHub link above)
+     function AU(UU, oU, yU, qU, RU) {
+       let {
+         rot: DU,
+         half: VU
+       } = RU;
+       const [kU, MU] = (0, OU.i)(DU, VU), ZU = YU(UU, oU + kU, yU, qU + MU);
+       return null !== ZU && ZU.rot === DU && ZU.half === OU.o[VU]
+     }
+     var HU = yU(41357);
+     const bU = [new class {
+       constructor() {
+         this.reshapeOffsets = PU
+       }
+       handles(UU) {
+         var oU;
+         return "Stairs" === (null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.model)
+ ... (21 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12986-L12992` → after: `L40341-L40362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40341-L40362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40341-L40362) · [Before (L12986-L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12986-L12992)

```diff
-         if (null === br) continue;
-         const kr = void 0 === (0, sr.c)(br) ? -1 : Rr.findIndex((rr => rr.pack === br)); - 1 === kr ? Rr.push({
-           kind: Cr,
-           pack: br
-         }) : Rr[kr] = {
-           kind: "characters",
-           pack: br
+         return this.handles(RU) ? this.stairsOf(RU) : null
+       }
+       cornerAt(UU, oU, yU, qU, RU) {
+         let {
+           rot: DU,
+           half: VU
+         } = RU;
+         const kU = ZU[DU],
+           MU = RU => {
+             let [kU, MU] = RU;
+             const ZU = this.stairsAt(UU, oU + kU, yU, qU + MU);
+             return null !== ZU && ZU.rot === DU && ZU.half === VU
+           },
+           PU = this.stairsAt(UU, oU + kU[0], yU, qU + kU[1]);
+         if (null !== PU && PU.half === VU) {
+           const UU = ZU[PU.rot];
+ ... (6 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L12995-L13063` → after: `L40366-L40368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40366-L40368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40366-L40368) · [Before (L12995-L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L12995-L13063)

```diff
-       return Rr
-     }
-   },
-   35894: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => ar,
-       c: () => Br
-     });
-     tr(35899);
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(72),
-       Cr = tr(35892);
- 
-     function br(rr, Lr) {
-       return Math.max(1, Math.round(rr * Lr))
- ... (53 more removed lines; see GitHub link above)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = DU, this.rootIds = new Set(RU.i.map((UU => (0, qU.j)(UU))))
```

#### 387. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13065-L13080` → after: `L40370-L40373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40370-L40373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40370-L40373) · [Before (L13065-L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13065-L13080)

```diff
-       const qr = yr.map((rr => ({
-         ...rr,
-         x: rr.x - kr,
-         y: rr.y - kr,
-         w: rr.w + 2 * kr,
-         h: rr.h + 2 * kr
-       })));
-       let Br = null,
-         ar = null;
-       if (rr.circle) {
-         const Lr = br(rr.circleThickness, tr),
-           Kr = function(rr, Lr) {
-             return rr + (rr % 2 === Lr ? 0 : 1)
-           }(Sr(rr, tr), pr),
-           Cr = (sr - Kr) / 2;
-         Br = Nr(Cr, Kr, Lr), kr > 0 && (ar = Nr(Cr - kr, Kr + 2 * kr, Lr + 2 * kr))
+       handles(UU) {
+         var oU;
+         const yU = null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta;
+         return void 0 !== yU && this.rootIds.has(yU.rootId)
```

#### 388. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13082-L13087` → after: `L40375-L40376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40375-L40376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40375-L40376) · [Before (L13082-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13082-L13087)

```diff
-       return {
-         cell: sr,
-         fills: yr,
-         outlines: kr > 0 ? qr : [],
-         ring: Br,
-         ringOutline: ar
+       affects(UU) {
+         return this.handles(UU)
```

#### 389. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13089-L13106` → after: `L40378-L40379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40378-L40379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40378-L40379) · [Before (L13089-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13089-L13106)

```diff
-     }
- 
-     function Sr(rr, Lr) {
-       return Math.round(rr.circleRadius * Lr * 2 + br(rr.circleThickness, Lr))
-     }
- 
-     function Rr(rr, Lr) {
-       return Math.max(2 - Lr, 2 * Math.round((rr - Lr) / 2) + Lr)
-     }
- 
-     function Nr(rr, Lr, tr) {
-       const pr = 2 * tr >= Lr - 1;
-       return {
-         x: rr,
-         y: rr,
-         size: Lr,
- ... (2 more removed lines; see GitHub link above)
+       placedBy(UU) {
+         return qU.i[UU].meta.rootName === RU.q ? null : RU.q
```

#### 390. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13108-L13130` → after: `L40381-L40449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40381-L40449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40381-L40449) · [Before (L13108-L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13108-L13130)

```diff
-     }
-     var yr = tr(1423);
-     const qr = 1.4;
- 
-     function Br(rr, Lr) {
-       return rr && Lr ? `scale(${qr})` : "scale(1)"
-     }
- 
-     function ar(rr) {
-       return "classic" === rr.settings.style ? (0, yr.jsx)(vr, {
-         ...rr
-       }) : (0, yr.jsx)(fr, {
-         ...rr
-       })
-     }
-     const er = .125;
- ... (7 more removed lines; see GitHub link above)
+       shape(UU, oU, yU, DU, VU) {
+         const {
+           rootId: kU,
+           rootName: MU,
+           rot: ZU
+         } = qU.i[VU].meta;
+         let nU = 0;
+         return RU.A[ZU].forEach(((RU, VU) => {
+           var MU;
+           let [TU, hU, PU] = RU;
+           const pU = null === (MU = qU.i[UU(oU + TU, yU + hU, DU + PU)]) || void 0 === MU ? void 0 : MU.meta;
+           (null === pU || void 0 === pU ? void 0 : pU.rootId) === kU && pU.rot === ZU && (nU |= 1 << VU)
+         })), (0, qU.j)((0, RU.g)(MU, ZU, nU))
+       }
+     }, ...VU.b.map((UU => new kU.d(UU))), new class {
+       constructor() {
+ ... (53 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13132-L13134` → after: `L40451-L40469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40451-L40469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40451-L40469) · [Before (L13132-L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13132-L13134)

```diff
-       if (rr.size !== Cr.c.size) {
-         const pr = rr.size / 100;
-         tr.fontSize = Lr ? `calc(max(1.3rem, 18px) * ${pr})` : `calc(1.3rem * ${pr})`, tr.marginTop = `-${er}em`, tr.transformOrigin = `50% calc(50% + ${er}em)`
+       affects(UU) {
+         return this.handles(UU)
+       }
+       shape(UU, oU, yU, RU, DU, VU, kU) {
+         const MU = GU(DU);
+         return VU ? (0, qU.j)(QU(MU.rot, this.reshapedHalf(UU, oU, yU, RU, MU))) : (0, qU.j)(QU(MU.rot, kU ? null : this.placedHalf(UU, oU, yU, RU, MU.rot)))
+       }
+       placedHalf(UU, oU, yU, qU, RU) {
+         const [DU, VU] = aU.b[RU];
+         for (const [kU, MU] of [
+             ["right", 1],
+             ["left", -1]
+           ]) {
+           const ZU = oU + MU * DU,
+             nU = qU + MU * VU,
+             TU = YU(UU, ZU, yU, nU);
+ ... (3 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13140-L13172` → after: `L40490-L40492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40490-L40492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40490-L40492) · [Before (L13140-L13172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13140-L13172)

```diff
-       let {
-         settings: Lr,
-         touch: tr,
-         inPreview: pr,
-         inEditor: Kr,
-         pressed: Cr = !1,
-         pressRef: br
-       } = rr;
-       return (0, yr.jsx)("div", {
-         className: sr()("Crosshair", {
-           Touch: tr,
-           CrosshairInPreview: pr,
-           CrosshairInEditor: Kr || pr
-         }),
-         ref: br,
-         style: {
- ... (17 more removed lines; see GitHub link above)
+       for (const qU of bU) {
+         var oU, yU;
+         if (qU.handles(UU)) return null !== (oU = null === (yU = qU.placedBy) || void 0 === yU ? void 0 : yU.call(qU, UU)) && void 0 !== oU ? oU : null
```

#### 393. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13178-L13184` → after: `L40516-L40517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40516-L40517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40516-L40517) · [Before (L13178-L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13178-L13184)

```diff
-         left: wr(rr.x, Lr),
-         top: wr(rr.y, Lr),
-         width: wr(rr.size, Lr),
-         height: wr(rr.size, Lr),
-         borderWidth: wr(rr.border, Lr),
-         borderColor: tr,
-         background: rr.filled ? tr : void 0
+         makers: new Set(oU),
+         roots: qU
```

#### 394. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13188-L13192` → after: `L40521-L40540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40521-L40540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40521-L40540) · [Before (L13188-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13188-L13192)

```diff
-       left: [-1, 0],
-       right: [1, 0],
-       up: [0, -1],
-       down: [0, 1]
-     };
+         water: hU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", VU.c]),
+         cryo: hU(!1, [VU.c], [])
+       },
+       pU = new Set([...PU.water.roots, ...PU.cryo.roots]),
+       mU = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       CU = RU.d.map((UU => mU[UU])),
+       wU = CU.map((UU => {
+         let [oU, yU, qU] = UU;
+         return VU.x.findIndex((UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13194-L13199` → after: `L40542-L40566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40542-L40566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40542-L40566) · [Before (L13194-L13199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13194-L13199)

```diff
-     function cr(rr, Lr, tr) {
-       const [pr, sr] = rr.arm ? gr[rr.arm] : [0, 0], Kr = Math.round(Lr * tr);
-       return {
-         left: wr(rr.x + pr * Kr, tr),
-         top: wr(rr.y + sr * Kr, tr)
-       }
+     function KU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const yU = qU.i[UU],
+         RU = null === yU || void 0 === yU ? void 0 : yU.meta.rootName,
+         hU = PU[oU];
+       if (!RU || !hU.roots.has(RU)) return null;
+       if ((0, DU.k)(RU)) return (0, VU.G)(yU.name) === oU ? MU : null;
+       if (RU === VU.k) return ZU;
+       if (RU === TU) return yU.name.endsWith("|Water") ? nU : null;
+       const [pU, mU] = kU.i[(yU.meta.rot || 1) - 1];
+       return (0, VU.K)(hU.makers.has(RU) ? "maker" : "user", [-pU, 0, -mU])
+     }
+ 
+     function FU(UU, oU, yU, RU) {
+       let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+ ... (9 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13203-L13207` → after: `L40570-L40571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40570-L40571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40570-L40571) · [Before (L13203-L13207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13203-L13207)

```diff
-       return rr.arm ? {
-         "data-arm": rr.arm,
-         "data-x": rr.x,
-         "data-y": rr.y
-       } : {}
+       const oU = qU.i[UU];
+       return oU ? (0, VU.G)(oU.name) : null
```

#### 397. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13211-L13271` → after: `L40576-L40599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40576-L40599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40576-L40599) · [Before (L13211-L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13211-L13271)

```diff
-       let {
-         settings: Lr,
-         inPreview: tr,
-         inEditor: pr,
-         pressed: br = !1,
-         spread: Sr,
-         spreadRef: Rr
-       } = rr;
-       const Nr = (0, Kr.useRef)(null),
-         {
-           box: Br,
-           dpr: ar
-         } = function(rr) {
-           const [Lr, tr] = (0, Kr.useState)({
-             box: {
-               left: 0,
- ... (45 more removed lines; see GitHub link above)
+       if (!lU) {
+         lU = new Map;
+         for (const UU of ["water", "cryo"])
+           for (let oU = 0; oU < 64; oU++)
+             for (const yU of [!1, !0]) lU.set((0, DU.m)(UU, oU, yU), {
+               bP: UU,
+               mask: oU,
+               full: yU
+             })
+       }
+       return lU.get(UU)
+     }
+     const rU = new Map(Array.from({
+       length: DU.i + 1
+     }, ((UU, oU) => [(0, DU.q)(oU), oU])));
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13273-L13320` → after: `L40601-L40644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40601-L40644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40601-L40644) · [Before (L13273-L13320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13273-L13320)

```diff
-           fr.current = rr, null === (Lr = Nr.current) || void 0 === Lr || Lr.querySelectorAll("[data-arm]").forEach((Lr => {
-             Object.assign(Lr.style, cr(function(rr) {
-               return {
-                 x: Number(rr.dataset.x),
-                 y: Number(rr.dataset.y),
-                 arm: rr.dataset.arm
-               }
-             }(Lr), rr, er.current))
-           }))
-         }, () => {
-           Rr.current = null
-         }
-       }), [Rr]);
-       const ur = null !== Sr && void 0 !== Sr ? Sr : fr.current;
-       return (0, yr.jsx)("div", {
-         ref: Nr,
- ... (32 more removed lines; see GitHub link above)
+           return null !== (oU = rU.get(UU)) && void 0 !== oU ? oU : null
+         }(mU)) && void 0 !== TU ? TU : 0) > 0
+       }))
+     }
+     class OU {
+       constructor() {
+         this.reshapeOffsets = CU
+       }
+       handles(UU) {
+         return null !== eU(UU)
+       }
+       affects(UU) {
+         var oU, yU;
+         return pU.has(null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.meta.rootName) && void 0 !== oU ? oU : "")
+       }
+       placedBy(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13323` → after: `L40647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40647) · [Before (L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13323)

```diff
-   35903: (rr, Lr, tr) => {
+   41373: (UU, oU, yU) => {
```

#### 400. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13326-L13327` → after: `L40650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40650) · [Before (L13326-L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13326-L13327)

```diff
-       e: () => er,
-       i: () => ar
+       e: () => MU
```

#### 401. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13329-L13336` → after: `L40652-L40655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40652-L40655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40652-L40655) · [Before (L13329-L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13329-L13336)

```diff
-     var pr = tr(35892);
-     const sr = "XH1-",
-       Kr = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
-       Cr = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
-       br = ["color", "outlineColor"],
-       kr = 1 + 3 * br.length + Cr.length + 1,
-       Sr = Math.ceil(8 * kr / Math.log2(62)),
-       Rr = sr.length + Sr;
+     var qU = yU(422),
+       RU = yU.n(qU),
+       DU = yU(41378),
+       VU = yU.n(DU);
```

#### 402. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13339-L13341` → after: `L40658-L40675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40658-L40675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40658-L40675) · [Before (L13339-L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13339-L13341)

```diff
-       let Lr = 90;
-       for (const tr of rr) Lr = 31 * Lr + tr & 255;
-       return Lr
+       return {
+         name: "collideEntitiesProjectile",
+         order: 70,
+         state: {
+           callback: null,
+           _lastPos: null
+         },
+         JG: function(UU, oU) {},
+         pB: null,
+         system: function(oU, yU) {
+           ! function(UU) {
+             const oU = UU.YG.Y5("collideEntitiesProjectile");
+             if (0 === oU.length) return;
+             const yU = hU(UU);
+             for (const qU of oU) qU && TU(UU, qU, yU)
+           }(UU)
+ ... (2 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13347-L13351` → after: `L40679-L40700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40679-L40700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40679-L40700) · [Before (L13347-L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13347-L13351)

```diff
-       let tr = 0n;
-       for (const sr of rr) {
-         const rr = yr.indexOf(sr);
-         if (rr < 0) return null;
-         tr = tr * qr + BigInt(rr)
+       var yU;
+       const qU = hU(UU),
+         DU = UU.YG.TUU(oU),
+         VU = UU.YG.iUU(oU),
+         kU = [DU.Qh.base[0] + VU.width / 2, DU.Qh.base[1] + VU.height / 2, DU.Qh.base[2] + VU.width / 2];
+       RU().add(kU, kU, null !== (yU = VU.RP) && void 0 !== yU ? yU : UU.RP), TU(UU, UU.YG.getState(oU, "collideEntitiesProjectile"), qU, kU)
+     }
+     const ZU = RU().create(),
+       nU = [];
+ 
+     function TU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.YG.SF(oU.I5);
+       if (null === oU._lastPos) return void(oU._lastPos = RU().clone(qU));
+       RU().sub(ZU, qU, oU._lastPos);
+       const DU = RU().length(ZU);
+       0 === DU && (ZU[0] = 1e-4);
+ ... (6 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13353-L13356` → after: `L40702-L40703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40702-L40703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40702-L40703) · [Before (L13353-L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13353-L13356)

```diff
-       if (tr >> BigInt(8 * Lr) !== 0n) return null;
-       const pr = [];
-       for (let sr = 0; sr < Lr; sr++) pr.unshift(Number(0xffn & tr)), tr >>= 8n;
-       return pr
+       var kU, MU;
+       RU().copy(oU._lastPos, qU)
```

#### 405. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13360-L13367` → after: `L40707-L40738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40707-L40738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40707-L40738) · [Before (L13360-L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13360-L13367)

```diff
-       let Lr = "shapes" === rr.style ? 1 : 0;
-       Kr.forEach(((tr, pr) => {
-         rr[tr] && (Lr |= 1 << pr + 1)
-       }));
-       const tr = [Lr];
-       for (const sr of br) {
-         const Lr = (0, pr.g)(sr, rr[sr]);
-         tr.push(Lr >> 16 & 255, Lr >> 8 & 255, 255 & Lr)
+       const oU = UU.YG.Y5("collideEntities");
+       for (let DU = 0; DU < oU.length; DU++) {
+         var yU, qU;
+         const VU = UU.YG.iUU(oU[DU].I5),
+           kU = oU[DU].pVU / 2,
+           MU = oU[DU].mVU / 2;
+         nU[DU] = [
+           [VU.WDU[0] - kU, VU.WDU[1] - MU, VU.WDU[2] - kU],
+           [VU.WDU[3] + kU, VU.WDU[4] + MU, VU.WDU[5] + kU]
+         ], RU().add(nU[DU][0], nU[DU][0], null !== (yU = VU.RP) && void 0 !== yU ? yU : UU.RP), RU().add(nU[DU][1], nU[DU][1], null !== (qU = VU.RP) && void 0 !== qU ? qU : UU.RP)
+       }
+       return nU.length = oU.length, oU.slice()
+     }
+   },
+   40584: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (16 more added lines; see GitHub link above)
```

#### 406. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13369-L13374` → after: `L40740-L40759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40740-L40759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40740-L40759) · [Before (L13369-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13369-L13374)

```diff
-       for (const sr of Cr) {
-         const {
-           min: Lr,
-           step: Kr
-         } = pr.b[sr];
-         tr.push(Math.round(((0, pr.g)(sr, rr[sr]) - Lr) / Kr))
+       shouldIgnoreCrouchingSpeedReduction() {
+         return this._flying || this.isInFluid() && !this.isOnGround()
+       }
+       isInFluid() {
+         return this._cachedInFluid
+       }
+       isOnGround() {
+         return this.Lh.YG.TUU(this.I5).atRestY() < 0
+       }
+       isInCobweb() {
+         return this._cachedInCobweb
+       }
+       getBlockIdsStandingOn() {
+         return (0, qU.f)(this.Lh, this.I5, !1)
+       }
+       hitWhilstAirborne(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13386-L13390` → after: `L40765-L40766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40765-L40766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40765-L40766) · [Before (L13386-L13390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13386-L13390)

```diff
-       for (const Lr of rr.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sr}})`, "gi"))) {
-         const rr = Zr(Br(Lr[1], kr));
-         if (rr) return rr
-       }
-       return null
+       const oU = UU.YG.sRU(UU.zW);
+       return kU && MU && (oU.isInCobweb !== kU || oU.isInFluid !== MU)
```

#### 408. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13394-L13410` → after: `L40770-L40778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40770-L40778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40770-L40778) · [Before (L13394-L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13394-L13410)

```diff
-       if (!rr || rr.length !== kr || Nr(rr.slice(0, -1)) !== rr[rr.length - 1]) return null;
-       const Lr = rr[0],
-         tr = {
-           ...pr.c,
-           style: 1 & Lr ? "shapes" : "classic"
-         };
-       Kr.forEach(((rr, pr) => {
-         tr[rr] = 0 !== (Lr & 1 << pr + 1)
-       }));
-       let sr = 1;
-       for (const pr of br) tr[pr] = rr[sr] << 16 | rr[sr + 1] << 8 | rr[sr + 2], sr += 3;
-       for (const Kr of Cr) {
-         const {
-           min: Lr,
-           step: Cr
-         } = pr.b[Kr];
- ... (1 more removed lines; see GitHub link above)
+       return {
+         name: "movement",
+         order: 30,
+         stateConstructor: VU,
+         JG: (oU, yU) => {
+           yU.Lh = UU, kU = yU.isInCobweb, MU = yU.isInFluid
+         },
+         pB: null,
+         system: function(UU, oU) {}
```

#### 409. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13415` → after: `L40782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40782) · [Before (L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13415)

```diff
-   35892: (rr, Lr, tr) => {
+   40072: (UU, oU, yU) => {
```

#### 410. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13417-L13418` → after: `L40784-L40820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40784-L40820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40784-L40820) · [Before (L13417-L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13417-L13418)

```diff
-       b: () => pr,
-       c: () => sr,
+       d: () => qU
+     });
+     const qU = {
+       opacity: 1,
+       zIndex: 0,
+       overlayColour: null,
+       canAttack: !1,
+       canSee: !0,
+       interactable: !1,
+       interactionPrompt: null,
+       showDamageAmounts: !0,
+       lockHeadToBody: !1,
+       killfeedColour: "",
+       meshScaling: {},
+       colorInLobbyLeaderboard: "",
+       lobbyLeaderboardValues: {},
+ ... (21 more added lines; see GitHub link above)
```

#### 411. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13420` → after: `L40822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40822) · [Before (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13420)

```diff
-       k: () => Sr,
+       h: () => PU,
```

#### 412. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13424` → after: `L40826-L40828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40826-L40828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40826-L40828) · [Before (L13424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13424)

```diff
-       t: () => Cr
+       r: () => hU,
+       v: () => mU,
+       y: () => pU
```

#### 413. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13426-L13502` → after: `L40830-L40832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40830-L40832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40830-L40832) · [Before (L13426-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13426-L13502)

```diff
-     const pr = {
-         opacity: {
-           min: 5,
-           max: 100,
-           step: 1
-         },
-         outline: {
-           min: 0,
-           max: 4,
-           step: .1
-         },
-         size: {
-           min: 25,
-           max: 400,
-           step: 5
-         },
- ... (61 more removed lines; see GitHub link above)
+     var qU = yU(224),
+       RU = yU(11120),
+       DU = yU(40721);
```

#### 414. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13505-L13514` → after: `L40835-L40861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40835-L40861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40835-L40861) · [Before (L13505-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13505-L13514)

```diff
-       var tr;
-       const {
-         min: Kr,
-         max: Cr,
-         step: br
-       } = pr[rr];
-       if (!Number.isFinite(Lr)) return sr[rr];
-       const kr = (null !== (tr = String(br).split(".")[1]) && void 0 !== tr ? tr : "").length,
-         Sr = Number((Math.round(Lr / br) * br).toFixed(kr));
-       return Math.min(Cr, Math.max(Kr, Sr))
+       return null !== oU && void 0 !== oU ? oU : UU ? 0 : qU.f.ezBridgeGrowMs
+     }
+     const kU = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function MU(UU, oU, yU, qU, RU) {
+       for (const [DU, VU, MU] of kU) {
+         if (RU) {
+           const UU = oU + .5 + .5 * DU,
+             yU = qU + .5 + .5 * MU;
+           if (DU * (RU[0] - UU) + MU * (RU[2] - yU) <= 0) continue
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13518-L13521` → after: `L40865-L40881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40865-L40881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40865-L40881) · [Before (L13518-L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13518-L13521)

```diff
-       const pr = "number" === typeof tr ? Kr(Lr, tr) : tr;
-       return {
-         ...rr,
-         [Lr]: pr
+       const qU = oU - UU;
+       if (qU <= 0) return nU;
+       const RU = Math.min(1, Math.max(0, (yU - UU) / qU));
+       return ZU + (nU - ZU) * RU
+     }
+ 
+     function pU(UU, oU, yU) {
+       const qU = PU(UU.startedAtMs, UU.endsAtMs, yU);
+       return PU(oU.startedAtMs, oU.endsAtMs, yU) >= qU ? oU : UU
+     }
+ 
+     function mU(UU, oU, yU) {
+       let qU = 1 / 0;
+       for (let RU = 0; RU < 3; RU++) {
+         if (0 === oU[RU]) continue;
+         const DU = oU[RU] > 0 ? yU[RU] + 1 : yU[RU];
+ ... (1 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13525-L13527` → after: `L40934-L40935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40934-L40935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40934-L40935) · [Before (L13525-L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13525-L13527)

```diff
-     function br(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(sr).every((pr => tr.includes(pr) || rr[pr] === Lr[pr]))
+     function kU(UU) {
+       return DU.find((oU => oU.name === UU))
```

#### 417. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13531` → after: `L40939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40939) · [Before (L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13531)

```diff
-       return br(rr, sr)
+       return null === UU ? void 0 : VU.get(UU)
```

#### 418. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13535` → after: `L40947-L40948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40947-L40948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40947-L40948) · [Before (L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13535)

```diff
-       return `#${rr.toString(16).padStart(6,"0")}`
+       var oU, yU;
+       return null !== (oU = null === (yU = MU(UU)) || void 0 === yU ? void 0 : yU.kind.family) && void 0 !== oU ? oU : hU(UU)
```

#### 419. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13539-L13540` → after: `L40952-L40953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40952-L40953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40952-L40953) · [Before (L13539-L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13539-L13540)

```diff
-       const Lr = /^#?([0-9a-f]{6})$/i.exec(rr.trim());
-       return Lr ? parseInt(Lr[1], 16) : null
+       var oU;
+       return null === UU ? null : null !== (oU = nU.get(UU)) && void 0 !== oU ? oU : null
```

#### 420. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13542-L13554` → after: `L40955-L40962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40955-L40962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40955-L40962) · [Before (L13542-L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13542-L13554)

```diff
-   },
-   35908: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Nr,
-       h: () => yr
-     });
-     var pr = tr(72),
-       sr = tr(50),
-       Kr = tr(35903),
-       Cr = tr(35892);
-     const br = "crosshairCode";
-     let kr = null;
-     const Sr = new Set;
+     RU.i.Obsidian.id, RU.i["Messy Stone"].id;
+ 
+     function PU(UU) {
+       return DU.filter((oU => oU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
+     }
+     const pU = 64,
+       mU = 48,
+       CU = 15;
```

#### 421. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13557-L13560` → after: `L40965-L40974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40965-L40974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40965-L40974) · [Before (L13557-L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13557-L13560)

```diff
-       if (null === kr) {
-         var rr;
-         const Lr = sr.h.getItem(br);
-         kr = null !== (rr = "string" === typeof Lr ? (0, Kr.e)(Lr) : null) && void 0 !== rr ? rr : Cr.c
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
+         let UU = 0;
+         for (const oU of DU) UU = Math.max(UU, oU.stillId, oU.sourceId, oU.fallingId, ...oU.flowingIds);
+         return UU
+       }() + 1;
+       const oU = new Uint8Array(UU);
+       for (const qU of DU) {
+         const RU = ("water" === qU.family ? 1 : 2) << 4;
+         for (const yU of [qU.stillId, qU.sourceId]) yU < UU && (oU[yU] = RU);
+         for (const DU of [qU.fallingId, ...qU.flowingIds]) DU < UU && (oU[DU] = RU | pU | ("flowing" !== (yU = VU.get(DU)).state ? 0 : 2 + Math.round(12 * yU.distance / yU.kind.reach)))
```

#### 422. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13564-L13568` → after: `L40979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40979) · [Before (L13564-L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13564-L13568)

```diff
- 
-     function Nr(rr) {
-       kr = rr, (0, Cr.l)(rr) ? sr.h.removeItem(br) : sr.h.setItem(br, (0, Kr.i)(rr));
-       for (const Lr of Sr) Lr()
-     }
+     let KU = null;
```

#### 423. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13571-L13580` → after: `L40982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40982) · [Before (L13571-L13580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13571-L13580)

```diff
-       const [rr, Lr] = (0, pr.useState)(Rr);
-       return (0, pr.useEffect)((() => {
-         const rr = () => {
-           Lr(Rr())
-         };
-         return rr(), tr = rr, Sr.add(tr), () => {
-           Sr.delete(tr)
-         };
-         var tr
-       }), []), rr
+       return KU ??= wU(), KU
```

#### 424. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13583` → after: `L40985-L40988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40985-L40988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40985-L40988) · [Before (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13583)

```diff
-   35981: (rr, Lr, tr) => {
+   40638: (UU, oU, yU) => {
+     function qU(UU) {
+       return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
+     }
```

#### 425. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13585-L13587` → after: `L40990-L41001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R40990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L40990-L41001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L40990-L41001) · [Before (L13585-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13585-L13587)

```diff
-       c: () => sr,
-       g: () => Cr,
-       k: () => Kr
+       A: () => FU,
+       D: () => wU,
+       e: () => KU,
+       f: () => GU,
+       i: () => OU,
+       k: () => QU,
+       m: () => kU,
+       p: () => VU,
+       t: () => DU,
+       u: () => YU,
+       x: () => JU,
+       z: () => MU
```

#### 426. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13589-L13619` → after: `L41003-L41035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41003-L41035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41003-L41035) · [Before (L13589-L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13589-L13619)

```diff
-     var pr = tr(72);
-     const sr = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(rr) {
-         var Lr;
-         return null !== (Lr = this.inFlight.get(rr)) && void 0 !== Lr ? Lr : 0
-       }
-       setInFlight(rr, Lr) {
-         this.getInFlight(rr) !== Lr && (this.inFlight.set(rr, Lr), this.notify())
-       }
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
-         }
- ... (15 more removed lines; see GitHub link above)
+     const RU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function DU(UU) {
+       if (function(UU) {
+           for (let oU = 0; oU < RU.length; oU++)
+             if (UU === RU[oU]) return !0;
+           return !1
+         }(UU)) return !1;
+       const oU = qU(UU);
+       return "op" === oU || "ep" === oU || "wi" === oU || "pp" === oU || "fp:call" === UU || "fp:t" === UU
+     }
+ 
+     function VU(UU) {
+       return "fp" === qU(UU) && !DU(UU)
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 427. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13621-L13622` → after: `L41037-L41058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41037-L41058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41037-L41058) · [Before (L13621-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13621-L13622)

```diff
-       notify() {
-         for (const rr of this.listeners) rr()
+       return oU + 1
+     }
+ 
+     function TU(UU) {
+       return "unknown" === UU || nU(UU) >= 0
+     }
+ 
+     function hU(UU, oU) {
+       return UU[oU] >= "\ud800" && UU[oU] <= "\udbff" && oU + 1 < UU.length && UU[oU + 1] >= "\udc00" && UU[oU + 1] <= "\udfff" ? 2 : 1
+     }
+ 
+     function PU(UU, oU, yU) {
+       return 2 === yU ? 4 : UU[oU] <= "\x7f" ? 1 : UU[oU] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function pU(UU, oU, yU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 428. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13624` → after: `L41060-L41061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41060-L41061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41060-L41061) · [Before (L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13624)

```diff
-     };
+       return qU
+     }
```

#### 429. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13627-L13633` → after: `L41064-L41069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41064-L41069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41064-L41069) · [Before (L13627-L13633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13627-L13633)

```diff
-       const [tr, Kr] = (0, pr.useState)((() => sr.getInFlight(rr)));
-       return (0, pr.useLayoutEffect)((() => {
-         const Lr = () => {
-           Kr(sr.getInFlight(rr))
-         };
-         return Lr(), sr.subscribe(Lr)
-       }), [rr]), Math.max(0, Lr - tr)
+       let yU = oU + 8;
+       if (oU < UU.length && "-" === UU[oU]) yU = oU + 1;
+       else
+         for (let qU = oU; qU < yU; qU++)
+           if (qU >= UU.length || !(UU[qU] >= "0" && UU[qU] <= "9" || UU[qU] >= "a" && UU[qU] <= "f")) return -1;
+       return yU < UU.length && " " === UU[yU] ? yU + 1 : -1
```

#### 430. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13637-L13640` → after: `L41073-L41078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41073-L41078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41073-L41078) · [Before (L13637-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13637-L13640)

```diff
-       let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       (0, pr.useLayoutEffect)((() => {
-         if (tr) return sr.addLanding(rr, Lr.current)
-       }), [rr, Lr, tr])
+       const yU = mU(UU, oU),
+         qU = yU < 0 ? -1 : mU(UU, yU);
+       return qU < 0 ? null : {
+         script: yU,
+         where: qU
+       }
```

#### 431. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13660` → after: `L41082-L41102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41082-L41102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41082-L41102) · [Before (L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13660)

```diff
-       sr = rr
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof UU) return "t";
+       const yU = CU(UU, 0);
+       if (null === yU || UU.length - yU.where > ZU) return "t";
+       let qU = "";
+       for (let ZU = yU.where; ZU < UU.length; ZU++) qU += UU[ZU];
+       if (!TU(qU)) return "t";
+       let RU = 2;
+       for (let ZU = 0; ZU < UU.length;) {
+         const oU = hU(UU, ZU);
+         RU += PU(UU, ZU, oU), ZU += oU
+       }
+       if (RU <= oU) return `t ${UU}`;
+       const DU = nU(UU),
+         VU = oU - 2 - (UU.length - DU);
+       if (VU < yU.where) return "t";
+ ... (5 more added lines; see GitHub link above)
```

#### 432. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13663` → after: `L41106-L41109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41106-L41109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41106-L41109) · [Before (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13663)

```diff
-     function Cr() {
+     function FU(UU) {
+       let oU = "so:";
+       const yU = pU(UU, UU.length, KU - oU.length);
+       for (let qU = 0; qU < yU; qU++) oU += UU[qU];
```

#### 433. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13666-L13786` → after: `L41112-L41116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41112-L41116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41112-L41116) · [Before (L13666-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13666-L13786)

```diff
-   },
-   10371: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr,
-       g: () => Sr,
-       h: () => Rr,
-       k: () => kr
-     });
-     var pr = tr(33);
-     const sr = 1500,
-       Kr = 1e3,
-       Cr = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
- ... (105 more removed lines; see GitHub link above)
+     const eU = "BABYLON ",
+       lU = "DECODE ",
+       sU = "BABYLON@ ",
+       rU = "BABYLON~ ",
+       aU = "BABYLON~@ ";
```

#### 434. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13789` → after: `L41119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41119) · [Before (L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13789)

```diff
-       return rr instanceof Error && br.has(rr.message) ? rr.message : void 0
+       return FU(eU + UU)
```

#### 435. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13793` → after: `L41123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41123) · [Before (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13793)

```diff
-       pr.l.qN("hideBottomMessage", rr.text)
+       return FU(rU + UU)
```

#### 436. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13796-L13803` → after: `L41126-L41127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41126-L41127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41126-L41127) · [Before (L13796-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13796-L13803)

```diff
-     function Rr(rr) {
-       var Lr;
-       const tr = null !== (Lr = rr.timeoutMs) && void 0 !== Lr ? Lr : "Error" === rr.type ? sr : Kr;
-       pr.l.qN("showBottomMessage", {
-         message: rr.text,
-         timeoutLength: tr,
-         type: rr.type
-       })
+     function GU(UU, oU) {
+       return FU(sU + UU + " " + oU)
```

#### 437. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13814` → after: `L41131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41131) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13814)

```diff
-       return rr && !Lr
+       return FU(aU + UU + " " + oU)
```

#### 438. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13817-L13818` → after: `L41134-L41135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41134-L41135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41134-L41135) · [Before (L13817-L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13817-L13818)

```diff
-     function Kr() {
-       return sr(pr.d.get("isTouchScreen"), pr.d.get("clientEscMenuOptions").touchActionButtons)
+     function QU(UU) {
+       return FU(lU + UU)
```

#### 439. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13821` → after: `L41138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41138) · [Before (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13821)

```diff
-   5963: (rr, Lr, tr) => {
+   41120: (UU, oU, yU) => {
```

#### 440. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13823-L13825` → after: `L41140-L41142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41140-L41142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41140-L41142) · [Before (L13823-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13823-L13825)

```diff
-       e: () => Cr,
-       i: () => Kr,
-       m: () => sr
+       d: () => MU,
+       f: () => kU,
+       g: () => ZU
```

#### 441. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13827` → after: `L41144-L41146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41144-L41146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41144-L41146) · [Before (L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13827)

```diff
-     let pr = null;
+     var qU = yU(7938),
+       RU = yU(411),
+       DU = yU(734);
```

#### 442. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13830` → after: `L41149-L41150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41149-L41150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41149-L41150) · [Before (L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13830)

```diff
-       pr = rr
+       var oU;
+       return !0 === (null === UU || void 0 === UU || null === (oU = UU.name) || void 0 === oU ? void 0 : oU.includes("Firecracker"))
```

#### 443. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13833-L13834` → after: `L41153-L41156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41153-L41156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41153-L41156) · [Before (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13833-L13834)

```diff
-     function Kr() {
-       return pr
+     function kU(UU) {
+       for (let oU = 0; oU < DU.t; oU++)
+         if (VU(UU.getItemAtIdx(oU))) return oU;
+       return null
```

#### 444. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13838` → after: `L41160-L41176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41160-L41176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41160-L41176) · [Before (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13838)

```diff
-       return "bloxd" === rr.site && !rr.isMobileApp && !rr.isTouchScreen
+       let oU = 0;
+       for (let qU = 0; qU < DU.t; qU++) {
+         const RU = UU.getItemAtIdx(qU);
+         var yU;
+         if (VU(RU)) oU += null !== (yU = RU.amount) && void 0 !== yU ? yU : 1
+       }
+       return oU
+     }
+ 
+     function ZU(UU, oU, yU, DU) {
+       if (yU !== qU.m.GLIDING && DU !== qU.m.GLIDING) return;
+       const VU = UU.YG.sRU(oU);
+       if (VU.gliderFuelCooldownEnd = 0, yU === qU.m.GLIDING) {
+         var MU;
+         const yU = null === (MU = UU.YG.jRU(oU)) || void 0 === MU ? void 0 : MU.inventory;
+         yU && null !== kU(yU) && UU.bloxd.startGliderFuelCooldown(oU, VU, RU.h.getFirecrackerCooldownMultiplier(yU.getItemAtSelectedSlot()))
+ ... (1 more added lines; see GitHub link above)
```

#### 445. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13841` → after: `L41179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41179) · [Before (L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13841)

```diff
-   35851: (rr, Lr, tr) => {
+   39697: (UU, oU, yU) => {
```

#### 446. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13843` → after: `L41181-L41182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41181-L41182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41181-L41182) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13843)

```diff
-       return rr && !Lr
+       var yU, qU, RU, DU, VU, kU, MU, ZU;
+       return UU.name === oU.name && ((null === (yU = UU.attributes) || void 0 === yU || null === (qU = yU.customAttributes) || void 0 === qU ? void 0 : qU.stackKey) === (null === (RU = oU.attributes) || void 0 === RU || null === (DU = RU.customAttributes) || void 0 === DU ? void  … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13852-L13895` → after: `L41186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41186) · [Before (L13852-L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13852-L13895)

```diff
-     });
-     var pr = tr(1446);
- 
-     function sr() {
-       var rr, Lr;
-       return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const Kr = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
- ... (28 more removed lines; see GitHub link above)
+     })
```

#### 448. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13897` → after: `L41188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41188) · [Before (L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13897)

```diff
-   35814: (rr, Lr, tr) => {
+   40950: (UU, oU, yU) => {
```

#### 449. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13899` → after: `L41190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41190) · [Before (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13899)

```diff
-       e: () => vr,
+       c: () => DU,
```

#### 450. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13902` → after: `L41193-L41196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41193-L41196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41193-L41196) · [Before (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13902)

```diff
-       k: () => Br
+       m: () => ZU,
+       q: () => TU,
+       t: () => nU,
+       w: () => RU
```

#### 451. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13904-L13914` → after: `L41198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41198) · [Before (L13904-L13914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13904-L13914)

```diff
-     var pr = tr(160),
-       sr = tr(1407),
-       Kr = tr(1330),
-       Cr = tr(1244),
-       br = tr(1987);
-     const kr = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var qU = yU(3374);
```

#### 452. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13917` → after: `L41201-L41202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41201-L41202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41201-L41202) · [Before (L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13917)

```diff
-       return kr[rr]
+       const oU = new qU.k(`blockBreakDrop|${UU}`);
+       return () => oU.next()
```

#### 453. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13921` → after: `L41206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41206) · [Before (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13921)

```diff
-       return (0, br.b)(rr) ? "outdated" : rr instanceof pr.d ? 429 === rr.httpCode ? "busy" : "server" : "offline"
+       UU.gravityMultiplier = 2, UU.friction = 4, UU.KZ = .02, UU.oP = 0, UU.fluidDrag = .2
```

#### 454. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13924-L13930` → after: `L41209-L41210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41209-L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41209-L41210) · [Before (L13924-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13924-L13930)

```diff
-     function Nr(rr, Lr, tr) {
-       return (0, Cr.postJsonWithMetricsCookiesAndJsonResponse)(`${Kr.clientSideServerUrls.indexUrl}${Lr}`, tr, {
-         retries: 3
-       }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Lr, rr), {
-         outcome: "failed",
-         failure: Rr(rr)
-       })))
+     function VU(UU, oU) {
+       return [UU[0] + .2 * oU() + .4, UU[1] + .5, UU[2] + .2 * oU() + .4]
```

#### 455. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13934` → after: `L41215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41215) · [Before (L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13934)

```diff
-       return "outcome" in rr && "failed" === rr.outcome
+       return [kU - UU() * kU * 2, .05, kU - UU() * kU * 2]
```

#### 456. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13938-L13959` → after: `L41219-L41220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41219-L41220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41219-L41220) · [Before (L13938-L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13938-L13959)

```diff
-       return console.error("Error when trying to get with new name from DB", rr), {
-         outcome: "refused",
-         message: rr
-       }
-     }
-     async function Br(rr) {
-       const Lr = await Nr(rr, "/index/name/random", {});
-       return yr(Lr) ? Lr : "err" in Lr ? qr(Lr.err) : (rr.setPlayerName(Lr.name), {
-         outcome: "changed",
-         name: Lr.name
-       })
-     }
-     async function ar(rr, Lr) {
-       const tr = await Nr(rr, "/index/name/update", {
-         name: Lr
-       });
- ... (6 more removed lines; see GitHub link above)
+       const oU = Math.hypot(UU[0], UU[1], UU[2]);
+       return oU > 0 && Number.isFinite(oU) ? [UU[0] / oU, UU[1] / oU, UU[2] / oU] : null
```

#### 457. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13963-L13966` → after: `L41224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41224) · [Before (L13963-L13966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13963-L13966)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const pr = 1 === Lr ? 1 : 10 ** (Lr - 1),
-         Kr = String(pr + Math.floor(tr() * (10 ** Lr - pr)));
-       return `${rr.slice(0,sr.f-Lr)}${Kr}`
+       return [UU[0] + .5 * oU[0], UU[1] + .5 * oU[1], UU[2] + .5 * oU[2]]
```

#### 458. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13968-L13979` → after: `L41226-L41228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41226-L41228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41226-L41228) · [Before (L13968-L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13968-L13979)

```diff
-     const Zr = [1, 2, 3, 4];
-     async function vr(rr, Lr) {
-       const tr = await ar(rr, Lr);
-       if ("taken" !== tr.outcome) return tr;
-       for (const pr of Zr) {
-         const tr = er(Lr, pr),
-           sr = await ar(rr, tr);
-         if ("taken" !== sr.outcome) return sr
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function TU(UU) {
+       return [3.5 / 30 * UU[0], 7 / 30 * UU[1], 3.5 / 30 * UU[2]]
```

#### 459. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13982` → after: `L41231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41231) · [Before (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13982)

```diff
-   35873: (rr, Lr, tr) => {
+   41115: (UU, oU, yU) => {
```

#### 460. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13984` → after: `L41233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41233) · [Before (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13984)

```diff
-       c: () => br,
+       e: () => qU,
```

#### 461. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13987-L13990` → after: `L41236-L41255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41236-L41255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41236-L41255) · [Before (L13987-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13987-L13990)

```diff
-     var pr = tr(26);
-     const sr = 24,
-       Kr = "farNametags",
-       Cr = 1e5;
+     const qU = ["Chest", "Loot Chest", "Moonstone Chest"],
+       RU = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 462. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13992-L13994` → after: `L41257-L41263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41257-L41263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41257-L41263) · [Before (L13992-L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13992-L13994)

```diff
-     function br() {
-       var rr;
-       return null === (rr = pr.d.get("showDistantNametags")) || void 0 === rr || rr
+     function DU(UU) {
+       return RU.find((oU => oU.exactMatch ? UU === oU.name : UU.includes(oU.name)))
+     }
+   },
+   39834: (UU, oU, yU) => {
+     function qU(UU) {
+       return UU.includes("Leaf Bed")
```

#### 463. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L13997-L14003` → after: `L41266-L41267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41266-L41267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41266-L41267) · [Before (L13997-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L13997-L14003)

```diff
-     function kr() {
-       var rr;
-       return null !== (rr = function() {
-         const rr = new URLSearchParams(window.location.search).get(Kr),
-           Lr = null === rr || "" === rr ? NaN : Number(rr);
-         return Number.isFinite(Lr) && Lr >= 0 ? Math.min(Lr, Cr) : null
-       }()) && void 0 !== rr ? rr : br() ? 0 : sr
+     function RU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
```

#### 464. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14020-L14025` → after: `L41270-L41271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41270-L41271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41270-L41271) · [Before (L14020-L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14020-L14025)

```diff
-     function Rr(rr, Lr, tr) {
-       return {
-         ...rr,
-         alpha: rr.alpha - Lr * pr,
-         beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
-       }
+     function DU(UU) {
+       return UU.includes(" Strongbed")
```

#### 465. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14029-L14075` → after: `L41275-L41301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41275-L41301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41275-L41301) · [Before (L14029-L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14029-L14075)

```diff
-       const {
-         canvas: Lr
-       } = rr;
-       let tr = null;
-       const pr = rr => {
-           var pr;
-           tr = {
-             pointer: rr.pointerId,
-             x: rr.clientX,
-             y: rr.clientY
-           }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
-         },
-         Kr = Lr => {
-           var pr;
-           const sr = rr.orbit;
-           if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
- ... (31 more removed lines; see GitHub link above)
+       return qU(UU) || RU(UU) || DU(UU)
+     }
+     yU.d(oU, {
+       d: () => VU,
+       f: () => qU,
+       i: () => DU,
+       m: () => RU
+     })
+   },
+   39831: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU
+     });
+     var qU = yU(39834),
+       RU = yU(11120);
+     const DU = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 466. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14078` → after: `L41304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41304) · [Before (L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14078)

```diff
-   35879: (rr, Lr, tr) => {
+   41398: (UU, oU, yU) => {
```

#### 467. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14084-L14099` → after: `L41309-L41315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41309-L41315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41309-L41315) · [Before (L14084-L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14084-L14099)

```diff
-     var pr = tr(278),
-       sr = tr(107),
-       Kr = tr(142),
-       Cr = tr(137),
-       br = tr(684);
-     const kr = new Set(["mali_bifrost"]);
- 
-     function Sr() {
-       if (br.h) return;
-       const rr = (0, sr.pageOperatingSystem)();
-       if ("android" !== rr && "windows" !== rr || (0, br.e)("webgl_default")) return;
-       if ("windows" === rr) return rr => "qualcomm" === (0, sr.normaliseGpuVendor)((0, Cr.d)(rr).vendor);
-       const Lr = (0, Kr.p)(),
-         tr = null === Lr ? (0, pr.l)() : (0, pr.g)(Lr.vendor, Lr.renderer);
-       return null !== tr && kr.has(tr) ? rr => (0, pr.i)((0, Cr.d)(rr).vendor, tr) : void 0
-     }
+     var qU = yU(41396),
+       RU = yU(41400);
+     const DU = .6,
+       VU = .2,
+       kU = .5,
+       MU = .3,
+       ZU = .6;
```

#### 468. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14102-L14115` → after: `L41318-L41333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41318-L41333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41318-L41333) · [Before (L14102-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14102-L14115)

```diff
-       return rr ? () => !0 : Lr()
-     }
-     async function Nr(rr) {
-       try {
-         const Lr = Rr(rr, Sr),
-           tr = navigator.gpu;
-         if (void 0 === Lr || void 0 === tr) return !1;
-         const pr = await (0, Cr.q)(tr, {
-           seed: !1,
-           compatibility: Lr
-         });
-         return "string" !== typeof pr && pr.compatibility && !(0, Cr.k)(pr.adapter)
-       } catch (Lr) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", Lr), !1
+       var yU;
+       const nU = (0, qU.c)(oU),
+         TU = nU.physicsBodyDimensions.width,
+         hU = nU.physicsBodyDimensions.height,
+         PU = nU.hitBoxDimensions.width,
+         pU = nU.hitBoxDimensions.height,
+         mU = Math.min(Math.max(TU * UU, VU), RU.h),
+         CU = Math.min(Math.max(hU * UU, kU), RU.e),
+         wU = Math.max(PU * Math.min(UU, RU.h / TU), MU),
+         KU = Math.max(pU * Math.min(UU, RU.e / hU), ZU);
+       return {
+         physicsBodyWidth: mU,
+         physicsBodyHeight: CU,
+         collideEntitiesWidthExpand: Math.max(0, wU - mU),
+         collideEntitiesHeightExpand: Math.max(0, KU - CU),
+         shadowSize: DU * UU * (null !== (yU = nU.modelScale) && void 0 !== yU ? yU : 1)
```

#### 469. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14119` → after: `L41337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41337) · [Before (L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14119)

```diff
-   35988: (rr, Lr, tr) => {
+   40617: (UU, oU, yU) => {
```

#### 470. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14122` → after: `L41340-L41341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41340-L41341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41340-L41341) · [Before (L14122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14122)

```diff
-       f: () => Cr
+       f: () => ZU,
+       j: () => kU
```

#### 471. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14124-L14304` → after: `L41343-L41349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41343-L41349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41343-L41349) · [Before (L14124-L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14124-L14304)

```diff
-     const pr = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (165 more removed lines; see GitHub link above)
+     var qU = yU(40624),
+       RU = yU(4535),
+       DU = yU.n(RU);
+ 
+     function VU(UU, oU, yU) {
+       return `${UU}|${oU}|${yU}`
+     }
```

#### 472. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14307-L14333` → after: `L41352-L41353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41352-L41353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41352-L41353) · [Before (L14307-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14307-L14333)

```diff
-       let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof rr) {
-         if (!Number.isFinite(rr)) return "0";
-         if (Math.abs(rr) < 100) {
-           const Lr = rr < 0 ? "-" : "",
-             tr = Math.abs(rr);
-           return tr >= 10 ? `${Lr}${tr.toFixed(1).replace(/\.0$/,"")}` : `${Lr}${tr.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         Lr = BigInt(Math.floor(rr))
-       } else Lr = rr;
-       const sr = Lr < 0n ? -Lr : Lr,
-         Kr = Lr < 0n ? "-" : "",
-         Cr = sr.toString();
-       if (Cr.length <= tr) return `${Kr}${Cr}`;
-       const br = 3 * Math.floor((Cr.length - 1) / 3);
-       if (br < 3) return `${Kr}${Cr}`;
- ... (11 more removed lines; see GitHub link above)
+       const [oU, yU, qU] = UU.split("|");
+       return [Number(oU), Number(yU), Number(qU)]
```

#### 473. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14335-L14349` → after: `L41355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41355) · [Before (L14335-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14335-L14349)

```diff
-     const Kr = pr.map((rr => {
-       let {
-         threshold: Lr,
-         suffix: tr
-       } = rr;
-       return {
-         threshold: Number(Lr),
-         suffix: tr
-       }
-     })).filter((rr => {
-       let {
-         threshold: Lr
-       } = rr;
-       return Number.isFinite(Lr)
-     }));
+     const MU = yU(224).f.rT;
```

#### 474. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14352-L14364` → after: `L41358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41358) · [Before (L14352-L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14352-L14364)

```diff
-       const Lr = Math.abs(rr),
-         tr = rr < 0 ? "-" : "";
-       for (const {
-           threshold: pr,
-           suffix: sr
-         }
-         of Kr)
-         if (Lr >= pr) {
-           const rr = Lr / pr;
-           if (rr >= 1e3) return `${tr}${Lr.toExponential(2).replace("e+","e")}`;
-           let Kr;
-           return Kr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${tr}${Kr}${sr}`
-         } return `${tr}${Lr}`
+       return DU()(UU, [MU, MU, MU])
```

#### 475. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14367` → after: `L41363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41363) · [Before (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14367)

```diff
-   35944: (rr, Lr, tr) => {
+   40582: (UU, oU, yU) => {
```

#### 476. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14369-L14374` → after: `L41365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41365) · [Before (L14369-L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14369-L14374)

```diff
-       d: () => Rr,
-       h: () => yr,
-       k: () => Nr,
-       m: () => Cr,
-       n: () => Sr,
-       q: () => kr
+       d: () => VU
```

#### 477. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14376-L14380` → after: `L41367-L41371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41367-L41371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41367-L41371) · [Before (L14376-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14376-L14380)

```diff
-     var pr = tr(388);
-     const sr = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Kr = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
+     var qU = yU(11120),
+       RU = yU(411);
+     const DU = {
+         Vines: {
+           upForceScalar: 1.05
```

#### 478. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14382-L14383` → after: `L41373-L41374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41373-L41374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41373-L41374) · [Before (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14382-L14383)

```diff
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
+         "Maple Ladder": {
+           upForceScalar: 1.05
```

#### 479. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14385-L14386` → after: `L41376-L41377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41376-L41377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41376-L41377) · [Before (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14385-L14386)

```diff
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
+         "Pine Ladder": {
+           upForceScalar: 1.05
```

#### 480. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14388-L14389` → after: `L41379-L41380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41379-L41380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41379-L41380) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14388-L14389)

```diff
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
+         "Plum Ladder": {
+           upForceScalar: 1.05
```

#### 481. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14391-L14392` → after: `L41382-L41383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41382-L41383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41382-L41383) · [Before (L14391-L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14391-L14392)

```diff
-         Health: {
-           translationKey: "enchantments:healthDescription"
+         "Cedar Ladder": {
+           upForceScalar: 1.25
```

#### 482. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14394-L14395` → after: `L41385-L41386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41385-L41386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41385-L41386) · [Before (L14394-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14394-L14395)

```diff
-         "Health Regen": {
-           translationKey: "enchantments:healthRegenDescription"
+         "Aspen Ladder": {
+           upForceScalar: 1.05
```

#### 483. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14397-L14398` → after: `L41388-L41389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41388-L41389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41388-L41389) · [Before (L14397-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14397-L14398)

```diff
-         "Stomp Damage": {
-           translationKey: "enchantments:stompDamageDescription"
+         "Jungle Ladder": {
+           upForceScalar: 1.25
```

#### 484. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14400-L14401` → after: `L41391-L41392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41391-L41392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41391-L41392) · [Before (L14400-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14400-L14401)

```diff
-         "Knockback Resist": {
-           translationKey: "enchantments:knockbackResistDescription"
+         "Palm Ladder": {
+           upForceScalar: 1.25
```

#### 485. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14403-L14404` → after: `L41394-L41395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41394-L41395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41394-L41395) · [Before (L14403-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14403-L14404)

```diff
-         "Arrow Speed": {
-           translationKey: "enchantments:arrowSpeedDescription"
+         "Pear Ladder": {
+           upForceScalar: 1.05
```

#### 486. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14406-L14407` → after: `L41397-L41398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41397-L41398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41397-L41398) · [Before (L14406-L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14406-L14407)

```diff
-         "Arrow Damage": {
-           translationKey: "enchantments:arrowDamageDescription"
+         "Cherry Ladder": {
+           upForceScalar: 1.05
```

#### 487. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14409-L14410` → after: `L41400-L41401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41400-L41401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41400-L41401) · [Before (L14409-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14409-L14410)

```diff
-         "Quick Charge": {
-           translationKey: "enchantments:quickChargeDescription"
+         "Spectral Ladder": {
+           upForceScalar: 1.05
```

#### 488. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14412-L14413` → after: `L41403-L41404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41403-L41404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41403-L41404) · [Before (L14412-L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14412-L14413)

```diff
-         "Break Speed": {
-           translationKey: "enchantments:breakSpeedDescription"
+         "Mango Ladder": {
+           upForceScalar: 1.05
```

#### 489. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14415-L14416` → after: `L41406-L41407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41406-L41407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41406-L41407) · [Before (L14415-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14415-L14416)

```diff
-         Momentum: {
-           translationKey: "enchantments:momentumDescription"
+         "Iron Ladder": {
+           upForceScalar: 1.4
```

#### 490. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14418-L14419` → after: `L41409-L41410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41409-L41410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41409-L41410) · [Before (L14418-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14418-L14419)

```diff
-         "Mining Yield": {
-           translationKey: "enchantments:miningYieldDescription"
+         "Maple Trapdoor": {
+           upForceScalar: .95
```

#### 491. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14421-L14422` → after: `L41412-L41413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41412-L41413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41412-L41413) · [Before (L14421-L14422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14421-L14422)

```diff
-         "Farming Yield": {
-           translationKey: "enchantments:farmingYieldDescription"
+         "Pine Trapdoor": {
+           upForceScalar: .95
```

#### 492. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14424-L14425` → after: `L41415-L41416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41415-L41416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41415-L41416) · [Before (L14424-L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14424-L14425)

```diff
-         "Mining Aura": {
-           translationKey: "enchantments:miningAuraDescription"
+         "Plum Trapdoor": {
+           upForceScalar: .95
```

#### 493. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14427-L14428` → after: `L41418-L41419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41418-L41419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41418-L41419) · [Before (L14427-L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14427-L14428)

```diff
-         "Digging Aura": {
-           translationKey: "enchantments:diggingAuraDescription"
+         "Cedar Trapdoor": {
+           upForceScalar: .95
```

#### 494. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14430-L14431` → after: `L41421-L41422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41421-L41422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41421-L41422) · [Before (L14430-L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14430-L14431)

```diff
-         "Lumber Aura": {
-           translationKey: "enchantments:lumberAuraDescription"
+         "Aspen Trapdoor": {
+           upForceScalar: .95
```

#### 495. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14433-L14434` → after: `L41424-L41425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41424-L41425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41424-L41425) · [Before (L14433-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14433-L14434)

```diff
-         "Farming Aura": {
-           translationKey: "enchantments:farmingAuraDescription"
+         "Jungle Trapdoor": {
+           upForceScalar: .95
```

#### 496. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14436-L14437` → after: `L41427-L41428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41427-L41428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41427-L41428) · [Before (L14436-L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14436-L14437)

```diff
-         "Horizontal Knockback": {
-           translationKey: "enchantments:horizontalKnockbackDescription"
+         "Palm Trapdoor": {
+           upForceScalar: .95
```

#### 497. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14439-L14440` → after: `L41430-L41431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41430-L41431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41430-L41431) · [Before (L14439-L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14439-L14440)

```diff
-         "Vertical Knockback": {
-           translationKey: "enchantments:verticalKnockbackDescription"
+         "Pear Trapdoor": {
+           upForceScalar: .95
```

#### 498. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14442-L14443` → after: `L41433-L41434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41433-L41434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41433-L41434) · [Before (L14442-L14443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14442-L14443)

```diff
-         "Firecracker Cooldown": {
-           translationKey: "enchantments:firecrackerCooldownDescription"
+         "Cherry Trapdoor": {
+           upForceScalar: .95
```

#### 499. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14445-L14446` → after: `L41436-L41437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41436-L41437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41436-L41437) · [Before (L14445-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14445-L14446)

```diff
-         "Firecracker Boost": {
-           translationKey: "enchantments:firecrackerBoostDescription"
+         "Spectral Trapdoor": {
+           upForceScalar: .95
```

#### 500. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14448-L14449` → after: `L41439-L41440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41439-L41440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41439-L41440) · [Before (L14448-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14448-L14449)

```diff
-         "Gliding Speed": {
-           translationKey: "enchantments:glidingSpeedDescription"
+         "Mango Trapdoor": {
+           upForceScalar: .95
```

#### 501. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14451-L14457` → after: `L41442-L41451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41442-L41451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41442-L41451) · [Before (L14451-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14451-L14457)

```diff
-       };
- 
-     function Cr(rr) {
-       var Lr;
-       return null !== (Lr = Kr[rr]) && void 0 !== Lr ? Lr : {
-         translationKey: ""
-       }
+       },
+       VU = (0, RU.tb)(qU.m, (UU => {
+         var oU, yU, RU, VU, kU;
+         const MU = (0, qU.g)(UU);
+         return null !== (oU = null !== (yU = null === (RU = DU[MU]) || void 0 === RU ? void 0 : RU.upForceScalar) && void 0 !== yU ? yU : null === (VU = qU.m[UU]) || void 0 === VU || null === (kU = VU.climbableInside) || void 0 === kU ? void 0 : kU.upForceScalar) && void 0 !== oU … [truncated]
+       }), Float64Array)
+   },
+   40691: (UU, oU, yU) => {
+     function qU(UU, oU, yU, qU) {
+       return UU || oU && (yU > 0 || qU)
```

#### 502. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14460-L14509` → after: `L41461-L41462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41461-L41462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41461-L41462) · [Before (L14460-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14460-L14509)

```diff
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
-         max: 10
- ... (34 more removed lines; see GitHub link above)
+       FX: 0,
+       released: !1
```

#### 503. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14512-L14513` → after: `L41465-L41472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41465-L41472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41465-L41472) · [Before (L14512-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14512-L14513)

```diff
-     function kr(rr) {
-       return sr.includes(rr)
+     function DU(UU, oU, yU, qU, DU, VU, kU) {
+       if (!oU || !yU || !qU) return RU;
+       if (UU.released) return UU;
+       const MU = DU ? UU.FX + VU : 0;
+       return {
+         FX: MU,
+         released: MU >= kU
+       }
```

#### 504. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14516-L14518` → after: `L41475-L41476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41475-L41476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41475-L41476) · [Before (L14516-L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14516-L14518)

```diff
-     function Sr(rr) {
-       var Lr;
-       return !0 === (null === rr || void 0 === rr || null === (Lr = rr.customAttributes) || void 0 === Lr ? void 0 : Lr.cannotEnchant)
+     function VU(UU, oU, yU) {
+       return !UU.released && (yU || !oU)
```

#### 505. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14522-L14525` → after: `L41492-L41551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41492-L41551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41492-L41551) · [Before (L14522-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14522-L14525)

```diff
-       const {
-         max: tr
-       } = br[rr].at(-1);
-       return Lr <= tr
+       return UU && oU === qU.n.DEFAULT
+     }
+     const DU = 150,
+       VU = 1.6,
+       kU = 65,
+       MU = 500,
+       ZU = .6,
+       nU = .5;
+     class TU {
+       constructor() {
+         this.tU = 0, this.gU = 0, this.yVelocity = 0
+       }
+       reset() {
+         this.tU = 0, this.gU = 0, this.yVelocity = 0
+       }
+     }
+ ... (44 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14529-L14554` → after: `L41555-L41606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41555-L41606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41555-L41606) · [Before (L14529-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14529-L14554)

```diff
-       const Lr = Math.sin(rr / 80),
-         tr = rr => {
-           if (rr <= 0) return 0;
-           if (rr > 1) return 1;
-           let Lr = 0;
-           const tr = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let pr = 0; pr < tr.length; pr++) {
-             Lr += (pr % 2 === 0 ? 1 : -1) * tr[pr] * Math.pow(rr, 2 + pr) / (2 + pr)
-           }
-           return 72 * Lr
-         },
-         pr = .3 - .78 * Lr,
-         sr = .5 - .78 * Lr,
-         Kr = .6 - .7 * Lr,
-         Cr = .8 - .6 * Lr;
-       let br = tr(pr),
- ... (10 more removed lines; see GitHub link above)
+       return typeof hU !== KU[17] && hU ? (new hU).decode(new PU(UU)) : typeof pU !== KU[17] && pU ? pU.from(UU).toString("utf-8") : wU(UU)
+     }
+ 
+     function lU() {}
+     JU(ZU = {}, nU = ["vb`OgPqFv1d>N", "K38OW7e$d6.!it)tZ%k]&/i?`(<o?qW|`QA", "vijC2cN", 'oHRpf{{7u7q9qYCWMp23MI/1(;H(clFsao*>Lr*C"<d=[_`;4w?$"', 'J_!]"@Blh4CC^Hu8D8A', '{dE3X`@5RQJ;ltgtN7]<=xp$f%u%OgLO"7S>9H)dU9QyP|d', "9R{p|C.g%d)0XqCx(8(n", "nGJ@![|MG%}MqYZsx.q}TwfCU9ktHU[eT<j … [truncated]
+       JU(UU[KU[12]] = KU[2], UU[KU[15]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], UU[KU[0]] = KU[19], UU[KU[13]] = []);
+       try {
+         JU(UU[KU[0]] = Object, UU[KU[13]][KU[27]]("".__proto__.constructor.name))
+ ... (36 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14556` → after: `L41608-L41626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41608-L41626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41608-L41626) · [Before (L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14556)

```diff
-     }
+       if (UU[KU[12]] = KU[52], FU(KU[33]) + "C" in lU && function(...UU) {
+           function oU() {}
+           UU[KU[12]] = KU[2], JU(UU[KU[18]] = function(...UU) {
+             for (JU(UU[KU[12]] = KU[20], UU[KU[18]] = KU[2], UU[KU[41]] = KU[2], UU[KU[13]] = new oU(KU[2]), UU[-KU[22]] = UU[KU[13]], UU[KU[24]] = UU[KU[2]], UU[KU[6]] = UU[KU[0]]); UU[KU[24]] !== KU[40] || UU[KU[6]] !== KU[40];) JU(UU[KU[41]] = (UU[KU[24]] ? UU[KU[24]].val : KU … [truncated]
+             return UU[KU[18]] && (UU[-KU[22]].next = new oU(UU[KU[18]])), UU[KU[13]].next
+           }, console.log(UU[KU[18]]))
+         }(), !UU[KU[0]][oU(KU[48]) + oU(93) + oU(KU[30])]) {
+         function pU(...UU) {
+           for (JU(UU[KU[12]] = KU[0], UU[KU[44]] = 'L9>,%z.4ly[mdYH_]ifA$sSxB<N#a(J?h&7Cpr{wPIVv"WMuEDTncK6|)2FZq+@GtgR3oX~UQ1`0e:!^/;k}j8=5*Ob', UU[KU[20]] = "" + (UU[KU[2]] || ""), UU[-KU[43]] = UU[KU[20]].length, UU[KU[39]] = [], UU[KU[46]] = KU[2], UU[KU[47]] = KU[2], UU[KU[6 … [truncated]
+             if (UU[KU[45]] = UU[KU[44]].indexOf(UU[KU[20]][UU[KU[3]]]), UU[KU[45]] !== -KU[0])
+               if (UU[KU[6]] < KU[2]) UU[KU[6]] = UU[KU[45]];
+               else {
+                 JU(UU[KU[6]] += UU[KU[45]] * KU[33], UU[KU[46]] |= UU[KU[6]] << UU[KU[47]], UU[KU[47]] += (UU[KU[6]] & KU[35]) > KU[36] ? KU[37] : KU[38]);
+                 do {
+                   JU(UU[KU[39]].push(UU[KU[46]] & KU[11]), UU[KU[46]] >>= KU[10], UU[KU[47]] -= KU[10])
+                 } while (UU[KU[47]] > KU[6]);
+ ... (3 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14558-L14565` → after: `L41628-L41663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41628-L41663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41628-L41663) · [Before (L14558-L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14558-L14565)

```diff
-     function yr(rr, Lr) {
-       const {
-         min: tr,
-         max: sr
-       } = br[rr][Lr], Kr = pr.d.sampleUniformIntDistribution(tr, sr, "includeMax");
-       return {
-         ...Nr(Kr),
-         level: Kr
+         function mU(...UU) {
+           return UU[KU[12]] = KU[0], typeof ZU[UU[KU[2]]] === KU[17] ? ZU[UU[KU[2]]] = pU(nU[UU[KU[2]]]) : ZU[UU[KU[2]]]
+         }
+         UU[KU[0]][mU(95) + mU(96) + mU(97)] = UU[KU[6]]
+       }
+       if (JU(UU[KU[0]][oU(98) + oU(99) + oU(100) + oU(101)] = KU[68], UU[KU[0]][oU(KU[48]) + oU(102) + oU(103)] = UU[KU[0]][oU(KU[56]) + oU(KU[57]) + oU(KU[58])], UU[KU[54]] = UU[KU[39]]), UU[KU[39]] === KU[2] && UU[KU[46]] !== KU[2]) {
+         function CU(...UU) {
+           UU[KU[12]] = KU[2]
+         }
+         oU(107) + "1" in lU && CU(), UU[KU[54]] = KU[0]
+       }
+       const yU = UU[KU[54]] < KU[2] ? -UU[KU[46]] : UU[KU[46]],
+         qU = UU[KU[39]] !== KU[2] ? Math[KU[55]] / KU[39] : Math[KU[55]] / KU[20],
+         RU = UU[KU[6]] + yU * qU,
+         VU = DU[KU[9]][oU(KU[44])](UU[KU[0]][oU(KU[56]) + oU(KU[57]) + oU(KU[58])], RU),
+         kU = UU[KU[10]] / KU[75],
+ ... (20 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14569` → after: `L41698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41698) · [Before (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14569)

```diff
-   35930: (rr, Lr, tr) => {
+   41334: (UU, oU, yU) => {
```

#### 510. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14573-L14575` → after: `L41701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41701) · [Before (L14573-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14573-L14575)

```diff
-       f: () => br,
-       j: () => Kr,
-       m: () => Cr
+       g: () => nU
```

#### 511. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14577-L14581` → after: `L41703-L41756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41703-L41756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41703-L41756) · [Before (L14577-L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14577-L14581)

```diff
-     const pr = 4194304,
-       sr = 16777216,
-       Kr = 25,
-       Cr = 4096,
-       br = 8192
+     const qU = .001,
+       RU = .001,
+       DU = [0, 0, 0, 1, 1, 1];
+ 
+     function VU(UU, oU, yU) {
+       const qU = Math.floor(oU.base[0] + RU),
+         VU = Math.floor(oU.max[0] - RU),
+         kU = Math.floor(oU.base[2] + RU),
+         MU = Math.floor(oU.max[2] - RU);
+       let ZU = -1 / 0;
+       for (let nU = qU; nU <= VU; nU++)
+         for (let qU = kU; qU <= MU; qU++) {
+           const VU = UU(nU, yU, qU);
+           if (!VU) continue;
+           const kU = Array.isArray(VU) ? VU : DU;
+           for (let UU = 0; UU < kU.length; UU += 6) oU.base[0] < nU + kU[UU + 3] - RU && oU.max[0] > nU + kU[UU] + RU && oU.base[1] < yU + kU[UU + 4] - RU && oU.max[1] > yU + kU[UU + 1] + RU && oU.base[2] < qU + kU[UU + 5] - RU && oU.max[2] > qU + kU[UU + 2] + RU && yU + kU[UU +  … [truncated]
+ ... (38 more added lines; see GitHub link above)
```

#### 512. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14583` → after: `L41758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41758) · [Before (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14583)

```diff
-   35921: (rr, Lr, tr) => {
+   41297: (UU, oU, yU) => {
```

#### 513. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14586-L14592` → after: `L41761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41761) · [Before (L14586-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14586-L14592)

```diff
-       d: () => kr,
-       f: () => sr,
-       h: () => br,
-       l: () => Cr,
-       o: () => Rr,
-       q: () => Sr,
-       s: () => Nr
+       g: () => qU
```

#### 514. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14594-L14604` → after: `L41763-L41803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41763-L41803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41763-L41803) · [Before (L14594-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14594-L14604)

```diff
-     var pr = tr(35930);
-     const sr = "/v1/part",
-       Kr = "/v1/finish",
-       Cr = "/v1/release",
-       br = "/v1/relay",
-       kr = pr.b,
-       Sr = 6e4,
-       Rr = 15e3;
- 
-     function Nr(rr) {
-       return Math.ceil(rr / 16384 * 1e3)
+     var qU = .001,
+       RU = qU + 1e-4
+   },
+   40525: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       e: () => DU
+     });
+     class qU {
+       constructor(UU) {
+         this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(UU).map((UU => {
+           let [oU, yU] = UU;
+           const qU = yU.name;
+           return void 0 !== RU[qU] ? [oU, qU] : [oU, qU.split(" ").at(-1)]
+         })))
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14607-L14610` → after: `L41839-L41841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41839-L41841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41839-L41841) · [Before (L14607-L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14607-L14610)

```diff
-   35899: () => {},
-   36035: () => {},
-   14283: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC … [truncated]
+   36387: () => {},
+   41009: UU => {
+     UU.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
```

#### 516. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14612-L14613` → after: `L41843-L41844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41843-L41844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41843-L41844) · [Before (L14612-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14612-L14613)

```diff
-   15421: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
+   40914: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
```

#### 517. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14615-L14616` → after: `L41846-L41847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41846-L41847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41846-L41847) · [Before (L14615-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14615-L14616)

```diff
-   16879: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5E … [truncated]
+   40903: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
```

#### 518. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L14618-L14619` → after: `L41849-L41910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R41849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L41849-L41910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/96.js#L41849-L41910) · [Before (L14618-L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/96.js#L14618-L14619)

```diff
-   17404: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
+   40921: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   40897: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   40907: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   40888: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       h: () => DU,
+       i: () => RU,
+       l: () => kU,
+       o: () => VU
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/97.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/97.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8)

#### 1. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L4)

```diff
-   5976: (rr, Lr, tr) => {
+   6163: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L6-L7)

```diff
-       c: () => br,
-       f: () => kr,
+       e: () => Bo,
```

#### 3. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L10-L11` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L10-L18) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L10-L11)

```diff
-       o: () => qr,
-       r: () => Br
+       m: () => Wo,
+       q: () => Uy,
+       t: () => to,
+       x: () => uo,
+       A: () => Qo,
+       D: () => hy,
+       F: () => Ty,
+       G: () => Xo,
+       H: () => vo
```

#### 4. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L13-L15` → after: `L20-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L20-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L20-L56) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L13-L15)

```diff
-     var pr = tr(1516),
-       sr = tr(5979);
-     const Kr = "skyblock_hub";
+     var qU = yU(2814);
+     const RU = Function.prototype.toString,
+       DU = RegExp.prototype.exec,
+       VU = Reflect.apply,
+       kU = Function.prototype.call,
+       MU = Function.prototype.apply,
+       ZU = Function.prototype.bind,
+       nU = Object.defineProperty,
+       TU = Uint8Array;
+     let hU, PU;
+     try {
+       hU = globalThis.crypto, PU = void 0 === hU || null === hU ? void 0 : hU.getRandomValues
+     } catch {}
+     const pU = "bloxdBindApply";
+     let mU;
+     try {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L17-L20` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L58-L59) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L17-L20)

```diff
-     function Cr() {
-       var rr;
-       const Lr = (0, pr.b)();
-       return Lr.gameNameWithVariation !== Kr || null === Lr.websocketUrl ? null : `${Lr.websocketUrl} ${null!==(rr=Lr.lobbyName)&&void 0!==rr?rr:""}`
+     function JU(UU, oU) {
+       return UU === `function ${oU}() { [native code] }` || UU === `function ${oU}() {\n    [native code]\n}`
```

#### 6. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L22-L33` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L61-L64) · [Before (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L22-L33)

```diff
-     const br = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
-       ]),
-       kr = "other",
-       Sr = new Map;
-     let Rr = null,
-       Nr = new Map;
+     const GU = 0,
+       YU = 1,
+       QU = 2;
+     let AU = GU;
```

#### 7. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L35-L36` → after: `L66-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L66-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L66-L99) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L35-L36)

```diff
-     function yr() {
-       Sr.clear(), Rr = null
+     function HU(UU, oU, yU) {
+       if (AU === QU && rU === FU && ! function() {
+           const UU = sU;
+           return OU >= wU && (aU(PU, hU, [UU]), OU = 0), UU[OU++] < 256 / CU
+         }()) return function(UU, oU, yU) {
+         return aU(UU, oU, yU ?? 0)
+       }(...arguments);
+       if (AU === GU || rU === eU) return VU(UU, oU, yU);
+       let qU;
+       AU = GU;
+       try {
+         rU === KU && (rU = lU, rU = function() {
+           const UU = VU(RU, VU, []);
+           if (JU(UU, "apply")) return eU;
+           if (null === VU(DU, /\(\.\.\.arguments\)/, [UU]) && null === VU(DU, /^function\s*\(\.\.\.[\w$]+\)/, [UU])) return eU;
+           if ("function" !== typeof mU || "function" !== typeof kU || "function" !== typeof MU || "function" !== typeof ZU || "function" !== typeof nU || "function" !== typeof PU || "function" !== typeof TU || !JU(VU(RU, kU, []), "call") || !JU(VU(RU, MU, []), "apply") || !JU(VU( … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L39-L70` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L103-L104) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L39-L70)

```diff
-     function qr(rr, Lr, tr, pr) {
-       var Kr, yr;
-       const qr = Cr();
-       if (null === qr) return;
-       qr !== Rr && (Sr.clear(), Rr = qr);
-       const Br = (0, sr.j)(rr, {}),
-         ar = "string" === typeof Br.opts ? Br.opts : null,
-         er = "string" === typeof Br.top ? Br.top : null,
-         Zr = JSON.stringify(null !== (Kr = Br.around) && void 0 !== Kr ? Kr : null),
-         vr = function(rr) {
-           var Lr;
-           const tr = null === (Lr = (0, sr.j)(rr, null)) || void 0 === Lr ? void 0 : Lr.leaderboard;
-           return "string" === typeof tr ? tr : ""
-         }(ar),
-         wr = null !== (yr = br.get(vr)) && void 0 !== yr ? yr : kr;
-       let xr = Nr.get(wr);
- ... (16 more removed lines; see GitHub link above)
+     function xU() {
+       return (bU === VU ? 0 : 3) + AU
```

#### 9. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L74-L75` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L108-L109) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L74-L75)

```diff
-       const rr = Nr;
-       return Nr = new Map, rr
+       const UU = xU();
+       return bU = VU, UU
```

#### 10. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L87-L105` → after: `L112-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L112-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L112-L138) · [Before (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L87-L105)

```diff
-     function Cr() {
-       return Kr ??= tr.e(258).then((() => tr(38116))).then((rr => {
-         let {
-           ITEM_SPRITES: Lr,
-           ITEM_SPRITES_WITHOUT_FILE: tr,
-           ITEM_FILES_WITHOUT_SPRITE: Kr
-         } = rr;
-         sr = function(rr, Lr, tr) {
-           const sr = new Set,
-             Kr = (0, pr.u)(Lr);
-           let Cr = 0;
-           for (const [pr, br] of rr.entries()) pr === Kr[Cr] ? Cr++ : sr.add(br);
-           if ("" !== tr)
-             for (const br of tr.split(pr.q)) sr.add(br);
-           return sr
-         }(Lr.split(pr.q), tr, Kr)
- ... (3 more removed lines; see GitHub link above)
+     function zU(UU) {
+       bU = UU >= 3 ? HU : VU, AU = UU % 3
+     }
+     const vU = Function.prototype.toString,
+       tU = Object.getOwnPropertyDescriptor,
+       gU = Object.prototype.hasOwnProperty,
+       LU = RegExp.prototype.exec,
+       IU = TextEncoder.prototype.encodeInto,
+       BU = String.prototype.startsWith,
+       jU = Number.prototype.toString,
+       SU = WeakMap.prototype.get,
+       dU = WeakMap.prototype.set,
+       uU = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
+       XU = new TextEncoder,
+       EU = new Uint8Array(1024),
+       WU = 9999999,
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L109-L110` → after: `L142-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L142-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L142-L164) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L109-L110)

```diff
-       var Lr, tr;
-       return null !== (Lr = null === (tr = sr) || void 0 === tr ? void 0 : tr.has(rr)) && void 0 !== Lr && Lr
+       const oU = bU(LU, cU, [UU]);
+       return null === oU ? UU : oU[1]
+     }
+     var oo = yU(2829);
+     const yo = Function.prototype.toString,
+       qo = Object.getOwnPropertyDescriptor,
+       Ro = RegExp.prototype.exec,
+       Do = Object.prototype.hasOwnProperty,
+       Vo = Set.prototype.has,
+       ko = WeakMap.prototype.get,
+       Mo = WeakMap.prototype.set,
+       Zo = Reflect.get,
+       no = Object.getPrototypeOf,
+       To = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
+ 
+     function ho(UU, oU, yU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L133-L135` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L183-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L183-L187) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L133-L135)

```diff
-     function Sr(rr) {
-       sr = rr, Kr++, (0, pr.e)();
-       for (const Lr of Cr) Lr()
+     function Fo(UU, oU) {
+       for (let yU = UU; void 0 !== yU && null !== yU; yU = no(yU)) {
+         const UU = qo(yU, oU);
+         if (UU) return UU
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L139` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L245-L250) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L139)

```diff
-       Cr.add(rr)
+       let oU;
+       try {
+         const yU = Zo(globalThis, UU);
+         oU = "function" === typeof yU ? yU.prototype : void 0
+       } catch {}
+       return () => oU
```

#### 14. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L151-L154` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L253-L254) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L151-L154)

```diff
-     function Cr() {
-       return sr ??= tr.e(78).then((() => tr(43802))).catch((rr => {
-         throw sr = null, rr
-       })), sr
+     function ro(UU, oU, yU) {
+       return yU.map((yU => ho(UU, oU, yU)))
```

#### 15. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L157-L163` → after: `L266-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L266-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L266-L272) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L157-L163)

```diff
-     function br() {
-       return Kr ??= Promise.all([Cr(), (0, pr.g)()]).then((rr => {
-         let [Lr] = rr;
-         return Lr
-       }), (rr => {
-         throw Kr = null, rr
-       })), Kr
+     function Qo(UU, oU) {
+       const yU = NU();
+       try {
+         bU(Mo, Yo, [UU, oU])
+       } finally {
+         zU(yU)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L193` → after: `L276-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L276-L282) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L193)

```diff
-       return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
+       try {
+         const oU = Zy(UU),
+           yU = bU(ko, Yo, [oU]);
+         return yy(yU, UU) ? Ho(UU, !0) : `${Ho(UU,!1)}${fU(yU??oU)}`
+       } catch {
+         return `${Ho(UU,!1)}${fU(void 0)}`
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L198` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L286-L290) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L198)

```diff
-       return "string" === typeof rr ? (0, kr.r)(rr, Lr) : Lr
+       let {
+         code: yU,
+         key: qU
+       } = UU;
+       return `wh:${yU}${oU?"-dbg":""}:${qU}`
```

#### 18. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L202-L208` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L294) · [Before (L202-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L202-L208)

```diff
-       return Zr(rr.width, Rr)
-     }
- 
-     function wr(rr, Lr) {
-       var tr;
-       const pr = null !== (tr = rr.applyTo) && void 0 !== tr ? tr : "both";
-       return "both" === pr || pr === Lr
+       return Object.values(Jo).flatMap((oU => oU.map((oU => Ho(oU, UU)))))
```

#### 19. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L212-L213` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L301) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L212-L213)

```diff
-       const Lr = vr(rr);
-       return "glow" === rr.style ? Lr * Nr : Math.ceil(Lr / 2) + 1
+       Go = Jo[UU]
```

#### 20. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L216-L357` → after: `L304-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L304-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L304-L309) · [Before (L216-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L216-L357)

```diff
-     function jr(rr, Lr, tr) {
-       var pr, Rr;
-       const jr = null !== (pr = ar(rr.info)) && void 0 !== pr ? pr : {},
-         gr = "string" === typeof rr.name ? rr.name : "",
-         cr = jr.subtitle;
-       if (Array.isArray(jr.content) && 0 === jr.content.length && !(Array.isArray(cr) && cr.length > 0)) return null;
-       const lr = "number" === typeof rr.hideNameSeed ? rr.hideNameSeed : null,
-         fr = "" === gr || !0 === rr.mesh ? gr : (0, sr.c)(gr, !tr.canSeeRealPlayerNames, lr);
-       if (!fr && !jr.content) return null;
-       const ur = "string" === typeof rr.colour ? rr.colour : "default",
-         Hr = Object.hasOwn(Kr.z, ur) ? Kr.z[ur] : void 0,
-         Er = jr.content ? (0, kr.h)(jr.content, kr.d.DEFAULT_FONT_SIZE, tr, Hr) : [{
-           kind: "text",
-           text: fr,
-           size: kr.d.DEFAULT_FONT_SIZE,
-           colour: Hr
- ... (126 more removed lines; see GitHub link above)
+     function to(UU) {
+       const oU = NU();
+       try {
+         return go(UU) || go(Uo(UU))
+       } finally {
+         zU(oU)
```

#### 21. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L389` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L314) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L389)

```diff
-       return `bolder ${rr}px 'Jetbrains Mono'`
+       return bU(Vo, No, [UU])
```

#### 22. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L393-L398` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L318) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L393-L398)

```diff
-       return "object" === typeof rr && null !== rr
-     }
- 
-     function yr(rr, Lr) {
-       const tr = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
-       return Number.isFinite(tr) && tr > 0 ? tr : Lr
+       return new Set(eo.filter((oU => oU.tier === UU)).map((UU => `wh:${UU.code}`)))
```

#### 23. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L402` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L326-L331) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L402)

```diff
-       return Nr(rr) ? rr : void 0
+       const oU = NU();
+       try {
+         return Eo(Uo(UU))
+       } finally {
+         zU(oU)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L406-L470` → after: `L335-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L335-L339) · [Before (L406-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L406-L470)

```diff
-       const Lr = "number" === typeof rr ? pr.A[rr] : rr;
-       return "string" === typeof Lr && Object.hasOwn(pr.n, Lr) ? pr.n[Lr] : void 0
-     }
- 
-     function ar(rr, Lr) {
-       return "string" === typeof rr ? rr : Nr(rr) ? "string" === typeof rr.translationKey ? Lr.translate(rr.translationKey, rr.params).map((rr => "string" === typeof rr ? rr : rr.icon)).join("") : "string" === typeof rr.entityName ? Lr.shownPlayerName(rr.entityName) : "" : void 0 … [truncated]
-     }
- 
-     function er(rr, Lr, tr, pr) {
-       if (!Array.isArray(rr)) return [];
-       const Kr = [];
-       for (const Sr of rr) {
-         var Cr, kr;
-         if (Nr(Sr) && "chatTag" in Sr) {
-           Kr.push({
-             kind: "rank",
- ... (49 more removed lines; see GitHub link above)
+       const oU = NU();
+       try {
+         return Uo(UU)
+       } finally {
+         zU(oU)
```

#### 25. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L476-L482` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L344) · [Before (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L476-L482)

```diff
-       return void 0 !== rr && "rank" !== rr.kind
-     }
- 
-     function vr(rr, Lr) {
-       const tr = Zr(rr),
-         pr = Zr(Lr);
-       return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * br.HORIZONTAL_PADDING : 0
+       return bU(Vo, So, [UU])
```

#### 26. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L486` → after: `L348-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L348-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L348-L353) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L486)

```diff
-       return "rank" === rr.kind ? br.DEFAULT_FONT_SIZE : rr.size
+       const oU = NU();
+       try {
+         return co(UU)
+       } finally {
+         zU(oU)
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L489-L493` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L356-L357) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L489-L493)

```diff
-     function xr(rr, Lr, tr) {
-       return "icon" === rr.kind ? rr.size : "rank" === rr.kind ? rr.rank.icon === pr.t ? Sr * Kr.d : function(rr, Lr) {
-         const tr = Lr.rankIcon(rr.rank.icon);
-         return tr ? kr * (tr.width / tr.height) : kr
-       }(rr, tr) + br.HORIZONTAL_PADDING : (tr.glyphsShown(rr.text), Lr.font = Rr(rr.size), Lr.measureText(rr.text).width)
+     function co(UU) {
+       return bU(Vo, jo, [UU])
```

#### 28. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L496-L517` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L360-L361) · [Before (L496-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L496-L517)

```diff
-     function jr(rr, Lr, tr) {
-       if (0 === rr.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let pr = 0;
-       for (const Cr of rr) pr = Math.max(pr, wr(Cr));
-       const sr = [];
-       let Kr = vr(void 0, rr[0]);
-       for (let Cr = 0; Cr < rr.length; Cr++) {
-         const pr = Kr;
-         Kr += xr(rr[Cr], Lr, tr), Kr += vr(rr[Cr], rr[Cr + 1]), sr.push({
-           x: pr,
-           width: Kr - pr
-         })
- ... (6 more removed lines; see GitHub link above)
+     function io(UU) {
+       return "wb" === UU || bU(Vo, Io, [UU])
```

#### 29. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L520-L524` → after: `L364-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L364-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L364-L369) · [Before (L520-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L520-L524)

```diff
-     function gr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       Lr += vr(void 0, rr[0]);
-       for (let br = 0; br < rr.length; br++) {
-         const kr = cr(rr[br], Lr, tr, pr, sr, Kr, Cr);
-         Lr += 0 === kr ? 0 : kr + vr(rr[br], rr[br + 1])
+     function fo(UU) {
+       const oU = NU();
+       try {
+         return io(UU) || co(UU)
+       } finally {
+         zU(oU)
```

#### 30. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L528-L560` → after: `L373-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L373-L378) · [Before (L528-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L528-L560)

```diff
-     function cr(rr, Lr, tr, sr, Nr, yr, qr, Br) {
-       var ar;
-       if ("icon" === rr.kind) {
-         const pr = (0, Cr.f)(rr.icon);
-         var er;
-         if (pr) return function(rr, Lr, tr, pr, sr, Kr) {
-           const Cr = pr / Math.max(rr.width, rr.height);
-           fr(Kr, new Path2D(rr.path), Lr + (pr - rr.width * Cr) / 2, tr + (pr - rr.height * Cr) / 2, Cr, sr, "black")
-         }(pr, Lr, tr + br.VERTICAL_PADDING / 2, rr.size, null !== (er = rr.colour) && void 0 !== er ? er : "white", Nr), rr.size;
-         const sr = yr.iconImage(rr.icon);
-         return sr && qr.push({
-           image: sr,
-           x: Lr,
-           y: tr + br.VERTICAL_PADDING / 2,
-           size: rr.size
-         }), rr.size
- ... (17 more removed lines; see GitHub link above)
+     function Uy(UU) {
+       const oU = NU();
+       try {
+         return "wb" === UU || Bo && io(UU)
+       } finally {
+         zU(oU)
```

#### 31. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L576-L589` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L383-L387) · [Before (L576-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L576-L589)

```diff
-       for (const {
-           image: tr,
-           x: pr,
-           y: sr,
-           size: Kr
-         }
-         of rr) Lr.imageSmoothingEnabled = !1, Lr.drawImage(tr, pr, sr, Kr, Kr)
-     }
- 
-     function fr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       const kr = br.TEXT_SHADOW_WIDTH;
-       for (const br of [-1, 1])
-         for (const Kr of [-1, 1]) ur(rr, Lr, tr + kr * br, pr + kr * Kr, sr, Cr);
-       ur(rr, Lr, tr, pr, sr, Kr)
+       let {
+         isGetter: yU
+       } = oU;
+       const qU = qo(UU, yU ? "get" : "value");
+       return void 0 === qU ? void 0 : qU.value
```

#### 32. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L592-L653` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L390-L395) · [Before (L592-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L592-L653)

```diff
-     function ur(rr, Lr, tr, pr, sr, Kr) {
-       rr.save(), rr.translate(tr, pr), rr.scale(sr, sr), rr.fillStyle = Kr, rr.fill(Lr), rr.restore()
-     }
-   },
-   38232: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Qr,
-       i: () => tL,
-       j: () => Xr,
-       n: () => hr,
-       q: () => mr,
-       t: () => Gr,
-       v: () => KL,
-       y: () => Mr,
-       z: () => dr
-     });
- ... (46 more removed lines; see GitHub link above)
+     function yy(UU, oU) {
+       let {
+         isConstructor: yU,
+         native: qU
+       } = oU;
+       return "function" === typeof UU && (!(!yU && bU(Do, UU, ["prototype"])) && null !== bU(Ro, qU, [bU(yo, UU, [])]))
```

#### 33. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L661-L664` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L398-L401) · [Before (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L661-L664)

```diff
-     function Tr(rr) {
-       return Lr => {
-         console.warn(`[bloxd-wasm-client] the text font's ${rr} file did not load`, Lr)
-       }
+     function qy(UU, oU) {
+       return yy(UU, ho("", (() => {}), oU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 34. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L676-L677` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L404) · [Before (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L676-L677)

```diff
-       Or = 0,
-       Ar = "none";
+       Dy = !1;
```

#### 35. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L680` → after: `L407-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L407-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L407-L411) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L680)

```diff
-       return Or
+       try {
+         return globalThis.WebAssembly === To
+       } catch {
+         return !1
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L685-L686` → after: `L415-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L415-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L415-L436) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L685-L686)

```diff
-       return Ir.add(rr), () => {
-         Ir.delete(rr)
+       try {
+         return function(UU) {
+           const {
+             holder: oU,
+             key: yU,
+             onNamespace: qU,
+             inSecureContext: RU
+           } = UU, DU = oU(), VU = Fo(DU, yU);
+           if (!VU) return !(RU && !0 === globalThis.isSecureContext);
+           const kU = oy(VU, UU);
+           if (!yy(kU, UU)) return !1;
+           if (qU) {
+             const oU = globalThis.WebAssembly;
+             if (oU !== DU && null !== oU && ("object" === typeof oU || "function" === typeof oU)) {
+               const qU = Zo(oU, yU);
+               return qU === kU || void 0 === qU || yy(qU, UU)
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L737` → after: `L441-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L441-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L441-L447) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L737)

```diff
-       Object.assign(Pr, rr), Pr.loadsFontRest && hr.loadRest(), Mr(!1)
+       const oU = `wh:${UU.code}`;
+       if ("punished" === UU.tier) return oU;
+       try {
+         return `${oU}${fU(Zy(UU))}`
+       } catch {
+         return `${oU}${fU(void 0)}`
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L741` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L451-L453) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L741)

```diff
-       rr !== or && (or = rr, Mr())
+       const oU = Fo(UU.holder(), UU.key),
+         yU = void 0 === oU ? void 0 : oy(oU, UU);
+       return UU.onNamespace && !Vy() && yy(yU, UU) ? Zo(globalThis.WebAssembly, UU.key) : yU
```

#### 39. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L745-L746` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L457-L461) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L745-L746)

```diff
-       if ("none" === Ar || null === rr) return;
-       rr(Jr, "all" === Ar ? 0 : Wr, new Uint8Array(0)) && (Ar = "none")
+       if (io(UU)) return 5;
+       const oU = Uo(UU);
+       return Eo(oU) ? 4 : co(UU) ? 3 : go(oU) ? function(UU) {
+         return bU(Vo, xo, [UU])
+       }(oU) ? -1 : oU === zo ? 0 : 1 : 2
```

#### 40. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L793-L890` → after: `L465-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L465-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L465-L479) · [Before (L793-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L793-L890)

```diff
-       (0, Br.e)().catch((() => {}))
-     }
- 
-     function pL(rr) {
-       return rL.has(rr) ? Ur(`icon:${rr}`, (async () => {
-         var Lr, tr;
-         return null !== (Lr = null === (tr = (0, qr.h)()) || void 0 === tr ? void 0 : tr.textureUrl(rr)) && void 0 !== Lr ? Lr : (await (0, Br.b)()).ingameIconUrl(rr)
-       })) : null
-     }
-     let sL = "unasked";
-     const KL = {
-       get canSeeRealPlayerNames() {
-         return Rr.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Rr.featureFlags.canSeePlayerWrittenText
- ... (82 more removed lines; see GitHub link above)
+       const UU = function() {
+         const UU = xU();
+         return rU === KU || rU === FU ? (bU = HU, AU = YU) : bU = VU, UU
+       }();
+       try {
+         if (null === Ry || !io(Ry)) {
+           const UU = function() {
+             if (void 0 === To) return null;
+             let UU = Vy() ? null : "wh:wa";
+             const oU = oU => {
+               null !== oU && (null === UU || ny(oU) > ny(UU)) && (UU = oU)
+             };
+             for (let yU = 0; yU < eo.length; yU++) {
+               const UU = eo[yU];
+               void 0 === UU || ky(UU) || oU(My(UU))
```

#### 41. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L892-L954` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L481-L488) · [Before (L892-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L892-L954)

```diff
-             if (0 === Kr.text.length) continue;
-             const rr = pr[pr.length - 1].items.reduce(((rr, Lr) => rr + ("text" === Lr.content.kind ? (0, br.c)(Lr.content.text) : Lr.chars)), 0);
-             (0, br.f)(Kr.text, rr).forEach(((rr, Lr) => {
-               Lr > 0 && pr.push({
-                 width: 0,
-                 height: 0,
-                 y: 0,
-                 items: []
-               }), rr.length > 0 && pr[pr.length - 1].items.push({
-                 content: {
-                   ...Kr,
-                   text: rr
-                 },
-                 chars: rr.length,
-                 size: {
-                   x: 0,
- ... (47 more removed lines; see GitHub link above)
+             oU((0, oo.r)());
+             for (let yU = 0; yU < Go.length; yU++) {
+               const UU = Go[yU];
+               void 0 === UU || ky(UU) || oU(Ao(UU))
+             }
+             return UU
+           }();
+           (null === Ry || null !== UU && ny(UU) > ny(Ry)) && (Ry = UU)
```

#### 42. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L1040-L1049` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L496) · [Before (L1040-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L1040-L1049)

```diff
-       Hr.clear(), Er.clear()
-     }
- 
-     function Pr(rr, Lr) {
-       const tr = rr.get(Lr);
-       return void 0 !== tr && (rr.delete(Lr), rr.set(Lr, tr)), tr
-     }
- 
-     function or(rr, Lr, tr) {
-       rr.set(Lr, tr), rr.size > xr && rr.delete(rr.keys().next().value)
+       Dy = !0
```

#### 43. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L1052-L1188` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/97.js#L499-L504) · [Before (L1052-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/97.js#L1052-L1188)

```diff
-     function Or(rr, Lr, tr) {
-       if (rr === vr.Nametag) {
-         let rr = Pr(Hr, Lr);
-         return void 0 === rr && (rr = (0, Rr.e)(JSON.parse(Lr), tr, fr), or(Hr, Lr, rr)), rr
-       }
-       if (rr === vr.MultilineText) {
-         var sr;
-         const rr = JSON.parse(Lr),
-           pr = JSON.stringify(null !== (sr = rr.box) && void 0 !== sr ? sr : null),
-           Kr = "number" === typeof rr.shown ? rr.shown : null;
-         let Cr = Pr(Er, pr);
-         void 0 === Cr && (Cr = Sr(rr.box, tr, fr), or(Er, pr, Cr));
-         const br = null === Kr ? null : Math.min(Math.max(0, Math.floor(Kr)), Cr.chars),
-           kr = Cr;
-         return {
-           width: kr.width,
- ... (121 more removed lines; see GitHub link above)
+     function Py() {
+       if (Dy) return "wb";
+       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Ty(), null !== Ry) return Ry;
+       if (void 0 === To) return "wn:unsupported";
+       const UU = (0, qU.m)();
+       return null === UU ? null : `wn:${UU}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L2)

```diff
- export const ids = [98];
+ export const ids = [98, 247];
```

#### 2. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L4)

```diff
-   38221: (rr, Lr, tr) => {
+   36546: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L6)

```diff
-       d: () => br
+       e: () => hU,
+       f: () => ZU,
+       j: () => nU,
+       k: () => TU
```

#### 4. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8` → after: `L11-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L11-L44) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L8)

```diff
-     var pr = tr(1362);
+     var qU = yU(3977),
+       RU = yU(3983),
+       DU = yU(1695),
+       VU = yU(1440),
+       kU = yU(1369),
+       MU = yU(1548);
+ 
+     function ZU(UU, oU) {
+       return null === UU ? null : {
+         collected: new Set(UU.collected),
+         ownedPacks: oU
+       }
+     }
+ 
+     function nU(UU, oU, yU) {
+       return null !== UU && !(0, qU.h)(RU.e, oU, yU, UU.collected, UU.ownedPacks)
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11-L12` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L47-L61) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L11-L12)

```diff
-       const Lr = /(\d*\.?\d+)px/.exec(rr);
-       return Lr ? Number(Lr[1]) : null
+       var oU;
+       let {
+         children: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, VU.J)(), {
+         userContext: RU
+       } = (0, kU.c)(), ZU = null !== (oU = RU.dailyDrop) && void 0 !== oU && oU.hidden ? qU("dailyDrop:lockedFromHidden") : qU("dailyDrop:lockedFrom");
+       return (0, MU.jsx)(DU.h, {
+         tooltipInner: (0, MU.jsx)(MU.Fragment, {
+           children: ZU
+         }),
+         children: yU
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L80) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L16)

```diff
-       return rr.split(/[\s,]+/).pop()
+       return !!UU.iconElement || !!UU.faIcon
```

#### 7. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18` → after: `L82-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L82-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L82-L537) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L18)

```diff
-     let Cr = !1;
+ 
+     function pU(UU) {
+       var oU;
+       let {
+         items: yU,
+         link: qU,
+         onClick: RU,
+         selectedItemId: DU,
+         className: pU,
+         padStartsOnTab: mU = !0
+       } = UU;
+       const {
+         t: CU
+       } = (0, MU.J)(), wU = (0, TU.e)(), KU = [];
+       for (const VU of yU) {
+         var FU;
+ ... (440 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20-L32` → after: `L539-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L539-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L539-L580) · [Before (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L20-L32)

```diff
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
-       drawText: function(rr, Lr, pr, br, kr, Sr) {
-         if (kr <= 0 || Sr <= 0 || this.fontSize <= 0) return {
-           height: 0
+       cancel: !1,
+       resume: !1,
+       manage: !1
+     };
+ 
+     function Qo() {
+       (0, so.c)({
+         titleKey: "payments:logInToManageSubscription"
+       })
+     }
+     async function Ao() {
+       try {
+         var UU;
+         const {
+           offering: oU
+         } = await (0, po.getBillingClient)().getOfferings((0, XU.m)(uU.g.id).placementId);
+ ... (26 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35-L47` → after: `L591-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L591-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L591-L641) · [Before (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L35-L47)

```diff
-           fontStyle: Rr,
-           fontVariant: Nr,
-           fontWeight: yr,
-           fontSize: qr,
-           font: Br
-         } = this, ar = [Rr, Nr, yr, `${qr}px`, Br].filter(Boolean).join(" "), er = [
-           [yr, `${qr}px`, Kr(Br)].filter(Boolean).join(" "), `${qr}px sans-serif`
-         ], Zr = rr.font, vr = function(rr, Lr, tr) {
-           for (const pr of Lr) {
-             rr.font = pr;
-             const Lr = sr(rr.font),
-               Cr = Kr(pr);
-             if (null !== Lr && Math.abs(Lr - tr) <= .5 && rr.font.toLowerCase().includes(Cr.toLowerCase())) return pr
+           customerInfo: DU,
+           actions: VU
+         } = UU, kU = uU.s[(0, uU.l)(uU.s, oU)], MU = void 0 === kU ? void 0 : (0, eo.e)(DU.entitlements, kU.entitlementId), ZU = Jo(DU, oU, qU);
+         if (void 0 === MU || null === ZU) return null;
+         const nU = Object.entries(DU.subscriptions).find((UU => {
+           let [, oU] = UU;
+           return oU.productId === MU.productId && oU.store === MU.store && !(0, To.j)(oU.status)
+         }));
+         if (void 0 === nU) return null;
+         const [TU, hU] = nU, PU = (0, no.getBillingStore)(), pU = (null === yU || void 0 === yU ? void 0 : yU.productId) === hU.productId && hU.store === PU;
+         return {
+           key: TU,
+           tierId: oU,
+           info: hU,
+           actions: null !== (RU = (0, eo.e)(VU, TU)) && void 0 !== RU ? RU : Yo,
+           date: ZU,
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L49-L66` → after: `L643-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L643-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L643-L647) · [Before (L49-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L49-L66)

```diff
-           return null
-         }(rr, [ar, ...er], qr);
-         vr !== ar && function(rr, Lr, pr) {
-           Cr || (Cr = !0, Promise.resolve().then((() => tr(1446))).then((tr => {
-             let {
-               Xa: sr
-             } = tr;
-             sr(new Error("A canvas didn't take canvasTxt's font"), {
-               font: rr,
-               eN: Lr,
-               drawnWith: null !== pr && void 0 !== pr ? pr : "the kept font, scaled"
-             })
-           })).catch((() => {})))
-         }(ar, Zr, vr);
-         const wr = sr(rr.font);
-         if (null === vr && null !== wr && wr > 0) {
- ... (2 more removed lines; see GitHub link above)
+         },
+         openManagePage: async function() {
+           if (null === mU || TU || CU()) return;
+           const UU = window.open("", "_blank");
+           hU(!0), pU(null);
```

#### 11. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L68-L70` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L649-L652) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L68-L70)

```diff
-             return rr.scale(tr, tr), {
-               height: this.drawLines(rr, Lr, pr / tr, br / tr, kr / tr, Sr / tr, wr).height * tr
-             }
+             const oU = await (0, po.getBillingClient)().subscriptionManagementUrl(mU.key, ao.e.get().getCurrentLanguageCode());
+             null === UU ? window.open(oU, "_blank", "noopener") : (UU.opener = null, UU.location.href = oU)
+           } catch (oU) {
+             null === UU || void 0 === UU || UU.close(), wU(oU)
```

#### 12. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L72-L103` → after: `L654-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L654-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L654-L1472) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L72-L103)

```diff
-             rr.restore()
-           }
-         }
-         return this.drawLines(rr, Lr, pr, br, kr, Sr, qr)
-       },
-       drawLines: function(rr, Lr, tr, sr, Kr, Cr, br) {
-         const kr = tr + Kr,
-           Sr = sr + Cr;
-         let Rr, Nr = sr + Cr / 2 + br / 2;
-         "right" === this.align ? (Rr = kr, rr.textAlign = "right") : "left" === this.align ? (Rr = tr, rr.textAlign = "left") : (Rr = tr + Kr / 2, rr.textAlign = "center");
-         for (const pr of Lr) {
-           rr.measureText(pr).width >= Kr && (Lr = Lr.replace(pr, ""))
-         }
-         Lr = (0, pr.Q)(Lr);
-         const yr = [],
-           qr = Lr.split("\n"),
- ... (16 more removed lines; see GitHub link above)
+             hU(!1)
+           }
+         }
+       }
+     }
+     var bo = yU(4781);
+ 
+     function xo(UU, oU) {
+       return new Date(UU).toLocaleDateString(oU, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
+     }
+ 
+     function No(UU) {
+ ... (803 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L105` → after: `L1474-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L1474-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L1474-L1523) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L105)

```diff
-               kr = this.justify ? this.justifyLine(rr, kr, Br, "\u200a", Kr) : kr, pr = pr.substr(Cr), tr = rr.measureText(pr).width, yr.push(kr)
+             })]
+           }), oU && VU && (0, Ky.e)() && (0, hU.jsx)(wy, {}), !(0, lU.isMobileApp)() && (0, Py.h)() && lU.featureFlags.useForceRotateForceFullscreenOverlay && (0, hU.jsx)(GU.d, {
+             label: yU("settingsMenu:disableFullscreenMode"),
+             checked: RU.disableFullscreen,
+             onClick: UU => {
+               YU.e.setClientEscMenuOptions({
+                 disableFullscreen: UU
+               })
+             }
+           }), (0, hU.jsx)(GU.d, {
+             label: yU(ZU),
+             checked: RU.showCoordinates,
+             onClick: UU => {
+               YU.e.setClientEscMenuOptions({
+                 showCoordinates: UU
+               })
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L107` → after: `L1525-L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L1525-L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L1525-L13717) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L107)

```diff
-             tr > 0 && yr.push(pr)
+           }), (0, hU.jsx)(GU.d, {
+             label: yU("settingsMenu:showDebugOverlay"),
+             checked: DU,
+             onClick: UU => {
+               YU.e.set({
+                 showDebugOverlay: UU
+               })
+             }
+           }), lU.featureFlags.useSocialFeatures && (0, hU.jsx)(GU.d, {
+             label: yU("settingsMenu:showFriendOnlineToasts"),
+             checked: RU.showFriendOnlineToasts,
+             onClick: UU => {
+               YU.e.setClientEscMenuOptions({
+                 showFriendOnlineToasts: UU
+               })
+             }
+ ... (12177 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L109-L118` → after: `L13719-L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13719-L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13719-L13731) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L109-L118)

```diff
-         }));
-         const ar = this.lineHeight ? this.lineHeight : this.getTextHeight(rr, Lr),
-           er = ar * (yr.length - 1),
-           Zr = er / 2;
-         let vr = sr;
-         "top" === this.vAlign ? Nr = sr + br : "bottom" === this.vAlign ? (Nr = Sr - er, vr = Sr) : (vr = sr + Cr / 2, Nr -= Zr), yr.forEach((Lr => {
-           Lr = Lr.trim(), rr.fillText(Lr, Rr, Nr), Nr += ar
-         })), this.debug && (rr.lineWidth = 3, rr.strokeStyle = "#00909e", rr.strokeRect(tr, sr, Kr, Cr), rr.lineWidth = 2, rr.strokeStyle = "#f6d743", rr.beginPath(), rr.moveTo(Rr, sr), rr.lineTo(Rr, Sr), rr.stroke(), rr.strokeStyle = "#ff6363", rr.beginPath(), rr.moveTo(tr, vr), … [truncated]
-         return {
-           height: er + ar
+         }), 1e3)
+       }
+       heldSizer(UU) {
+         let oU = !1;
+         return () => {
+           if (oU && this.isHeld()) return null;
+           const yU = UU();
+           return oU ||= null !== yU, yU
+         }
+       }
+       onRelease(UU) {
+         return this.resizers.add(UU), () => {
+           this.resizers.delete(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L147` → after: `L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13736) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L147)

```diff
-   5979: (rr, Lr, tr) => {
+   36316: (UU, oU, yU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L149-L152` → after: `L13738-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13738-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13738-L13740) · [Before (L149-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L149-L152)

```diff
-       d: () => ar,
-       f: () => Br,
-       h: () => yr,
-       j: () => Rr,
+       b: () => KU,
+       e: () => ZU,
+       g: () => mU,
```

#### 18. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L155-L163` → after: `L13743-L13753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13743-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13743-L13753) · [Before (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L155-L163)

```diff
-     var pr = tr(3190),
-       sr = tr(388);
-     const Kr = 1024,
-       Cr = 1536,
-       br = 2 * pr.l + 1,
-       kr = new Intl.NumberFormat("en", {
-         maximumSignificantDigits: 15
-       }),
-       Sr = 1.5;
+     var qU = yU(183),
+       RU = yU(1521),
+       DU = yU(1449),
+       VU = yU(1377),
+       kU = yU(2098);
+     const MU = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 19. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L165-L172` → after: `L13755-L13756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13755-L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13755-L13756) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L165-L172)

```diff
-     function Rr(rr, Lr, tr) {
-       if ("string" !== typeof rr) return Lr;
-       try {
-         const tr = JSON.parse(rr);
-         return tr && "object" === typeof tr ? tr : Lr
-       } catch (pr) {
-         return void 0 !== tr && console.error(`Couldn't parse ${tr}`, pr), Lr
-       }
+     function ZU(UU) {
+       return MU[UU]
```

#### 20. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L176` → after: `L13760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13760) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L176)

```diff
-       return Rr(rr, null, "a leaderboard's rows")
+       return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
```

#### 21. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L179-L184` → after: `L13763-L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13763-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13763-L13769) · [Before (L179-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L179-L184)

```diff
-     function yr(rr, Lr) {
-       var tr, pr;
-       return null !== Lr && void 0 !== Lr ? Lr : {
-         status: null !== (tr = rr.status) && void 0 !== tr ? tr : "loading",
-         entries: null !== (pr = rr.entries) && void 0 !== pr ? pr : []
-       }
+     function TU(UU, oU, yU) {
+       return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
+         retries: 3
+       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
+         outcome: "failed",
+         failure: nU(UU)
+       })))
```

#### 22. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L187-L188` → after: `L13772-L13773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13772-L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13772-L13773) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L187-L188)

```diff
-     function qr(rr, Lr) {
-       return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Lr
+     function hU(UU) {
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 23. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L191-L204` → after: `L13776-L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13776-L13779) · [Before (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L191-L204)

```diff
-     function Br(rr, Lr) {
-       const tr = qr(rr.size, 1);
-       let pr = qr(rr.width, qr(2.5 * tr, 2.5)),
-         sr = qr(rr.height, qr(3.75 * tr, 3.75));
-       Number.isFinite(Kr * sr / pr) && Number.isFinite(Cr * pr / sr) || (pr = 2.5, sr = 3.75);
-       const br = sr / pr,
-         kr = Math.max(1, Math.min(Kr, Lr / br));
-       return {
-         width: pr,
-         height: sr,
-         layoutWidth: Math.max(Kr, Cr / br),
-         layoutHeight: Math.max(Cr, Kr * br),
-         pixelWidth: Math.round(kr),
-         pixelHeight: Math.round(Math.max(1, Math.min(Lr, kr * br)))
+     function PU(UU) {
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
```

#### 24. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L207-L303` → after: `L13782-L13787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13782-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13782-L13787) · [Before (L207-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L207-L303)

```diff
- 
-     function ar(rr, Lr, tr, Cr, Rr, Nr) {
-       rr.setTransform(1, 0, 0, 1, 0, 0), rr.fillStyle = sr.P.defaultNameTagBackground, rr.fillRect(0, 0, Lr, tr), rr.scale(Lr / Cr.layoutWidth, tr / Cr.layoutHeight), rr.translate((Cr.layoutWidth - Kr) / 2, 0),
-         function(rr, Lr, tr, Kr) {
-           var Cr, Rr, Nr, yr;
-           const {
-             top: qr,
-             around: Br,
-             showPlayerText: ar,
-             localPlayerDbId: vr
-           } = tr, {
-             whiteUiText: wr,
-             grayUiText: xr,
-             yellowUiText: jr
-           } = sr.P;
-           rr.textBaseline = "middle";
- ... (81 more removed lines; see GitHub link above)
+     async function pU(UU) {
+       const oU = await TU(UU, "/index/name/random", {});
+       return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
+         outcome: "changed",
+         name: oU.name
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L305-L307` → after: `L13789-L13798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13789-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13789-L13798) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L305-L307)

```diff
- 
-     function er(rr, Lr) {
-       return Array.isArray(rr) ? rr.slice(0, Lr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
+     async function mU(UU, oU) {
+       const yU = await TU(UU, "/index/name/update", {
+         name: oU
+       });
+       return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(oU), {
+         outcome: "changed",
+         name: oU
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L311-L317` → after: `L13802-L13818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13802-L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13802-L13818) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L311-L317)

```diff
-       const tr = [];
-       let pr = !1;
-       return rr.forEach(((sr, Kr) => {
-         if (null !== Lr && sr.value === Lr.value) return void tr.push(Lr.rank);
-         const Cr = Kr > 0 && sr.value === rr[Kr - 1].value;
-         Cr || (pr = 0 === Kr && 1 !== sr.rank), tr.push(Cr && !pr ? tr[Kr - 1] : sr.rank)
-       })), tr
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const qU = 1 === oU ? 1 : 10 ** (oU - 1),
+         DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
+       return `${UU.slice(0,RU.k-oU)}${DU}`
+     }
+     const wU = [1, 2, 3, 4];
+     async function KU(UU, oU) {
+       const yU = await mU(UU, oU);
+       if ("taken" !== yU.outcome) return yU;
+       for (const qU of wU) {
+         const yU = CU(oU, qU),
+           RU = await mU(UU, yU);
+         if ("taken" !== RU.outcome) return RU
+       }
+       return {
+         outcome: "taken"
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L320` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13821) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L320)

```diff
-   38147: (rr, Lr, tr) => {
+   36365: (UU, oU, yU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L323` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13824) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L323)

```diff
-       f: () => Kr
+       g: () => MU
```

#### 29. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L325` → after: `L13826-L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13826-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13826-L13829) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L325)

```diff
-     const pr = 32;
+     var qU = yU(21);
+     const RU = 24,
+       DU = "farNametags",
+       VU = 1e5;
```

#### 30. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L327-L328` → after: `L13831-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13831-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13831-L13833) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L327-L328)

```diff
-     function sr(rr) {
-       return Array.from(rr).length
+     function kU() {
+       var UU;
+       return null === (UU = qU.e.get("showDistantNametags")) || void 0 === UU || UU
```

#### 31. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L331-L346` → after: `L13836-L13842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13836-L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13836-L13842) · [Before (L331-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L331-L346)

```diff
-     function Kr(rr) {
-       const Lr = [""];
-       let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         sr = "";
-       const Kr = () => {
-         Lr.push(""), tr = 0, sr = ""
-       };
-       for (const Cr of rr.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(Cr)) Kr();
-         else if (/^\s+$/.test(Cr)) sr += Cr;
-       else if (Cr.length > 0) {
-         const rr = Array.from(Cr);
-         tr > 0 && tr + sr.length + rr.length > pr && Kr(), Lr[Lr.length - 1] += sr, tr += sr.length, sr = "";
-         for (const sr of rr) tr >= pr && Kr(), Lr[Lr.length - 1] += sr, tr++
-       }
-       return Lr[Lr.length - 1] += sr, Lr
+     function MU() {
+       var UU;
+       return null !== (UU = function() {
+         const UU = new URLSearchParams(window.location.search).get(DU),
+           oU = null === UU || "" === UU ? NaN : Number(UU);
+         return Number.isFinite(oU) && oU >= 0 ? Math.min(oU, VU) : null
+       }()) && void 0 !== UU ? UU : kU() ? 0 : RU
```

#### 32. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L349` → after: `L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13845) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L349)

```diff
-   38162: (rr, Lr, tr) => {
+   36369: (UU, oU, yU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L352-L354` → after: `L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13849) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L352-L354)

```diff
-       h: () => Hr,
-       i: () => Er,
-       l: () => Yr
+       i: () => nU
```

#### 34. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L356-L414` → after: `L13851-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13851-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13851-L13856) · [Before (L356-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L356-L414)

```diff
-     var pr = tr(38170),
-       sr = tr(8210),
-       Kr = tr(8298),
-       Cr = tr(38176),
-       br = tr(38185),
-       kr = tr(38191),
-       Sr = tr(8599),
-       Rr = tr(8721),
-       Nr = tr(38200),
-       yr = tr(8928),
-       qr = tr(8069),
-       Br = tr(9181),
-       ar = tr(38203),
-       er = tr(38210),
-       Zr = tr(9208),
-       vr = tr(38213),
- ... (43 more removed lines; see GitHub link above)
+     var qU = yU(295),
+       RU = yU(99),
+       DU = yU(138),
+       VU = yU(134),
+       kU = yU(757);
+     const MU = new Set(["mali_bifrost"]);
```

#### 35. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L416-L420` → after: `L13858-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13858-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13858-L13865) · [Before (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L416-L420)

```diff
-     function Hr(rr) {
-       if (rr !== fr) {
-         fr = rr;
-         for (const rr of ur) rr()
-       }
+     function ZU() {
+       if (kU.g) return;
+       const UU = (0, RU.pageOperatingSystem)();
+       if ("android" !== UU && "windows" !== UU || (0, kU.d)("webgl_default")) return;
+       if ("windows" === UU) return UU => "qualcomm" === (0, RU.normaliseGpuVendor)((0, VU.c)(UU).vendor);
+       const oU = (0, DU.k)(),
+         yU = null === oU ? (0, qU.t)() : (0, qU.i)(oU.vendor, oU.renderer);
+       return null !== yU && MU.has(yU) ? UU => (0, qU.p)((0, VU.c)(UU).vendor, yU) : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L423-L425` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13868-L13869) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L423-L425)

```diff
-     function Er(rr) {
-       var Lr;
-       return "string" === typeof rr && fr && null !== (Lr = lr.get(rr.toLowerCase())) && void 0 !== Lr ? Lr : null
+     function nU(UU, oU) {
+       return UU ? () => !0 : oU()
```

#### 37. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L427-L430` → after: `L13871-L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13871-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13871-L13882) · [Before (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L427-L430)

```diff
- 
-     function Yr(rr) {
-       return ur.add(rr), () => {
-         ur.delete(rr)
+     async function TU(UU) {
+       try {
+         const oU = nU(UU, ZU),
+           yU = navigator.gpu;
+         if (void 0 === oU || void 0 === yU) return !1;
+         const qU = await (0, VU.k)(yU, {
+           seed: !1,
+           compatibility: oU
+         });
+         return "string" !== typeof qU && qU.compatibility && !(0, VU.g)(qU.adapter)
+       } catch (oU) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", oU), !1
```

#### 38. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L434` → after: `L13886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13886) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L434)

```diff
-   38154: (rr, Lr, tr) => {
+   36495: (UU, oU, yU) => {
```

#### 39. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L436-L437` → after: `L13888-L13889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13888-L13889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13888-L13889) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L436-L437)

```diff
-       b: () => sr,
-       f: () => Cr
+       c: () => RU,
+       g: () => VU
```

#### 40. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L439` → after: `L13891-L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13891-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L13891-L14071) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L439)

```diff
-     var pr = tr(9279);
+     const qU = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L442-L446` → after: `L14074-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14074-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14074-L14093) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L442-L446)

```diff
-       const [Lr, tr, , , pr] = rr.icon;
-       return {
-         width: Lr,
-         height: tr,
-         path: "string" === typeof pr ? pr : pr.join(" ")
+       let oU, yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof UU) {
+         if (!Number.isFinite(UU)) return "0";
+         if (Math.abs(UU) < 100) {
+           const oU = UU < 0 ? "-" : "",
+             yU = Math.abs(UU);
+           return yU >= 10 ? `${oU}${yU.toFixed(1).replace(/\.0$/,"")}` : `${oU}${yU.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         oU = BigInt(Math.floor(UU))
+       } else oU = UU;
+       const RU = oU < 0n ? -oU : oU,
+         DU = oU < 0n ? "-" : "",
+         VU = RU.toString();
+       if (VU.length <= yU) return `${DU}${VU}`;
+       const kU = 3 * Math.floor((VU.length - 1) / 3);
+       if (kU < 3) return `${DU}${VU}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L449-L451` → after: `L14102-L14116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14102-L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14102-L14116) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L449-L451)

```diff
-     const Kr = new Map([
-       ["trophy", sr(pr.d)]
-     ]);
+     const DU = qU.map((UU => {
+       let {
+         threshold: oU,
+         suffix: yU
+       } = UU;
+       return {
+         threshold: Number(oU),
+         suffix: yU
+       }
+     })).filter((UU => {
+       let {
+         threshold: oU
+       } = UU;
+       return Number.isFinite(oU)
+     }));
```

#### 43. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L454-L455` → after: `L14119-L14131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14119-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14119-L14131) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L454-L455)

```diff
-       var Lr;
-       return null !== (Lr = Kr.get(rr)) && void 0 !== Lr ? Lr : null
+       const oU = Math.abs(UU),
+         yU = UU < 0 ? "-" : "";
+       for (const {
+           threshold: qU,
+           suffix: RU
+         }
+         of DU)
+         if (oU >= qU) {
+           const UU = oU / qU;
+           if (UU >= 1e3) return `${yU}${oU.toExponential(2).replace("e+","e")}`;
+           let DU;
+           return DU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${yU}${DU}${RU}`
+         } return `${yU}${oU}`
```

#### 44. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L458` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14134) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L458)

```diff
-   38227: (rr, Lr, tr) => {
+   36434: (UU, oU, yU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L460-L465` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14136) · [Before (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L460-L465)

```diff
-       C: () => ar,
-       D: () => er,
-       E: () => Zr,
-       G: () => wr,
-       d: () => sr,
-       g: () => qr,
+       e: () => nU,
```

#### 46. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L470-L473` → after: `L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14141) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L470-L473)

```diff
-       t: () => xr,
-       u: () => Kr,
-       v: () => Rr,
-       z: () => Nr
+       s: () => MU
```

#### 47. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L475-L491` → after: `L14143-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14143-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14143-L14218) · [Before (L475-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L475-L491)

```diff
-     var pr = tr(2203);
-     const sr = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(411);
+     const RU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       DU = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L494-L523` → after: `L14221-L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14221-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14221-L14223) · [Before (L494-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L494-L523)

```diff
-       return (0, pr.u)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
-     }
- 
-     function Cr(rr, Lr) {
-       const {
-         numLines: tr,
-         charsPerLine: pr
-       } = sr[Lr];
-       return jr(rr, tr, pr, !1)
-     }
-     const br = 7 / 8,
-       kr = .25,
-       Sr = 8;
- 
-     function Rr(rr, Lr) {
-       return {
- ... (14 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = DU[UU]) && void 0 !== oU ? oU : {
+         translationKey: ""
```

#### 49. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L527-L532` → after: `L14279-L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14279-L14280) · [Before (L527-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L527-L532)

```diff
-     function yr(rr, Lr, tr, pr) {
-       const {
-         numLines: sr,
-         charsPerLine: Kr
-       } = Nr(tr, pr, Lr);
-       return jr(rr, sr, Kr, !1)
+     function MU(UU) {
+       return RU.includes(UU)
```

#### 50. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L537` → after: `L14284-L14285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14284-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14284-L14285) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L537)

```diff
-       return rr.slice(0, qr)
+       var oU;
+       return !0 === (null === UU || void 0 === UU || null === (oU = UU.customAttributes) || void 0 === oU ? void 0 : oU.cannotEnchant)
```

#### 51. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L544-L546` → after: `L14289-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14289-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14289-L14292) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L544-L546)

```diff
-       const tr = Math.max(0, Zr - Lr),
-         pr = Math.min(ar, tr);
-       return rr.slice(0, pr)
+       const {
+         max: yU
+       } = kU[UU].at(-1);
+       return oU <= yU
```

#### 52. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L548-L562` → after: `L14294-L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14294-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14294-L14321) · [Before (L548-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L548-L562)

```diff
-     const wr = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       dC: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
+ 
+     function TU(UU) {
+       const oU = Math.sin(UU / 80),
+         yU = UU => {
+           if (UU <= 0) return 0;
+           if (UU > 1) return 1;
+           let oU = 0;
+           const yU = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let qU = 0; qU < yU.length; qU++) {
+             oU += (qU % 2 === 0 ? 1 : -1) * yU[qU] * Math.pow(UU, 2 + qU) / (2 + qU)
+           }
+           return 72 * oU
+         },
+         qU = .3 - .78 * oU,
+         RU = .5 - .78 * oU,
+         DU = .6 - .7 * oU,
+ ... (12 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L564` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14323) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L564)

```diff
-     };
+     }
```

#### 54. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L568-L571` → after: `L14327-L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14327-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14327-L14333) · [Before (L568-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L568-L571)

```diff
-         numLines: tr,
-         charsPerLine: pr
-       } = wr[Lr];
-       return jr(rr, tr, pr, !1)
+         min: yU,
+         max: RU
+       } = kU[UU][oU], DU = qU.d.sampleUniformIntDistribution(yU, RU, "includeMax");
+       return {
+         ...TU(DU),
+         level: DU
+       }
```

#### 55. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L574-L582` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/98.js#L14376-L14377) · [Before (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/98.js#L574-L582)

```diff
-     function jr(rr, Lr, tr, pr, sr) {
-       (sr || pr) && (rr = rr.slice(0, null !== sr && void 0 !== sr ? sr : Lr * tr));
-       const Kr = rr.split("\n");
-       if (Kr.length > Lr && Kr.splice(Lr, Kr.length - Lr), !pr)
-         for (let Cr = 0; Cr < Kr.length; Cr++) {
-           const rr = Kr[Cr];
-           rr.length > tr && (Kr[Cr] = rr.substring(0, tr), Kr.length < Lr && Kr.splice(Cr + 1, 0, rr.substring(tr)))
-         }
-       return Kr.join("\n")
+     function TU(UU) {
+       return Math.ceil(UU / 16384 * 1e3)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/99.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/99.js#L4-L6)

```diff
-   5990: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       reportCarriedGlLossWait: () => sr
+   6202: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       e: () => MU,
+       g: () => hU,
+       h: () => VU,
+       k: () => PU,
+       n: () => pU
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L8` → after: `L13-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L13-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/99.js#L13-L252) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/99.js#L8)

```diff
-     var pr = tr(5507);
+     var qU = yU(1667),
+       RU = yU(6205);
+     const DU = "skyblock_hub";
+ 
+     function VU() {
+       var UU;
+       const oU = (0, qU.d)();
+       return oU.gameNameWithVariation !== DU || null === oU.websocketUrl ? null : `${oU.websocketUrl} ${null!==(UU=oU.lobbyName)&&void 0!==UU?UU:""}`
+     }
+     const kU = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (224 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L12` → after: `L368-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L368-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/99.js#L368-L408) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/99.js#L12)

```diff
-         (0, pr.b)(rr.message, rr.code, void 0, {}, {})
+         if (UU.length < 2) return [0, 0];
+         const MU = (0, VU.d)(oU);
+         if (!MU) return [0, 0];
+         const ZU = zU();
+         ZU !== JU && (JU = ZU, vU());
+         const [nU] = UU, TU = aU.decode(UU.subarray(1));
+         nU !== KU.b.Board && nU !== KU.b.Leaderboard || (OU.boardDrawn(TU, nU === KU.b.Leaderboard), OU.canSeePlayerWrittenText && OU.glyphsShown(TU));
+         const hU = nU === KU.b.Leaderboard && (0, DU.n)("boards") ? performance.now() : null;
+         let PU;
+         MU.save();
+         try {
+           PU = LU(nU, TU, MU)
+         } finally {
+           MU.restore()
+         }
+         if (null === PU || !(PU.width > 0 && PU.height > 0)) return [0, 0];
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L14` → after: `L410-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L410-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/99.js#L410-L414) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/99.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", Lr)
+         IU("could not raster a text plane", kU);
+         try {
+           oU.width = 1
+         } catch {}
+         return [0, 0]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   43723: (rr, Lr, tr) => {
+   44484: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L14)

```diff
-     var pr = tr(43730),
-       sr = tr(40242);
-     class Kr extends((0, pr.i)(sr.c)) {}(0, pr.k)(sr.c, Kr);
-     var Cr = tr(39538);
+     var qU = yU(44490),
+       RU = yU(40955);
+     class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
+     var VU = yU(40214);
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L16-L21` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L16-L21) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L16-L21)

```diff
-     var kr = tr(40086);
-     class Sr extends((0, pr.i)(kr.g)) {}(0, pr.k)(kr.g, Sr);
-     var Rr = tr(39559),
-       Nr = tr(43050),
-       yr = tr(39553);
-     class qr extends((0, pr.i)(yr.g)) {
+     var MU = yU(40764);
+     class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
+     var nU = yU(40229),
+       TU = yU(43636),
+       hU = yU(40227);
+     class PU extends((0, qU.i)(hU.i)) {
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, Rr.l)(this._material), super.dispose(rr)
+         (0, nU.k)(this._material), super.dispose(UU)
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L28)

```diff
-     }(0, pr.k)(yr.g, qr), (0, yr.j)({
+     }(0, qU.k)(hU.i, PU), (0, hU.l)({
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var Br = tr(41039);
-     class ar extends((0, pr.i)(Br.i)) {}(0, pr.k)(Br.i, ar);
-     var er = tr(41143),
-       Zr = tr(39415),
-       vr = tr(40357),
-       wr = tr(39547);
-     class xr extends((0, pr.i)(er.b)) {}(0, pr.k)(er.b, xr);
-     class jr extends((0, pr.i)(Zr.b)) {}(0, pr.k)(Zr.b, jr);
-     class gr extends((0, pr.i)(vr.k)) {}(0, pr.k)(vr.k, gr);
-     class cr extends((0, pr.i)(wr.b)) {}(0, pr.k)(wr.b, cr)
+     var pU = yU(41689);
+     class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
+     var CU = yU(41806),
+       wU = yU(40093),
+       KU = yU(41080),
+       FU = yU(40225);
+     class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
+     class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
+     class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
+     class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   54841: (rr, Lr, tr) => {
+   55991: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var pr = tr(54843),
-       sr = (tr(42752), tr(43720), tr(43258), tr(54855)),
-       Kr = tr(39402),
-       Cr = tr(39277),
-       br = tr(54865),
-       kr = tr(54871),
-       Sr = tr(39483),
-       Rr = (tr(43730), tr(54882)),
-       Nr = tr(54880),
-       yr = tr(41070),
-       qr = tr(54890),
-       Br = tr(42634),
-       ar = tr(41048);
+     var qU = yU(55996),
+       RU = (yU(43362), yU(44479), yU(43862), yU(56005)),
+       DU = yU(40080),
+       VU = yU(39972),
+       kU = yU(56015),
+       MU = yU(56024),
+       ZU = yU(40151),
+       nU = (yU(44490), yU(56038)),
+       TU = yU(56029),
+       hU = yU(41719),
+       PU = yU(56046),
+       pU = yU(43243),
+       mU = yU(41707);
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       vr = ar.A,
+       KU = mU.t,
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((sr, Kr) => `(${((rr,Lr,tr)=>0===Lr?`${rr} < 1`:Lr===tr-1?`${rr} >= ${Lr}`:`${rr} == ${Lr}`)(rr,Kr,Lr)} ? ${tr(Kr)} : ${pr})`)).join("\n\t\t+ "),
-       jr = (rr, Lr, tr) => `vec4 ${rr}(int i) {\n\treturn ${xr("i",tr,(rr=>`gpuParticleSystem[${Lr+rr}]`),"vec4(0.0)")};\n}\n`,
-       gr = `\n${jr("colorPositionsAt",wr(vr.colorPositions),ar.e/4)}\n${jr("color1At",wr(vr.color1),ar.e)}\n${jr("color2At",wr(vr.color2),ar.e)}\n${jr("velocityAt",wr(vr.De),ar.e)}\n${jr("remapStopAt",wr(vr.remap),ar.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${xr("j",4,(r … [truncated]
-       cr = (rr, Lr, tr, pr) => rr ? `${tr}(${pr})` : `gpuParticleSystem[${Lr} + ${pr}]`,
-       lr = rr => `gpuParticleSystem[${rr>>2}].${"xyzw"[3&rr]}`,
-       fr = rr => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${ar.e}\n#define COLOR_POSITIONS ${wr(vr.colorPositions)}\n#define COLOR1 ${wr(vr.color1)}\n#define COLOR2 ${wr(vr.color2)}\n#define VELOCITY ${wr(vr.De)}\n#define R … [truncated]
+       }, ((RU, DU) => `(${((UU,oU,yU)=>0===oU?`${UU} < 1`:oU===yU-1?`${UU} >= ${oU}`:`${UU} == ${oU}`)(UU,DU,oU)} ? ${yU(DU)} : ${qU})`)).join("\n\t\t+ "),
+       lU = (UU, oU, yU) => `vec4 ${UU}(int i) {\n\treturn ${eU("i",yU,(UU=>`gpuParticleSystem[${oU+UU}]`),"vec4(0.0)")};\n}\n`,
+       sU = `\n${lU("colorPositionsAt",FU(KU.colorPositions),mU.c/4)}\n${lU("color1At",FU(KU.color1),mU.c)}\n${lU("color2At",FU(KU.color2),mU.c)}\n${lU("velocityAt",FU(KU.HC),mU.c)}\n${lU("remapStopAt",FU(KU.remap),mU.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${eU("j",4,(U … [truncated]
+       rU = (UU, oU, yU, qU) => UU ? `${yU}(${qU})` : `gpuParticleSystem[${oU} + ${qU}]`,
+       aU = UU => `gpuParticleSystem[${UU>>2}].${"xyzw"[3&UU]}`,
+       OU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${mU.c}\n#define COLOR_POSITIONS ${FU(KU.colorPositions)}\n#define COLOR1 ${FU(KU.color1)}\n#define COLOR2 ${FU(KU.color2)}\n#define VELOCITY ${FU(KU.HC)}\n#define R … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     Br.b.ShadersStore[`${er}VertexShader`] = fr(!1), Br.b.ShadersStore[`${er}PixelShader`] = ur, Br.b.ShadersStore[`${Zr}VertexShader`] = fr(!0), Br.b.ShadersStore[`${Zr}PixelShader`] = ur;
+     pU.c.ShadersStore[`${CU}VertexShader`] = OU(!1), pU.c.ShadersStore[`${CU}PixelShader`] = JU, pU.c.ShadersStore[`${wU}VertexShader`] = OU(!0), pU.c.ShadersStore[`${wU}PixelShader`] = JU;
```
