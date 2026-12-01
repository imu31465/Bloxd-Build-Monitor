# Changed — Bundle Modifications Report (Part 051 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `51 / 134` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 34. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1259` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L477-L481) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1259)

```diff
-         children: Pe
+         view: Lr,
+         needsLogin: tr,
+         busy: sr,
+         highlight: br,
+         onBuy: kr
```

#### 35. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1263-L1270` → after: `L485-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L485-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L485-L508) · [Before (L1263-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1263-L1270)

```diff
-       } = (0, Ne.A)(), {
-         userContext: fe
-       } = (0, Qe.c)(), ge = null !== (Me = fe.dailyDrop) && void 0 !== Me && Me.hidden ? Be("dailyDrop:lockedFromHidden") : Be("dailyDrop:lockedFrom");
-       return (0, Fe.jsx)(Ee.g, {
-         tooltipInner: (0, Fe.jsx)(Fe.Fragment, {
-           children: ge
-         }),
-         children: Pe
+       } = (0, Cr.z)();
+       return (0, qr.jsxs)("div", {
+         className: Kr()("NewPlayerDealPacks", Lr.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Lr.packs.map(((rr, Lr) => (0, qr.jsxs)(pr.Fragment, {
+           children: [Lr > 0 && (0, qr.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, qr.jsx)("i", {})
+           }), (0, qr.jsx)(ar, {
+             offered: rr,
+             needsLogin: tr,
+             busy: sr,
+             highlight: br === rr.pack.packageId,
+             onBuy: () => {
+               kr(rr)
+             }
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1274` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L512) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1274)

```diff
-   36237: (ee, Me, Pe) => {
+   36037: (rr, Lr, tr) => {
```

#### 37. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1276` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L514-L515) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1276)

```diff
-       d: () => Ne
+       d: () => fr,
+       g: () => Hr
```

#### 38. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1278-L1310` → after: `L517-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L517-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L517-L537) · [Before (L1278-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1278-L1310)

```diff
-     var Be = Pe(2269),
-       fe = Pe(1754);
-     const Ee = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(ee, Me) {
-         ee !== this.userContext && this.sendHeld(), this.userContext = ee;
-         for (const [Be, fe] of Me) this.pending.set(Be, fe);
-         if (null !== this.timer) return;
-         const Pe = this.lastSentAt + 1100 - Date.now();
-         Pe <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Pe), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (17 more removed lines; see GitHub link above)
+     tr(36035);
+     var pr = tr(4523),
+       sr = tr(1703),
+       Kr = tr(3215),
+       Cr = tr(4513),
+       br = tr(4496),
+       kr = tr(4515),
+       Sr = tr(4472),
+       Rr = tr(1317),
+       Nr = tr(1583),
+       yr = tr(1239),
+       qr = tr(1678),
+       Br = tr(1554),
+       ar = tr(3592),
+       er = tr(3907),
+       Zr = tr(3867),
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1313-L1319` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L540-L543) · [Before (L1313-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1313-L1319)

```diff
-       for (const [Pe, Be] of Me) ee.setPlayerCosmetics(Pe, Be);
-       if (null === Be.gameBridge.latest("connectedGame").websocketUrl) Ee.save(ee, Me);
-       else
-         for (const [Pe, fe] of Me) Be.gameBridge.send("updateMyCosmetic", {
-           lE: Pe,
-           GE: fe
-         })
+       null !== rr && (0, Zr.p)(rr) || ((0, sr.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Lr.pack.packageId}`
+       }), null !== rr && (0, Zr.v)(rr), fr(Lr.pack.gems))
```

#### 40. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1341-L1352` → after: `L547-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L547-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L547-L564) · [Before (L1341-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1341-L1352)

```diff
-       return !(0, Be.q)(ee, Me) && !(0, Be.A)(ee, Me, Pe)
-     }
- 
-     function Ue(ee, Me, Pe, Be) {
-       return Object.entries(ee).filter((ee => {
-         let [fe, Ee] = ee;
-         return Me[fe] !== Ee && !ge(fe, Ee, Pe) && !Be(fe, Ee)
-       }))
-     }
- 
-     function Ke(ee, Me) {
-       return !(0, Be.x)(ee, Me)
+       const sr = (0, Zr.d)(Lr);
+       switch (rr.kind) {
+         case "completed":
+           cr(sr, tr);
+           break;
+         case "pending":
+         case "blocked":
+           Kr = rr.intentId, Cr = () => {
+             er.i.refresh(), cr(sr, tr)
+           }, gr || (gr = !0, jr.listen()), jr.follow(Kr, Cr);
+           break;
+         case "unknownPackage":
+           (0, Zr.J)(Lr, null);
+           break;
+         case "failed":
+           rr.errorKey === pr.b.newPlayerDealUnavailable && (0, Zr.J)(Lr, null)
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1356-L1366` → after: `L568-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L568-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L568-L575) · [Before (L1356-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1356-L1366)

```diff
-       return Object.entries(ee).filter((ee => {
-         let [Me, Pe] = ee;
-         return !(0, Be.q)(Me, Pe)
-       }))
-     }
- 
-     function ie(ee, Me) {
-       return Ke(ee, Me) && ke(ee).some((ee => {
-         let [Pe, fe] = ee;
-         return (0, Be.A)(Pe, fe, Me)
-       }))
+       Nr.NotificationProvider.showCustomPopup({
+         body: Lr => (0, xr.jsx)(ur, {
+           gems: rr,
+           close: Lr
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1370-L1381` → after: `L579-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L579-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L579-L602) · [Before (L1370-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1370-L1381)

```diff
-       return fe.n.find((Me => (0, fe.h)(Me) === ee))
-     }
- 
-     function me(ee, Me) {
-       return fe.p.includes(ee) && null === (0, Be.k)(ee, Me)
-     }
- 
-     function Oe(ee, Me, Pe) {
-       var fe;
-       if (!ge(ee, Me, Pe)) return null;
-       const Ne = (0, Ee.p)(ee, Me).cosmeticPack;
-       return me(Ne, Pe) ? Ne : null !== (fe = (0, Be.d)(ee, Me).find((ee => me(ee, Pe)))) && void 0 !== fe ? fe : null
+       let {
+         gems: Lr,
+         close: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, Rr.z)();
+       return (0, xr.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, xr.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, xr.jsx)(Br.d, {
+             name: "circle-check"
+           }), (0, xr.jsx)(ar.b, {
+             amount: Lr
+           }), (0, xr.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1384-L1412` → after: `L605-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L605-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L605-L635) · [Before (L1384-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1384-L1412)

```diff
-     function Re(ee, Me, Pe) {
-       const Ee = function(ee, Me) {
-           for (const [fe, Ee] of Object.entries(Ne.e)) {
-             var Pe;
-             if (!(0, Qe.i)(Ee.cosmetics, ee) || !Ke(Ee.cosmetics, Me)) continue;
-             const Ne = null !== (Pe = de(fe)) && void 0 !== Pe ? Pe : Ee.cosmeticPack;
-             if (Object.entries(Ee.cosmetics).every((ee => {
-                 let [Pe, fe] = ee;
-                 return !ge(Pe, fe, Me) || (0, Be.c)(Ne, Pe, fe)
-               })) && me(Ne, Me)) return Ne
-           }
-           return null
-         }(Me, Pe),
-         Ue = null === Ee ? [] : [{
-           kind: "characters",
-           pack: Ee
- ... (13 more removed lines; see GitHub link above)
+     function Hr(rr) {
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: tr
+       } = (0, yr.b)(), pr = (rr, tr) => {
+         Lr(), (0, Cr.c)(rr, tr, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: sr,
+         notice: kr,
+         buy: Sr
+       } = (0, br.e)(pr), Rr = (0, vr.l)(), Nr = tr.mayBuy() || (0, Kr.guestsMayBuy)(), qr = null === Rr ? !Nr : Rr.guest && !tr.isLoggedIn();
+       return {
+         purchaseUnderWay: sr,
+         notice: kr,
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1417` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L639-L640) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1417)

```diff
-   }
+   },
+   36035: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L2)

```diff
- export const ids = [245];
+ export const ids = [245, 626];
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L4-L8)

```diff
-   36286: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Qe,
-       e: () => Ee,
-       h: () => fe
+   54573: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       CharacterCustomisationUI: () => bL
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L10` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L8-L135) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L10)

```diff
-     let Be = "/";
+     var pr = tr(72),
+       sr = tr(3212),
+       Kr = tr(5052),
+       Cr = tr(5032),
+       br = tr(1239),
+       kr = tr(1244),
+       Sr = tr(1218),
+       Rr = tr.n(Sr),
+       Nr = tr(1378),
+       yr = tr(655),
+       qr = tr(646),
+       Br = tr(1317),
+       ar = tr(3299),
+       er = tr(1781),
+       Zr = tr(3846),
+       vr = tr(36044),
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L13` → after: `L138-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L138-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L138-L235) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L13)

```diff
-       Be = ee
+       let {
+         wornOutfit: Lr,
+         onApply: tr,
+         onOverwrite: sr,
+         onDelete: Kr
+       } = rr;
+       const {
+         t: Cr
+       } = (0, Br.z)(), {
+         accountId: kr,
+         data: Sr
+       } = (0, ur.h)(ir, !1), {
+         userContext: Nr
+       } = (0, br.b)();
+ 
+       function yr(rr) {
+ ... (82 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L17` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L241-L245) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L17)

```diff
-       return Be
+       (0, cr.o)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L19-L38` → after: `L247-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L247-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L247-L293) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L19-L38)

```diff
-     let Ne = !1;
-     async function Qe(ee, Me) {
-       if (!Ne) {
-         Ne = !0;
-         try {
-           const [{
-             reloadBloxd: Be
-           }, {
-             NotificationProvider: fe
-           }] = await Promise.all([Promise.resolve().then((() => Pe(2034))), Promise.resolve().then((() => Pe(1605)))]);
-           if (!ee || !0 === await fe.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (4 more removed lines; see GitHub link above)
+ 
+     function zr(rr) {
+       let {
+         XK: Lr,
+         MK: tr,
+         missingRanks: pr,
+         playerRanks: sr,
+         canBuy: Kr,
+         closePopup: Cr
+       } = rr;
+       const {
+         t: br
+       } = (0, Br.z)(), kr = (0, lr.t)(Date.now()), Sr = qr.p.find((rr => sr.includes(rr.rank))), Rr = br((void 0 === Sr ? kr : (0, lr.l)(Sr.id)).nameKey), {
+         title: Nr,
+         subtitle: ar,
+         textOpts: er,
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L40` → after: `L295-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L295-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L295-L430) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L40)

```diff
-         Ne = !1
+       }(pr, sr, kr, Rr), vr = Kr && Zr;
+       return (0, hr.jsx)(Qr.e, {
+         className: "RankLockedCosmeticPopup",
+         title: Nr,
+         subtitle: ar,
+         textOpts: er,
+         confirm: vr ? {
+           text: "general:getItNow",
+           onClick: () => {
+             Cr(), Vr()
+           }
+         } : {
+           text: "general:ok",
+           onClick: Cr
+         },
+         cancel: vr ? {
+ ... (120 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L44` → after: `L998-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L998-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L998-L1214) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L44)

```diff
-   43737: (ee, Me, Pe) => {
+   54576: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       CharacterPreview: () => Br
+     });
+     var pr = tr(72),
+       sr = tr(4122),
+       Kr = tr(1378),
+       Cr = tr(3846),
+       br = tr(36010),
+       kr = tr(5192),
+       Sr = tr(4648),
+       Rr = tr(1423);
+     let Nr = null;
+     const yr = [],
+       qr = .6 * Math.PI,
+       Br = (0, pr.memo)((0, pr.forwardRef)((function(rr, Lr) {
+ ... (201 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L47-L51` → after: `L1217-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1217-L1219) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L47-L51)

```diff
-       h: () => Ne,
-       i: () => Fe,
-       k: () => Ee,
-       o: () => Qe,
-       s: () => ge
+       f: () => Sr,
+       g: () => Rr,
+       i: () => Nr
```

#### 10. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L53-L54` → after: `L1221-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1221-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1221-L1226) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L53-L54)

```diff
-     let Be = null,
-       fe = null;
+     var pr = tr(3834),
+       sr = tr(3837),
+       Kr = tr(1595),
+       Cr = tr(1317),
+       br = tr(1239),
+       kr = tr(1423);
```

#### 11. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L64` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1230-L1231) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L64)

```diff
-         ...fe
+         collected: new Set(rr.collected),
+         ownedPacks: Lr
```

#### 12. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L68-L72` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1235-L1236) · [Before (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L68-L72)

```diff
-     function Qe(ee) {
-       var Me;
-       null !== (Me = Be) && void 0 !== Me && Me(ee) && (fe = {
-         ...ee
-       })
+     function Rr(rr, Lr, tr) {
+       return null !== rr && !(0, pr.f)(sr.e, Lr, tr, rr.collected, rr.ownedPacks)
```

#### 13. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L75-L81` → after: `L1239-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1239-L1243) · [Before (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L75-L81)

```diff
-     function Fe() {
-       return "undefined" === typeof location ? null : function(ee) {
-         const Me = new URLSearchParams(ee).get("renderDistanceMax");
-         if (null === Me || !/^\d{1,2}$/.test(Me)) return null;
-         const Pe = Number(Me);
-         return Pe >= 1 && Pe <= 64 ? Pe : null
-       }(location.search)
+     function Nr(rr, Lr) {
+       return Object.entries(Lr).some((Lr => {
+         let [tr, pr] = Lr;
+         return Rr(rr, tr, pr)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L84-L88` → after: `L1246-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1246-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1246-L1253) · [Before (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L84-L88)

```diff
-     function ge(ee, Me) {
-       return null === Me ? ee : {
-         horizontal: Math.min(ee.horizontal, Me),
-         vertical: ee.vertical
-       }
+     function yr(rr) {
+       let {
+         locked: Lr,
+         children: tr
+       } = rr;
+       return Lr ? (0, kr.jsx)(qr, {
+         children: tr
+       }) : tr
```

#### 15. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L91-L95` → after: `L1256-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1256-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1256-L1271) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L91-L95)

```diff
-     function Ue(ee, Me) {
-       return null === Me ? ee : ge(null !== ee && void 0 !== ee ? ee : {
-         horizontal: 1 / 0,
-         vertical: 1 / 0
-       }, Me)
+     function qr(rr) {
+       var Lr;
+       let {
+         children: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, Cr.z)(), {
+         userContext: sr
+       } = (0, br.b)(), Sr = null !== (Lr = sr.dailyDrop) && void 0 !== Lr && Lr.hidden ? pr("dailyDrop:lockedFromHidden") : pr("dailyDrop:lockedFrom");
+       return (0, kr.jsx)(Kr.i, {
+         tooltipInner: (0, kr.jsx)(kr.Fragment, {
+           children: Sr
+         }),
+         children: tr
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L98` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1274) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L98)

```diff
-   43756: (ee, Me, Pe) => {
+   36040: (rr, Lr, tr) => {
```

#### 17. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L100-L101` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1276) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L100-L101)

```diff
-       b: () => fe,
-       c: () => Ee
+       e: () => Cr
```

#### 18. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L103-L108` → after: `L1278-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1278-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1278-L1282) · [Before (L103-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L103-L108)

```diff
-     let Be = null;
- 
-     function fe(ee, Me) {
-       Be = {
-         conn: ee,
-         reason: Me
+     var pr = tr(2237),
+       sr = tr(1716);
+     const Kr = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 19. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L110` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1284-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1284-L1310) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L110)

```diff
-     }
+       save(rr, Lr) {
+         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
+         for (const [pr, sr] of Lr) this.pending.set(pr, sr);
+         if (null !== this.timer) return;
+         const tr = this.lastSentAt + 1100 - Date.now();
+         tr <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), tr), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(rr) {
+         const Lr = Array.from(this.pending, (rr => {
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L112-L115` → after: `L1312-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1312-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1312-L1319) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L112-L115)

```diff
-     function Ee(ee) {
-       var Me;
-       const Pe = (null === (Me = Be) || void 0 === Me ? void 0 : Me.conn) === ee ? Be.reason : null;
-       return Be = null, Pe
+     function Cr(rr, Lr) {
+       for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
+       if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
+       else
+         for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
+           XK: tr,
+           MK: sr
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L118` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1322) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L118)

```diff
-   38534: (ee, Me, Pe) => {
+   36042: (rr, Lr, tr) => {
```

#### 22. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L120-L123` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1324-L1331) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L120-L123)

```diff
-       d: () => Ue,
-       e: () => Fe,
-       h: () => Qe,
-       l: () => ge
+       b: () => yr,
+       c: () => Br,
+       g: () => Rr,
+       i: () => Zr,
+       k: () => Sr,
+       m: () => Nr,
+       n: () => ar,
+       r: () => qr
```

#### 23. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L125-L128` → after: `L1333-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1333-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1333-L1338) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L125-L128)

```diff
-     var Be = Pe(2277);
-     let fe = null,
-       Ee = 0;
-     const Ne = new Set;
+     var pr = tr(3293),
+       sr = tr(1773),
+       Kr = tr(3299),
+       Cr = tr(1781),
+       br = tr(36044),
+       kr = tr(1378);
```

#### 24. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L130-L131` → after: `L1340-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1340-L1341) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L130-L131)

```diff
-     function Qe() {
-       return fe
+     function Sr(rr, Lr, tr) {
+       return !(0, pr.s)(rr, Lr) && !(0, pr.y)(rr, Lr, tr)
```

#### 25. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L134-L135` → after: `L1344-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1344-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1344-L1348) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L134-L135)

```diff
-     function Fe() {
-       return Ee
+     function Rr(rr, Lr, tr, pr) {
+       return Object.entries(rr).filter((rr => {
+         let [sr, Kr] = rr;
+         return Lr[sr] !== Kr && !Sr(sr, Kr, tr) && !pr(sr, Kr)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L138-L140` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1351-L1352) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L138-L140)

```diff
-     function ge(ee) {
-       fe = ee, Ee++, (0, Be.c)();
-       for (const Me of Ne) Me()
+     function Nr(rr, Lr) {
+       return !(0, pr.v)(rr, Lr)
```

#### 27. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L144` → after: `L1356-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1356-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1356-L1366) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L144)

```diff
-       Ne.add(ee)
+       return Object.entries(rr).filter((rr => {
+         let [Lr, tr] = rr;
+         return !(0, pr.s)(Lr, tr)
+       }))
+     }
+ 
+     function qr(rr, Lr) {
+       return Nr(rr, Lr) && yr(rr).some((rr => {
+         let [tr, sr] = rr;
+         return (0, pr.y)(tr, sr, Lr)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L158` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1370) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L158)

```diff
-       Be = ee
+       return sr.j.find((Lr => (0, sr.c)(Lr) === rr))
```

#### 29. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L161` → after: `L1373-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L1373-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/245.js#L1373-L1414) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/245.js#L161)

```diff
-     function Ee() {
+     function ar(rr, Lr) {
+       return sr.o.includes(rr) && null === (0, pr.o)(rr, Lr)
+     }
+ 
+     function er(rr, Lr, tr) {
+       var sr;
+       if (!Sr(rr, Lr, tr)) return null;
+       const Cr = (0, Kr.j)(rr, Lr).cosmeticPack;
+       return ar(Cr, tr) ? Cr : null !== (sr = (0, pr.i)(rr, Lr).find((rr => ar(rr, tr)))) && void 0 !== sr ? sr : null
+     }
+ 
+     function Zr(rr, Lr, tr) {
+       const Kr = function(rr, Lr) {
+           for (const [sr, Kr] of Object.entries(Cr.b)) {
+             var tr;
+             if (!(0, br.e)(Kr.cosmetics, rr) || !Nr(Kr.cosmetics, Lr)) continue;
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   36312: (ee, Me, Pe) => {
+   36086: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L9` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L10-L14) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L9)

```diff
-     var Be = Pe(4704);
+     let pr = "/";
+ 
+     function sr(rr) {
+       pr = rr
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L12-L20` → after: `L17-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L17-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L17-L40) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L12-L20)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Me = new BroadcastChannel(Be.k);
-         Me.postMessage({
-           stored: ee
-         }), Me.close()
-       } catch {
-         return null
+       return pr
+     }
+     let Cr = !1;
+     async function br(rr, Lr) {
+       if (!Cr) {
+         Cr = !0;
+         try {
+           const [{
+             reloadBloxd: pr
+           }, {
+             NotificationProvider: sr
+           }] = await Promise.all([Promise.resolve().then((() => tr(1995))), Promise.resolve().then((() => tr(1583)))]);
+           if (!rr || !0 === await sr.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L22` → after: `L42-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L42-L65) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L22)

```diff
-       return ee
+     }
+   },
+   43523: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Rr,
+       g: () => Cr,
+       h: () => kr,
+       k: () => Kr,
+       l: () => br,
+       o: () => Sr
+     });
+     let pr = null,
+       sr = null;
+ 
+     function Kr(rr, Lr) {
+       return pr = rr, sr = null, br(Lr), () => {
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L26-L46` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L69-L71) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L26-L46)

```diff
-       const Me = "object" === typeof ee && null !== ee ? ee.stored : null;
-       return "string" === typeof Me ? Me : null
-     }
-   },
-   36310: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Ne,
-       g: () => fe,
-       i: () => Ee
-     });
-     var Be = Pe(4704);
-     async function fe(ee, Me, Pe) {
-       let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Ee = Ne(await ee.getItem(Be.f, Me));
-       if (null === Ee || fe()) return null;
-       const Qe = await ee.getItem(Be.g, Me);
- ... (5 more removed lines; see GitHub link above)
+       var Lr;
+       null !== (Lr = pr) && void 0 !== Lr && Lr(rr) && (sr = {
+         ...rr
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L50-L53` → after: `L75-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L75-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L75-L109) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L50-L53)

```diff
-     function Ee(ee) {
-       return (0, Be.t)() ? Promise.resolve(null) : fe(ee, !1, (ee => {
-         console.error("Error removing temporary texture pack: ", ee)
-       }), Be.t)
+     function kr() {
+       return "undefined" === typeof location ? null : function(rr) {
+         const Lr = new URLSearchParams(rr).get("renderDistanceMax");
+         if (null === Lr || !/^\d{1,2}$/.test(Lr)) return null;
+         const tr = Number(Lr);
+         return tr >= 1 && tr <= 64 ? tr : null
+       }(location.search)
+     }
+ 
+     function Sr(rr, Lr) {
+       return null === Lr ? rr : {
+         horizontal: Math.min(rr.horizontal, Lr),
+         vertical: rr.vertical
+       }
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L57-L59` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L113-L115) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L57-L59)

```diff
-       if ("object" !== typeof ee || null === ee) return null;
-       const Me = ee.metaData;
-       return "object" !== typeof Me || null === Me || "string" !== typeof Me.id ? null : ee
+       var Lr;
+       const tr = (null === (Lr = pr) || void 0 === Lr ? void 0 : Lr.conn) === rr ? pr.reason : null;
+       return pr = null, tr
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L62-L65` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L118) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L62-L65)

```diff
-   56322: (ee, Me, Pe) => {
-     function Be(ee) {
-       return null === ee.gameSource ? "player" : "customGame"
-     }
+   38235: (rr, Lr, tr) => {
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L72` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L125-L128) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L72)

```diff
-     const fe = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
+     var pr = tr(2252);
+     let sr = null,
+       Kr = 0;
+     const Cr = new Set;
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L74-L75` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L130-L135) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L74-L75)

```diff
-     function Ee(ee) {
-       return "" === ee || "string" === typeof ee && fe.test(ee)
+     function br() {
+       return sr
+     }
+ 
+     function kr() {
+       return Kr
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L79-L110` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L139-L140) · [Before (L79-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L79-L110)

```diff
-       return "object" === typeof ee && null !== ee && ("earth" === ee.type || Object.entries(ee).every((ee => {
-         let [Me, Pe] = ee;
-         return "type" === Me || Ee(Pe)
-       })))
-     }
-     const Qe = /(?:src|image|image-set|cross-fade)\(/i,
-       Fe = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       ge = /url\(/gi,
-       Ue = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
-       Ke = new Set([...Ue.map((ee => new URL(ee).origin)), "https://fonts.gstatic.com"]),
-       ke = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
- 
-     function ie(ee) {
-       var Me, Pe;
-       if (ee.includes("\\") || Qe.test(ee)) return !0;
-       const Be = [...ee.matchAll(Fe)];
- ... (16 more removed lines; see GitHub link above)
+       sr = rr, Kr++, (0, pr.e)();
+       for (const Lr of Cr) Lr()
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L114-L117` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L144-L158) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L114-L117)

```diff
-       var Me, Pe, Be, fe, Qe, Fe, ge;
-       const Ue = [...Object.values(null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {}), ...Object.values(null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {})],
-         Ke = [...Object.values(null !== (Be = null === (fe = ee.customCss) || void 0 === fe ? void 0 : fe.fontFaces) && void 0 !== Be ? Be : {}), ...Object.values(null !== (Qe = null === (Fe = ee.customCss) || void 0 === Fe ? void 0 : Fe.classStyles) && void 0 !== Qe ? Qe : {})]. … [truncated]
-       return !Ue.every(Ee) || !Object.values(null !== (ge = ee.skyBoxes) && void 0 !== ge ? ge : {}).every(Ne) || Ke.some((ee => "string" === typeof ee && ie(ee)))
+       Cr.add(rr)
+     }
+   },
+   43588: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Kr,
+       d: () => sr
+     });
+     let pr = {
+       fire: () => {},
+       close: () => {}
+     };
+ 
+     function sr(rr) {
+       pr = rr
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L120-L457` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/246.js#L161-L162) · [Before (L120-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/246.js#L120-L457)

```diff
-     function me(ee, Me) {
-       if (null === ee || "player" === Me || !de(ee)) return ee;
-       const Pe = {
-         ...ee
-       };
-       return ee.textureOverrides && (Pe.textureOverrides = Re(ee.textureOverrides, Ee, "texture")), ee.modelOverrides && (Pe.modelOverrides = Re(ee.modelOverrides, Ee, "model")), ee.skyBoxes && (Pe.skyBoxes = Re(ee.skyBoxes, Ne, "sky")), ee.customCss && (Pe.customCss = function(e … [truncated]
-         const Me = ee => Re(ee, (ee => "string" === typeof ee && !ie(ee)), "CSS"),
-           {
-             fontFaces: Pe,
-             classStyles: Be
-           } = Oe(ee) ? ee : {},
-           fe = {};
-         for (const [Ee, Ne] of Object.entries(Oe(Be) ? Be : {})) fe[Ee] = Me(Ne);
-         return {
-           fontFaces: (Array.isArray(Pe) ? Pe : []).map(Me),
-           classStyles: fe
- ... (322 more removed lines; see GitHub link above)
+     function Kr() {
+       return pr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L4-L9)

```diff
-   36315: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       packDisplayName: () => me,
-       packModelMessage: () => Oe,
-       packModelSummary: () => ue,
-       refusedPackModels: () => Re
+   36115: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => sr,
+       f: () => Kr
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L9-L13) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L11-L39)

```diff
-     var Be = Pe(36324),
-       fe = Pe(36331);
-     const Ee = "DRACO",
-       Ne = 0,
-       Qe = 1,
-       Fe = 0,
-       ge = 1,
-       Ue = 32768;
- 
-     function Ke(ee) {
-       const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
-       let Pe = 0;
-       const Be = () => {
-           if (Pe >= ee.byteLength) throw new RangeError("past the stream");
-           return ee[Pe++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var pr = tr(4815);
+ 
+     function sr() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L15-L18) · [Before (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L41-L91)

```diff
-         for (let ee = 0; ee < Ee.length; ee++)
-           if (Be() !== Ee.charCodeAt(ee)) return null;
-         const Me = Be(),
-           ke = Be(),
-           ie = Be(),
-           de = Be(),
-           me = Be() | Be() << 8;
-         if (2 !== Me) return null;
-         0 !== (me & Ue) && function(ee, Me, Pe) {
-           const Be = () => {
-               Me(Pe())
-             },
-             fe = () => {
-               let Pe = 1,
-                 fe = !0;
-               for (; Pe > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const Lr = new BroadcastChannel(pr.n);
+         Lr.postMessage({
+           stored: rr
+         }), Lr.close()
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L98-L100` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L145-L292) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L98-L100)

```diff
-       var Be, fe;
-       if (null === (Be = null === (fe = ee.extensionsUsed) || void 0 === fe ? void 0 : fe.includes("KHR_draco_mesh_compression")) || void 0 === Be || !Be) return null;
-       for (const me of null !== (Ee = ee.meshes) && void 0 !== Ee ? Ee : []) {
+       const pr = Object.entries(er(rr) ? rr : {}),
+         sr = pr.filter((rr => {
+           let [, tr] = rr;
+           return !Lr(tr)
+         }));
+       if (sr.length > 0) {
+         const rr = sr.map((rr => {
+           let [Lr] = rr;
+           return Lr
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${tr} files that name another site: ${rr.join(", ")}`)
+       }
+       return Object.fromEntries(pr.filter((rr => {
+         let [, tr] = rr;
+         return Lr(tr)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L102-L137` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L294-L306) · [Before (L102-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L102-L137)

```diff
-         for (const Be of me.primitives) {
-           var Ne, Qe, Fe, ge, Ue, ke;
-           const fe = null === (Ne = Be.extensions) || void 0 === Ne ? void 0 : Ne.KHR_draco_mesh_compression;
-           if ("object" !== typeof fe || null === fe) continue;
-           const Ee = null === (Qe = ee.bufferViews) || void 0 === Qe ? void 0 : Qe[fe.bufferView];
-           if (null === Me || void 0 === Ee) return ie;
-           const me = null !== (Fe = Ee.byteOffset) && void 0 !== Fe ? Fe : 0,
-             Oe = Ke(Me.subarray(me, me + Ee.byteLength));
-           if (null === Oe && !Pe) continue;
-           const Re = null !== (ge = ee.accessors) && void 0 !== ge ? ge : [],
-             ue = null === (Ue = Re[Be.attributes.POSITION]) || void 0 === Ue ? void 0 : Ue.count,
-             Ze = void 0 === Be.indices ? 0 : null === (ke = Re[Be.indices]) || void 0 === ke ? void 0 : ke.count;
-           if (null === Oe || void 0 === ue || void 0 === Ze || 3 * Oe.faces !== Ze || Oe.vertices > ue) return ie;
-           if (Pe && Oe.minor < 2) return de
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const pr = null === (tr = this.confirmGamePack) || void 0 === tr ? void 0 : tr.failed;
+         if (void 0 === pr) return !1;
+         try {
+           return await pr(rr, Lr)
+         } catch (Lr) {
+           return this.host.warn(`the texture pack failure prompt of ${rr} failed: the pack is skipped`, Lr), !1
+         }
+       }
+       async readPlayerPack() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== rr && this.ownAnnouncements.delete(rr)) return;
+         await this.ready;
+         const Lr = this.ownChanges;
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L139-L146` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L308-L413) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L139-L146)

```diff
-         if (Fe.startsWith("data:")) try {
-           const ee = new Uint8Array((0, fe.q)(Fe));
-           if (Me = (0, Be.d)(ee), null === Me) {
-             const {
-               json: Pe,
-               bin: Be
-             } = (0, fe.z)(ee);
-             Me = ke(Pe, Be, Ee)
+         try {
+           tr = await this.host.store.getItem(Cr.d, !0)
+         } catch (sr) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sr)
+         }
+         if (this.oB || this.ownChanges !== Lr) return;
+         const pr = Zr(tr);
+         (0, yr.c)(pr, this.playerPack) || (this.ownChanges++, this.setOwn(pr), this.onGamePack || this.change({
+           pack: pr,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L148-L161` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/247.js#L415-L457) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/247.js#L148-L161)

```diff
-         } catch {
-           Me = "is not a binary glTF 2.0 file"
-         } else Me = "loads data from outside the file";
-         Me && (Ne[Qe] = Me, Pe && console.warn(Oe(ee, Qe, Me)))
-       }
-       return Ne
-     }
- 
-     function ue(ee, Me) {
-       const Pe = Object.keys(Me);
-       if (0 === Pe.length) return null;
-       if (1 === Pe.length) return Oe(ee, Pe[0], Me[Pe[0]]);
-       const Be = Pe.map((ee => `"${ee}" ${Me[ee]}`)).join("; ");
-       return `Texture pack "${ee}": ${Pe.length} models were not loaded (${Be}). The default models are used instead.`
+         }
+       }
+     }
+     async function ar(rr, Lr, tr) {
+       const pr = (0, kr.e)(await tr.fetchPack(Lr));
+       if (null !== pr) return {
+         pack: pr,
+         key: Lr
+       };
+       const sr = await tr.packKey(rr);
+       if (null === sr) return null;
+       const Kr = (0, kr.e)(await tr.fetchPack(sr));
+       if (null === Kr) throw new Error(`no texture pack at ${sr}`);
+       return {
+         pack: Kr,
+         key: sr
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/248.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/248.js#L4-L8)

```diff
-   36324: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Je,
-       e: () => we,
-       i: () => oe
+   36123: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       packDisplayName: () => ar,
+       packModelMessage: () => er,
+       packModelSummary: () => vr,
+       refusedPackModels: () => Zr
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L10-L67` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/248.js#L11-L18) · [Before (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/248.js#L10-L67)

```diff
-     var Be = Pe(36331);
-     const fe = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
-       Ee = {
-         items: 1024,
-         perFile: 1024,
- ... (42 more removed lines; see GitHub link above)
+     var pr = tr(36132),
+       sr = tr(36139);
+     const Kr = "DRACO",
+       Cr = 0,
+       br = 1,
+       kr = 0,
+       Sr = 1,
+       Rr = 32768;
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L70-L116` → after: `L21-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/248.js#L21-L94) · [Before (L70-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/248.js#L70-L116)

```diff
-       return ee.toLocaleString("en-US")
-     }
- 
-     function Re(ee, Me, Pe) {
-       return ee > Me ? `has ${Oe(ee)} ${Pe} (the limit is ${Oe(Me)})` : null
-     }
- 
-     function ue(ee, Me) {
-       return Number.isInteger(ee) && ee >= 0 && ee < (null !== Me && void 0 !== Me ? Me : 0)
-     }
- 
-     function Ze(ee) {
-       return Number.isInteger(ee) && ee >= 0
-     }
- 
-     function Se(ee, Me) {
- ... (31 more removed lines; see GitHub link above)
+       const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+       let tr = 0;
+       const pr = () => {
+           if (tr >= rr.byteLength) throw new RangeError("past the stream");
+           return rr[tr++]
+         },
+         sr = () => {
+           if (tr + 4 > rr.byteLength) throw new RangeError("past the stream");
+           const pr = Lr.getUint32(tr, !0);
+           return tr += 4, pr
+         },
+         Nr = () => {
+           let rr = 0;
+           for (let Lr = 0; Lr < 35; Lr += 7) {
+             const tr = pr();
+             if (rr += (127 & tr) * 2 ** Lr, 0 === (128 & tr)) return rr
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L121-L124` → after: `L99-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L99-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/248.js#L99-L153) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/248.js#L121-L124)

```diff
-       const Ee = null === (Be = ee.bufferViews) || void 0 === Be ? void 0 : Be[Pe];
-       if (!Ee || !Me || 0 !== Ee.buffer) return null;
-       const Ne = null !== (fe = Ee.byteOffset) && void 0 !== fe ? fe : 0;
-       return !Ze(Ne) || !Ze(Ee.byteLength) || Ne + Ee.byteLength > Me.byteLength ? null : Me.subarray(Ne, Ne + Ee.byteLength)
+       if (null === (pr = null === (sr = rr.extensionsUsed) || void 0 === sr ? void 0 : sr.includes("KHR_draco_mesh_compression")) || void 0 === pr || !pr) return null;
+       for (const ar of null !== (Kr = rr.meshes) && void 0 !== Kr ? Kr : []) {
+         var Kr;
+         for (const pr of ar.primitives) {
+           var Cr, br, kr, Sr, Rr, yr;
+           const sr = null === (Cr = pr.extensions) || void 0 === Cr ? void 0 : Cr.KHR_draco_mesh_compression;
+           if ("object" !== typeof sr || null === sr) continue;
+           const Kr = null === (br = rr.bufferViews) || void 0 === br ? void 0 : br[sr.bufferView];
+           if (null === Lr || void 0 === Kr) return qr;
+           const ar = null !== (kr = Kr.byteOffset) && void 0 !== kr ? kr : 0,
+             er = Nr(Lr.subarray(ar, ar + Kr.byteLength));
+           if (null === er && !tr) continue;
+           const Zr = null !== (Sr = rr.accessors) && void 0 !== Sr ? Sr : [],
+             vr = null === (Rr = Zr[pr.attributes.POSITION]) || void 0 === Rr ? void 0 : Rr.count,
+             wr = void 0 === pr.indices ? 0 : null === (yr = Zr[pr.indices]) || void 0 === yr ? void 0 : yr.count;
+           if (null === er || void 0 === vr || void 0 === wr || 3 * er.faces !== wr || er.vertices > vr) return qr;
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L128-L139` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/248.js#L157-L161) · [Before (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/248.js#L128-L139)

```diff
-       var Pe, fe, Ee;
-       const Ne = Be.o[Me.type],
-         Qe = Be.b[Me.componentType];
-       if (!Ne || !Qe || !Number.isInteger(Me.count) || Me.count < 0) return !1;
-       if (void 0 === Me.bufferView) return !0;
-       const Fe = null === (Pe = ee.bufferViews) || void 0 === Pe ? void 0 : Pe[Me.bufferView],
-         ge = null !== (fe = Me.byteOffset) && void 0 !== fe ? fe : 0;
-       if (!Fe || !Ze(ge) || ge % Qe !== 0) return !1;
-       const Ue = Ne * Qe,
-         Ke = null !== (Ee = Fe.byteStride) && void 0 !== Ee ? Ee : Ue;
-       if (Ke < Ue) return !1;
-       return (0 === Me.count ? 0 : ge + Ke * (Me.count - 1) + Ue) <= Fe.byteLength
+       const tr = Object.keys(Lr);
+       if (0 === tr.length) return null;
+       if (1 === tr.length) return er(rr, tr[0], Lr[tr[0]]);
+       const pr = tr.map((rr => `"${rr}" ${Lr[rr]}`)).join("; ");
+       return `Texture pack "${rr}": ${tr.length} models were not loaded (${pr}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L15` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L4-L8) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L4-L15)

```diff
-   36333: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       animatedBlockTextures: () => Fe,
-       armourAtlasUrl: () => Ne,
-       averageColors: () => ge,
-       blockAtlasUrls: () => Ee,
-       blockAtlasWidth: () => Be,
-       buildHash: () => Ke,
-       builtTextureIndexFingerprint: () => Ue,
-       imagesPerAtlas: () => fe,
-       outputHash: () => ke,
-       rotatedBlockTextures: () => Qe
+   36132: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => ir,
+       c: () => Fr,
+       e: () => Yr
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L17-L20` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L10-L22) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L17-L20)

```diff
-     const Be = 8,
-       fe = [256, 256, 256, 256, 256, 256, 130],
-       Ee = [Pe(36341), Pe(36349), Pe(36351), Pe(36357), Pe(36365), Pe(36372), Pe(36374)],
-       Ne = Pe(36383),
+     var pr = tr(36139);
+     const sr = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L22-L305` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L24-L29) · [Before (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L22-L305)

```diff
-         "alloy_kiln_top[rot[1": Pe(36388),
-         "alloy_kiln_top[rot[2": Pe(36397),
-         "alloy_kiln_top[rot[3": Pe(36406),
-         "alloy_kiln_top[rot[4": Pe(36410),
-         "auto_bench_top[rot[1": Pe(36415),
-         "auto_bench_top[rot[2": Pe(36417),
-         "auto_bench_top[rot[3": Pe(36422),
-         "auto_bench_top[rot[4": Pe(36430),
-         "belt_tunnel_exit_top[rot[1": Pe(36433),
-         "belt_tunnel_exit_top[rot[2": Pe(36440),
-         "belt_tunnel_exit_top[rot[3": Pe(36442),
-         "belt_tunnel_exit_top[rot[4": Pe(36448),
-         "belt_tunnel_top[rot[1": Pe(36454),
-         "belt_tunnel_top[rot[2": Pe(36457),
-         "belt_tunnel_top[rot[3": Pe(36460),
-         "belt_tunnel_top[rot[4": Pe(36467),
- ... (268 more removed lines; see GitHub link above)
+         items: 1024,
+         perFile: 1024,
+         surfaces: 256,
+         few: 64,
+         bounds: 16,
+         attributeMembers: 32
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L308-L537` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L36-L39) · [Before (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L308-L537)

```diff
-         "Active Radar2": Pe(37932),
-         "Active Radar3": Pe(37937),
-         "Active Radar4": Pe(37945),
-         "Active Radar5": Pe(37953),
-         "Active Radar|meta|rot22": Pe(37932),
-         "Active Radar|meta|rot23": Pe(37937),
-         "Active Radar|meta|rot24": Pe(37945),
-         "Active Radar|meta|rot25": Pe(37953),
-         "Active Radar|meta|rot32": Pe(37932),
-         "Active Radar|meta|rot33": Pe(37937),
-         "Active Radar|meta|rot34": Pe(37945),
-         "Active Radar|meta|rot35": Pe(37953),
-         "Active Radar|meta|rot42": Pe(37932),
-         "Active Radar|meta|rot43": Pe(37937),
-         "Active Radar|meta|rot44": Pe(37945),
-         "Active Radar|meta|rot45": Pe(37953),
- ... (214 more removed lines; see GitHub link above)
+         POSITION: "VEC3",
+         NORMAL: "VEC3",
+         TEXCOORD_0: "VEC2",
+         COLOR_0: "VEC4"
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L540-L9875` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L42-L43) · [Before (L540-L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L540-L9875)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (9320 more removed lines; see GitHub link above)
+         type: "VEC2",
+         componentTypes: [5126, 5121, 5123]
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9877-L10950` → after: `L45-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L45-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/249.js#L45-L531) · [Before (L9877-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/249.js#L9877-L10950)

```diff
-       Ue = "fe6dab3",
-       Ke = "1b365b1a89ea0ebb746a6f606d0007b0867156d33a7b324bd2e062d1d8a28bbc",
-       ke = "ade9d9ab4331dd3de77654edb3a915a80c1fe73011e7565a2412db1764462002"
-   },
-   37932: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tWVsQrCQAyG+ziCqBR9J8FNF0FxFJ0ddHEsjoKbm+DsO1W+QsIlUlu5Q3RISf/+10v+JHfZbLEuscl0aUzwjMfpMSo3l3453ncqwwerCLABVkXPGBjfKgKrPAEsEYFAwsDCgDWLxjQbCfxyXnRVB3ww1QHA … [truncated]
-   },
-   37937: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42q1VvQrCMBDu4wiiUvSdBDddBMVRdHbQxbE4Cm5ugrPvFPkqF+7Say7EDNeQy0e/n6NptdrsHWqx3IqifoXH/DwQdXiM3e0z+wGARmPXjEShh7MWAHQIwJvSAVEKU2SSTROwbobta4mC9j4HNI73iTs9ay8S … [truncated]
-   },
-   37945: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tVVMQrCQBDMcwRRCfonwU4bQbEUrS20sQyWgp2dYO2fInMwy+4aL4YcosUcd5shmZ1MNtlssS6ByXRpwHqGZbzvlJtLvzw9RgHYoxYIYOOwKnoGqOFaIgKe6QmoBQKEaGFasHRR22YtYV50A3BrgGfxAcXt … [truncated]
-   },
-   37953: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDUlEQVR42q1VuwrCQBDM5wiiEvSfBDttBMVStLbQxjJYCnZ2grX/dDIHc9x7w+WKTcjusDszS+6aze6oEKv13gnmGzwev4U6vaZqeR05oQFAo3joJk4gh5oGAO0D0LU/IDtCJNlLpghA+203Nq35bXzAB8ld3q06P2c6 … [truncated]
-   },
- ... (1058 more removed lines; see GitHub link above)
+       yr = {
+         TANGENT: {
+           type: "VEC4",
+           componentTypes: [5126]
+         },
+         TEXCOORD_1: Nr,
+         TEXCOORD_2: Nr,
+         TEXCOORD_3: Nr,
+         TEXCOORD_4: Nr,
+         TEXCOORD_5: Nr
+       },
+       qr = new Set(pr.e.map((rr => {
+         let [Lr] = rr;
+         return Lr
+       }))),
+       Br = {
+ ... (471 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   38333: (ee, Me, Pe) => {
+   36146: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/250.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/250.js#L6)

```diff
-       WasmTextureWorker: () => ue
+       animatedBlockTextures: () => kr,
+       armourAtlasUrl: () => Cr,
+       averageColors: () => Sr,
+       blockAtlasUrls: () => Kr,
+       blockAtlasWidth: () => pr,
+       buildHash: () => Nr,
+       builtTextureIndexFingerprint: () => Rr,
+       imagesPerAtlas: () => sr,
+       outputHash: () => yr,
+       rotatedBlockTextures: () => br
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L326` → after: `L17-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L17-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/250.js#L17-L10950) · [Before (L8-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/250.js#L8-L326)

```diff
-     var Be = Pe(659),
-       fe = Pe(4643),
-       Ee = Pe(38338),
-       Ne = Pe.n(Ee);
- 
-     function Qe() {
-       return Ne()('(()=>{var ee={d:(Me,Pe)=>{for(var Be in Pe)ee.o(Pe,Be)&&!ee.o(Me,Be)&&Object.defineProperty(Me,Be,{enumerable:!0,get:Pe[Be]})},o:(ee,Me)=>Object.prototype.hasOwnProperty.call(ee,Me),r:ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e … [truncated]
-     }
-     var Fe = Pe(38341),
-       ge = Pe(4672),
-       Ue = Pe(4691),
-       Ke = Pe(4683),
-       ke = Pe(4647);
- 
-     function ie(ee) {
-       return "" === ee ? [] : ee.split("\0")
- ... (303 more removed lines; see GitHub link above)
+     const pr = 8,
+       sr = [256, 256, 256, 256, 256, 256, 130],
+       Kr = [tr(36152), tr(36159), tr(36161), tr(36165), tr(36172), tr(36179), tr(36182)],
+       Cr = tr(36186),
+       br = {
+         "alloy_kiln_top[rot[1": tr(36192),
+         "alloy_kiln_top[rot[2": tr(36200),
+         "alloy_kiln_top[rot[3": tr(36209),
+         "alloy_kiln_top[rot[4": tr(36212),
+         "auto_bench_top[rot[1": tr(36216),
+         "auto_bench_top[rot[2": tr(36220),
+         "auto_bench_top[rot[3": tr(36228),
+         "auto_bench_top[rot[4": tr(36231),
+         "belt_tunnel_exit_top[rot[1": tr(36240),
+         "belt_tunnel_exit_top[rot[2": tr(36245),
+         "belt_tunnel_exit_top[rot[3": tr(36250),
+ ... (10918 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L5-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L4-L11) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L5-L8)

```diff
-   42444: (ee, Me, Pe) => {
-     function Be() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   38042: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       WasmTextureWorker: () => vr
+     });
+     var pr = tr(663),
+       sr = tr(4753),
+       Kr = tr(38044),
+       Cr = tr.n(Kr);
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L10-L11` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L13-L14) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L10-L11)

```diff
-     function fe(ee) {
-       return ee instanceof Uint8Array && (!Be() || !Buffer.isBuffer(ee))
+     function br() {
+       return Cr()('(()=>{var rr={d:(Lr,tr)=>{for(var pr in tr)rr.o(tr,pr)&&!rr.o(Lr,pr)&&Object.defineProperty(Lr,pr,{enumerable:!0,get:tr[pr]})},o:(rr,Lr)=>Object.prototype.hasOwnProperty.call(rr,Lr),r:rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(r … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L15` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L23) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L15)

```diff
-       return ee instanceof ArrayBuffer
+       return "" === rr ? [] : rr.split("\0")
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L19-L44` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L27-L28) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L19-L44)

```diff
-       return !!Be() && Buffer.isBuffer(ee)
-     }
-     var Qe = Pe(42453).e,
-       Fe = Pe(42457).d,
-       ge = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Me.c = function(ee) {
-       if (!fe(ee) && !Ee(ee) && !Ne(ee)) throw new TypeError(ge);
-       var Me = !1,
-         Pe = !1;
-       fe(ee) ? Me = !0 : Ee(ee) && (Pe = !0, ee = new Uint8Array(ee));
-       var Be, Qe, Ue, Ke = new Fe(ee),
-         ke = Ke.maxCompressedLength();
-       if (Me ? (Be = new Uint8Array(ke), Ue = Ke.compressToBuffer(Be)) : Pe ? (Be = new ArrayBuffer(ke), Qe = new Uint8Array(Be), Ue = Ke.compressToBuffer(Qe)) : (Be = Buffer.alloc(ke), Ue = Ke.compressToBuffer(Be)), !Be.slice) {
-         var ie = new Uint8Array(Array.prototype.slice.call(Be, 0, Ue));
-         if (Me) return ie;
-         if (Pe) return ie.buffer;
- ... (10 more removed lines; see GitHub link above)
+       if ("" !== rr)
+         for (const Lr of rr.split("\n")) console.error(Lr)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L48-L57` → after: `L32-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L32-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L32-L72) · [Before (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L48-L57)

```diff
-       return ee[Me] + (ee[Me + 1] << 8) + (ee[Me + 2] << 16) + (ee[Me + 3] << 24)
-     }
- 
-     function Ee(ee, Me, Pe) {
-       return ee[Me] === ee[Pe] && ee[Me + 1] === ee[Pe + 1] && ee[Me + 2] === ee[Pe + 2] && ee[Me + 3] === ee[Pe + 3]
-     }
- 
-     function Ne(ee, Me, Pe, Be, fe) {
-       return Pe <= 60 ? (Be[fe] = Pe - 1 << 2, fe += 1) : Pe < 256 ? (Be[fe] = 240, Be[fe + 1] = Pe - 1, fe += 2) : (Be[fe] = 244, Be[fe + 1] = Pe - 1 & 255, Be[fe + 2] = Pe - 1 >>> 8, fe += 3),
-         function(ee, Me, Pe, Be, fe) {
+       return async function(rr, Lr) {
+         const tr = Object.keys(rr),
+           pr = [],
+           sr = new Map,
+           Kr = new Uint32Array(tr.length);
+         for (const [Cr, br] of tr.entries()) {
+           const {
+             url: Lr
+           } = rr[br];
+           sr.has(Lr) || (sr.set(Lr, pr.length), pr.push(Lr)), Kr[Cr] = sr.get(Lr)
+         }
+         return {
+           sources: await Lr(pr),
+           names: tr.join("\0"),
+           sourceOfName: Kr
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L59-L60` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L74-L76) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L59-L60)

```diff
-           for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
-         }(ee, Me, Be, fe, Pe), fe + Pe
+           return (0, yr.h)(null !== (Lr = tr.get(rr)) && void 0 !== Lr ? Lr : rr)
+         })))
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L63-L64` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L79-L81) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L63-L64)

```diff
-     function Qe(ee, Me, Pe, Be) {
-       return Be < 12 && Pe < 2048 ? (ee[Me] = 1 + (Be - 4 << 2) + (Pe >>> 8 << 5), ee[Me + 1] = 255 & Pe, Me + 2) : (ee[Me] = 2 + (Be - 1 << 2), ee[Me + 1] = 255 & Pe, ee[Me + 2] = Pe >>> 8, Me + 3)
+     function er(rr, Lr) {
+       const tr = Rr.o.from(rr, Lr ? Rr.m.Optional : Rr.m.Error);
+       return tr.code !== Rr.m.Fetch && tr.code !== Rr.m.Error && (0, Sr.d)(tr.message), tr
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L67-L69` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L84-L85) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L67-L69)

```diff
-     function Fe(ee, Me, Pe, Be) {
-       for (; Be >= 68;) Me = Qe(ee, Me, Pe, 64), Be -= 64;
-       return Be > 64 && (Me = Qe(ee, Me, Pe, 60), Be -= 60), Qe(ee, Me, Pe, Be)
+     function Zr(rr) {
+       return rr.message ? new Error(`the texture worker failed: ${rr.message}`) : new Rr.o(Rr.m.Load, "the texture worker failed to start")
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L71-L98` → after: `L87-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L87-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L87-L192) · [Before (L71-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L71-L98)

```diff
- 
-     function ge(ee, Me, Qe, ge, Ue) {
-       for (var Ke = 1; 1 << Ke <= Qe && Ke <= 14;) Ke += 1;
-       var ke = 32 - (Ke -= 1);
-       "undefined" === typeof Pe[Ke] && (Pe[Ke] = new Uint16Array(1 << Ke));
-       var ie, de = Pe[Ke];
-       for (ie = 0; ie < de.length; ie++) de[ie] = 0;
-       var me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = Me + Qe,
-         ne = Me,
-         Ae = Me,
-         ae = !0;
-       if (Qe >= 15)
-         for (me = ve - 15, Re = Be(fe(ee, Me += 1), ke); ae;) {
-           Se = 32, ue = Me;
-           do {
-             if (Oe = Re, re = Se >>> 5, Se += 1, ue = (Me = ue) + re, Me > me) {
- ... (12 more removed lines; see GitHub link above)
+     class vr {
+       constructor(rr) {
+         this.worker = rr, this.failure = void 0, this.abandonStep = null, rr.addEventListener("error", (rr => {
+           rr.preventDefault(), this.failure ??= Zr(rr)
+         }))
+       }
+       static async generateRequired(rr, Lr, tr, Kr) {
+         let Cr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Rr.d,
+           Sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const yr = (0, kr.n)();
+         if (null !== yr) throw er(new Rr.o(Rr.m.Load, yr), !1);
+         let qr;
+         const Zr = new AbortController;
+         try {
+           qr = new vr(function() {
+             try {
+ ... (90 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L100-L103` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L194-L202) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L100-L103)

```diff
-             de[Be(fe(ee, Me - 1), ke)] = Me - 1 - ne, Ze = ne + de[be = Be(fe(ee, Me), ke)], de[be] = Me - ne
-           } while (Ee(ee, Me, Ze));
-           if (!ae) break;
-           Re = Be(fe(ee, Me += 1), ke)
+             return tr
+           }(cr, lr.imagesPerAtlas.length)), Br(ur), {
+             assets: lr,
+             layerCap: fr,
+             worker: qr
+           }
+         } catch (xr) {
+           var wr;
+           throw Zr.abort(), null === (wr = qr) || void 0 === wr || wr.terminate(), er(xr, !1)
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L105` → after: `L204-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L204-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L204-L279) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L105)

```diff
-       return Ae < ve && (Ue = Ne(ee, Ae, ve - Ae, ge, Ue)), Ue
+       }
+       async generateOptional() {
+         let rr;
+         try {
+           rr = await this.request({
+             type: "optional"
+           }, [])
+         } catch (Lr) {
+           throw er(Lr, !0)
+         } finally {
+           this.terminate()
+         }
+         return Br(rr.warnings),
+           function(rr) {
+             let {
+               blocks: Lr,
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L108-L109` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L282-L283) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L108-L109)

```diff
-     function Ue(ee) {
-       this.array = ee
+     function wr(rr, Lr) {
+       return Lr > 0 ? `${rr}, its module's memory ${Math.round(Lr/2**20)} MiB` : rr
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L128-L134` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L286-L294) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L128-L134)

```diff
-   42453: (ee, Me) => {
-     var Pe = [0, 255, 65535, 16777215, 4294967295];
- 
-     function Be(ee, Me, Pe, Be, fe) {
-       var Ee;
-       for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
-     }
+   38066: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => pr,
+       g: () => sr,
+       j: () => Kr,
+       m: () => Cr
+     });
+     const pr = 1024,
+       sr = 1024 * pr;
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L136-L138` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L296-L297) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L136-L138)

```diff
-     function fe(ee, Me, Pe, Be) {
-       var fe;
-       for (fe = 0; fe < Be; fe++) ee[Me + fe] = ee[Me - Pe + fe]
+     function Kr(rr) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, rr / sr)))
```

#### 15. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L142` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L301) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L142)

```diff
-       this.array = ee, this.pos = 0
+       return (rr / sr).toFixed(1)
```

#### 16. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L178` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/251.js#L304) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/251.js#L178)

```diff
-   38338: ee => {
+   38044: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/252.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/252.js#L4-L10)

```diff
-   43987: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       default: () => Ee
-     });
-     var Be = Pe(38338),
-       fe = Pe.n(Be);
- 
+   42233: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/252.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/252.js#L12)

```diff
-       return fe()('/*! For license information please see replayMoments.worker.86922ebe.worker.js.LICENSE.txt */\n(()=>{var ee={9:(ee,Me,Pe)=>{var Be=Pe(14),fe=Pe(28);ee.exports={Protocol:Be.Service,assemble:Be.assembleProtocol},fe.copyOwnProperties(Be,ee.exports)},14:(ee,Me,Pe)= … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function sr(rr) {
+       return rr instanceof Uint8Array && (!pr() || !Buffer.isBuffer(rr))
+     }
+ 
+     function Kr(rr) {
+       return rr instanceof ArrayBuffer
+     }
+ 
+     function Cr(rr) {
+       return !!pr() && Buffer.isBuffer(rr)
+     }
+     var br = tr(42236).b,
+       kr = tr(42244).d,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/252.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/252.js#L15)

```diff
-   38338: ee => {
+   38044: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   55180: (ee, Me, Pe) => {
+   43794: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/253.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/253.js#L6-L7)

```diff
-       loadGlbAsset: () => nM,
-       loadGlbTree: () => vM
+       default: () => Kr
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L9-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/253.js#L8) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/253.js#L9-L21)

```diff
-     var Be = Pe(40391),
-       fe = Pe(151),
-       Ee = Pe(1372);
- 
-     function Ne(ee) {
-       return (0, fe.isDiscordClient)() ? `https://${Ee.b.discordDomain}/${ee.href}` : ee.href
-     }
-     const Qe = {
-       scriptUrl: Ne(new Pe.U(Pe(55186))),
-       wasmBinaryUrl: Ne(new Pe.U(Pe(55191)))
-     };
-     var Fe = Pe(2614),
-       ge = Pe(38338),
+     var pr = tr(38044),
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L25-L1031` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/253.js#L12) · [Before (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/253.js#L25-L1031)

```diff
-       return Ue()('(()=>{class ee extends Error{}function Me(Me,Pe){const Be=Me._malloc(Pe);if(0===Be)throw new ee(`Draco: the decoder\'s heap refused ${Pe} bytes`);return Be}function Pe(Pe,Be,fe,Ee){let Ne=null,Qe=null,Fe=null;try{Ne=new Pe.Decoder,Qe=new Pe.DecoderBuffer,Qe.Ini … [truncated]
-     }
-     var ke = Pe(105),
-       ie = Pe(5351),
-       de = Pe(322);
-     const me = 2;
-     const Oe = 1e3;
-     let Re = null,
-       ue = null;
-     const Ze = [],
-       Se = [];
-     let re = 0;
-     const Ie = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
- ... (991 more removed lines; see GitHub link above)
+       return sr()('/*! For license information please see replayMoments.worker.acb17cbf.worker.js.LICENSE.txt */\n(()=>{var rr={13:(rr,Lr,tr)=>{var pr=tr(18),sr=tr(38);rr.exports={Protocol:pr.Service,assemble:pr.assembleProtocol},sr.copyOwnProperties(pr,rr.exports)},18:(rr,Lr,tr) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1059` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/253.js#L15) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/253.js#L1059)

```diff
-   38338: ee => {
+   38044: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/254.js#L4)

```diff
-   55193: (ee, Me, Pe) => {
+   54804: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/254.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/254.js#L6)

```diff
-       default: () => Ee
+       loadGlbAsset: () => uL,
+       loadGlbTree: () => fL
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L8` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/254.js#L9-L21) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/254.js#L8)

```diff
-     var Be = Pe(38338),
+     var pr = tr(40150),
+       sr = tr(144),
+       Kr = tr(1338);
+ 
+     function Cr(rr) {
+       return (0, sr.isDiscordClient)() ? `https://${Kr.e.discordDomain}/${rr.href}` : rr.href
+     }
+     const br = {
+       scriptUrl: Cr(new tr.U(tr(54812))),
+       wasmBinaryUrl: Cr(new tr.U(tr(54819)))
+     };
+     var kr = tr(2627),
+       Sr = tr(38044),
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L12` → after: `L25-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/254.js#L25-L1031) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/254.js#L12)

```diff
-       return fe()('/*! For license information please see 1zrnn8.procGen.worker.f145697f.worker.js.LICENSE.txt */\n(()=>{var ee={58:ee=>{const Me="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Pe=()=>Me.now(),Be=ee=>ee===1/0||(ee= … [truncated]
+       return Rr()('(()=>{class rr extends Error{}function Lr(Lr,tr){const pr=Lr._malloc(tr);if(0===pr)throw new rr(`Draco: the decoder\'s heap refused ${tr} bytes`);return pr}function tr(tr,pr,sr,Kr){let Cr=null,br=null,kr=null;try{Cr=new tr.Decoder,br=new tr.DecoderBuffer,br.Ini … [truncated]
+     }
+     var yr = tr(107),
+       qr = tr(5491),
+       Br = tr(346);
+     const ar = 2;
+     const er = 1e3;
+     let Zr = null,
+       vr = null;
+     const wr = [],
+       xr = [];
+     let jr = 0;
+     const gr = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+ ... (991 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L15` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/254.js#L1059) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/254.js#L15)

```diff
-   38338: ee => {
+   38044: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   55209: (ee, Me, Pe) => {
+   54824: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/255.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/255.js#L8)

```diff
-     var Be = Pe(38338),
+     var pr = tr(38044),
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/255.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/255.js#L12)

```diff
-       return fe()('(()=>{var ee={19:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/bloxd_wasm_bg.b9879a362853ff1babb3.wasm"},26:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/bloxd_wasm_textures_bg.8525c5462c6e511efbc4.wasm"},10:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/zstdDecodeWorker … [truncated]
+       return sr()('/*! For license information please see 31brog.procGen.worker.247433c5.worker.js.LICENSE.txt */\n(()=>{var rr={71:rr=>{const Lr="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,tr=()=>Lr.now(),pr=rr=>rr===1/0||(rr= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/255.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/255.js#L15)

```diff
-   38338: ee => {
+   38044: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L4-L21)

```diff
-   38433: (ee, Me, Pe) => {
-     function Be(ee, Me, Pe) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Me).getContext("2d", Pe);
-       const Be = document.createElement("canvas");
-       return Be.width = ee, Be.height = Me, Be.getContext("2d", Pe)
-     }
- 
-     function fe(ee, Me) {
-       return ee.getContext("2d", Me)
-     }
-     Pe.d(Me, {
-       d: () => fe,
-       f: () => Be
-     })
-   },
-   38688: (ee, Me, Pe) => {
- ... (2 more removed lines; see GitHub link above)
+   54836: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => Kr
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L23-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L8-L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L23-L26)

```diff
-     const Be = 1 << 20,
-       fe = 1 << 21,
-       Ee = 1024,
-       Ne = 2048;
+     var pr = tr(38044),
+       sr = tr.n(pr);
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L28-L32` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L11-L12) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L28-L32)

```diff
-     function Qe(ee, Me, Pe) {
-       const Qe = ee + Be,
-         Fe = Me + Ee,
-         ge = Pe + Be;
-       return Qe < 0 || Qe >= fe || ge < 0 || ge >= fe || Fe < 0 || Fe >= Ne ? -1 : (Qe * fe + ge) * Ne + Fe
+     function Kr() {
+       return sr()('(()=>{var rr={13:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/zstdDecodeWorker.f27b262d2c7b93185a99.js"},19:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/bloxd_wasm_bg.a46d9a4e4b2529242879.wasm"},27:(rr,Lr,tr)=>{rr.exports=tr.p+"static/media/bloxd_wasm_textures_bg.a … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L35-L363` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L15-L18) · [Before (L35-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L35-L363)

```diff
-   38680: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Be,
-       f: () => Ne,
-       g: () => fe,
-       i: () => Ee,
-       l: () => Ue,
-       n: () => ge,
-       r: () => Fe,
-       t: () => Qe
-     });
-     Pe(4057);
-     Pe(38688);
- 
-     function Be(ee) {}
- 
- ... (313 more removed lines; see GitHub link above)
+   38044: rr => {
+     rr.exports = function(rr, Lr, tr, pr) {
+       var sr = self || window;
+       try {
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L365-L440` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L20) · [Before (L365-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L365-L440)

```diff
-           const Me = (Ke ? Be.Y.Draws : 0) | (Ee ? Be.Y.NetAll : 0) | (De ? Be.Y.StopForSends : 0);
-           ke = (0, de.f)((() => {
-             let Pe = this.core.frame(ee, me, Qe.cursor, ue, Me, Ze);
-             for (; Pe === Be.dd && De;) {
-               var fe;
-               if (re ??= null === (fe = this.gameHost) || void 0 === fe ? void 0 : fe.takeFault(), void 0 === re && !this.takeSends(De)) return Be.F.Fatal;
-               Pe = this.core.NR()
-             }
-             return Pe
-           }))
-         } catch (xe) {
-           Ie = {
-             error: xe
-           }
-         }
-         re ??= null === (Pe = this.gameHost) || void 0 === Pe ? void 0 : Pe.takeFault();
- ... (60 more removed lines; see GitHub link above)
+           var Kr;
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L442-L443` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L22) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L442-L443)

```diff
-             var Pe, Be;
-             null === (Pe = (Be = this.handlers).onEnvEvent) || void 0 === Pe || Pe.call(Be, Ee)
+             Kr = new sr.Blob([rr])
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L445-L718` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L24) · [Before (L445-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L445-L718)

```diff
-             return this.crashOn(Ae, fe), !1
-           }
-         }
-         return !this.stopped
-       }
-       setEventWalker(ee) {
-         this.eventWalker = ee
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ee
-         } = this.rings;
-         try {
-           const Me = this.unsentUiPrefs;
-           Me && ee.writeRecord(Be.mb.UiPrefs, 0, Me.nametagCutDistance, 0, (0, Be.te)(Me)) && (this.unsentUiPrefs = null);
- ... (258 more removed lines; see GitHub link above)
+             (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L720-L727` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L26-L29) · [Before (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L720-L727)

```diff
-           Ue = ee + (0, Be.ne)(Fe)
-         }
-         return Ee
-       }
-       takeSends(ee) {
-         this.atSendsStop = !0;
-         try {
-           ee()
+           var Cr = sr.URL || sr.webkitURL,
+             br = Cr.createObjectURL(Kr),
+             kr = new sr[Lr](br, tr);
+           return Cr.revokeObjectURL(br), kr
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L729-L731` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L31) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L729-L731)

```diff
-           this.crashOn(we, Me)
-         } finally {
-           this.atSendsStop = !1
+           return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L733-L815` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/256.js#L33-L35) · [Before (L733-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/256.js#L733-L815)

```diff
-         return !this.stopped
-       }
-       forEachNetOut(ee) {
-         this.forEachOut(Ie, "net-out", Be.eb.NetOutPtr, Be.eb.NetOutLen, Be.Ob, 0, ((Me, Pe, fe, Ee) => {
-           const Ne = (0, Be.ge)(Pe);
-           Ne === Be.Sb.Frame ? ee((0, Be.ee)(Pe), fe) : this.crash(Ie, `net-out record at ${Ee} is kind ${Ne}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(ee) {
-         this.forEachOut(De, "worker-out", Be.eb.WorkerOutPtr, Be.eb.WorkerOutLen, Be.ud, 4, ((Me, Pe, fe, Ee) => {
-           const Ne = 255 & Me,
-             Qe = Ne === Be.Pd.Init ? this.initOf(fe, Ee) : fe;
-           null !== Qe && ee(Ne, Me >>> 8 & 16777215, Qe)
-         }))
-       }
-       initOf(ee, Me) {
- ... (67 more removed lines; see GitHub link above)
+       } catch (Sr) {
+         if (!pr) throw Error("Inline worker is not supported");
+         return new sr[Lr](pr, tr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4-L10` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/257.js#L4-L21) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/257.js#L4-L10)

```diff
-   38405: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Qe,
-       ITEM_SPRITES: () => Ee,
-       ITEM_SPRITES_WITHOUT_FILE: () => Ne,
-       ITEM_SPRITE_RUNS: () => fe,
-       MAX_SPRITE_ITEM_ID: () => Be
+   38138: (rr, Lr, tr) => {
+     function pr(rr, Lr, tr) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Lr).getContext("2d", tr);
+       const pr = document.createElement("canvas");
+       return pr.width = rr, pr.height = Lr, pr.getContext("2d", tr)
+     }
+ 
+     function sr(rr, Lr) {
+       return rr.getContext("2d", Lr)
+     }
+     tr.d(Lr, {
+       d: () => sr,
+       g: () => pr
+     })
+   },
+   38389: (rr, Lr, tr) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L12-L16` → after: `L23-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L23-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/257.js#L23-L988) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/257.js#L12-L16)

```diff
-     const Be = 10117,
-       fe = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Ee = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Ne = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Qe = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const pr = 1 << 20,
+       sr = 1 << 21,
+       Kr = 1024,
+       Cr = 2048;
+ 
+     function br(rr, Lr, tr) {
+       const br = rr + pr,
+         kr = Lr + Kr,
+         Sr = tr + pr;
+       return br < 0 || br >= sr || Sr < 0 || Sr >= sr || kr < 0 || kr >= Cr ? -1 : (br * sr + Sr) * Cr + kr
+     }
+   },
+   38385: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => pr,
+       e: () => Cr,
+ ... (950 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L901` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/258.js#L4-L16) · [Before (L4-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/258.js#L4-L901)

```diff
-   43789: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Ne,
-       h: () => Ee
-     });
-     var Be = Pe(2535),
-       fe = Pe(1211);
- 
-     function Ee(ee, Me) {
-       return null !== ee.gameSource && (0, Be.l)(Me, ee.gameSource)
-     }
- 
-     function Ne(ee, Me) {
-       if (null === ee.gameSource || "" === ee.gameSource || null === Me) return !0;
-       const Pe = (0, fe.m)(Me) ? (0, fe.s)(Me) : null;
-       return null !== Pe && Ee(ee, Pe)
- ... (882 more removed lines; see GitHub link above)
+   38116: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       ITEM_FILES_WITHOUT_SPRITE: () => br,
+       ITEM_SPRITES: () => Kr,
+       ITEM_SPRITES_WITHOUT_FILE: () => Cr,
+       ITEM_SPRITE_RUNS: () => sr,
+       MAX_SPRITE_ITEM_ID: () => pr
+     });
+     const pr = 10117,
+       sr = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Kr = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Cr = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       br = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   42422: (ee, Me, Pe) => {
+   43579: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L6-L7)

```diff
-       d: () => Be,
-       h: () => fe
+       c: () => Cr,
+       f: () => Kr
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L9-L14` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L9-L19) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L9-L14)

```diff
-     const Be = "The world isn't loaded, so no blocks can be seen.",
-       fe = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41683: (ee, Me, Pe) => {
-     function Be(ee) {
-       return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
+     var pr = tr(2531),
+       sr = tr(1190);
+ 
+     function Kr(rr, Lr) {
+       return null !== rr.gameSource && (0, pr.l)(Lr, rr.gameSource)
+     }
+ 
+     function Cr(rr, Lr) {
+       if (null === rr.gameSource || "" === rr.gameSource || null === Lr) return !0;
+       const tr = (0, sr.g)(Lr) ? (0, sr.m)(Lr) : null;
+       return null !== tr && Kr(rr, tr)
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L20)

```diff
-   39265: (ee, Me, Pe) => {
+   43551: (rr, Lr, tr) => {
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L22-L23` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L24) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L22-L23)

```diff
-       b: () => fe,
-       e: () => Be
+       d: () => br
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L25-L30` → after: `L26-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L26-L40) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L25-L30)

```diff
-     const Be = 3,
-       fe = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     var pr = tr(663),
+       sr = tr(43555),
+       Kr = tr(38473);
+     async function Cr(rr) {
+       const Lr = await (0, sr.i)({
+         Helmet: tr(40201),
+         Chestplate: tr(40203),
+         Gauntlets: tr(40219),
+         Leggings: tr(40212),
+         Boots: tr(40217)
+       } [pr.d[rr]]);
+       try {
+         return (0, Kr.q)(Lr)
+       } finally {
+         Lr.close()
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L43-L45` → after: `L43-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L43-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L43-L92) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L43-L45)

```diff
- 
-     function Ee(ee, Me) {
-       return Be(ee, Me)
+     const br = new class {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr,
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.m;
+         this.decode = rr, this.register = Lr, this.decoded = new Map
+       }
+       warm() {
+         for (let rr = 0; rr < pr.d.length; rr++) this.part(rr).catch((Lr => {
+           console.warn(`The grayscale armour ${pr.d[rr]} image didn't decode ahead of use`, Lr)
+         }))
+       }
+       async load(rr, Lr) {
+         const {
+           width: tr,
+           height: Kr,
+           pixels: Cr
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L48` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L95) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L48)

```diff
-   43599: (ee, Me, Pe) => {
+   43544: (rr, Lr, tr) => {
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L50` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L97) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L50)

```diff
-       e: () => me,
+       c: () => Cr,
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L53` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L100-L101) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L53)

```diff
-       l: () => Oe
+       m: () => Nr,
+       p: () => ar
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L55-L61` → after: `L103-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L103-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L103-L127) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L55-L61)

```diff
-     var Be = Pe(26),
-       fe = Pe(43607),
-       Ee = Pe(38712),
-       Ne = Pe(43609),
-       Qe = Pe(43593),
-       Fe = Pe(43611),
-       ge = Pe(43622);
+     var pr = tr(38463),
+       sr = tr(43551),
+       Kr = tr(43555);
+     const Cr = 396,
+       br = 1,
+       kr = 2,
+       Sr = 3,
+       Rr = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L64-L66` → after: `L130-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L130-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L130-L299) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L64-L66)

```diff
-       var Me, Pe;
-       const Be = (0, Ee.e)();
-       return Be ? null === (Me = (0, fe.b)(Be.api, ee[0], ee[1], ee[2])) || void 0 === Me || null === (Pe = Me.persisted) || void 0 === Pe ? void 0 : Pe.shared : void 0
+       const Lr = (0, pr.m)();
+       Lr.catch((() => {}));
+       let sr = null;
+       return {
+         glbUrl: rr,
+         lifeformAtlasUrl: async rr => (await Lr).lifeformAtlasUrl(rr),
+         armourAtlasUrl: async () => (await tr.e(250).then((() => tr(36146)))).armourAtlasUrl,
+         capeUrl: async rr => (await Lr).capeUrl(rr),
+         attachmentImageUrl: async rr => (await Lr).attachmentImageUrl(rr),
+         blockImageUrl: async rr => (await Lr).blockImageUrl(rr),
+         groupAtlasUrl: async rr => (await Lr).groupAtlasUrl(rr),
+         particleTextureUrl: async rr => (await Lr).particleTextureUrl(rr),
+         particleItemUrl: async rr => (sr ??= tr.e(48).then((() => tr(55903))).catch((rr => {
+           throw sr = null, rr
+         })), (await sr).particleItemUrl(rr))
+       }
+ ... (154 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L70` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L303-L308) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L70)

```diff
-       return `${ee[0]},${ee[1]},${ee[2]}`
+       let {
+         kind: Lr,
+         index: tr,
+         word: pr
+       } = rr;
+       return `${Lr}:${tr}:${pr}`
```

#### 14. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L76` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L311-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L311-L314) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L76)

```diff
-     function me() {
+     function vr(rr, Lr) {
+       if (null === rr) throw new Kr.e("fetch", `no URL for image ${Zr(Lr)}`, {
+         cause: null
+       });
```

#### 15. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L80-L98` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L318-L322) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L80-L98)

```diff
-     function Oe(ee) {
-       const Me = null !== ie && ie.key === Ke(ee.pos) ? ie.type : null;
-       if (null === Me) return ee;
-       let Pe = null;
-       if ("Iron" === Me) {
-         const {
-           cachedPasskey: Me,
-           ...Be
-         } = Re(ee.pos);
-         Pe = {
-           iQ: null !== Me && void 0 !== Me ? Me : [0, 0, 0, 0],
-           ...Be
-         }
-       }
-       return {
-         ...ee,
- ... (3 more removed lines; see GitHub link above)
+     function wr(rr, Lr, tr) {
+       var pr, sr, Kr;
+       const Cr = new Uint8Array(16),
+         br = new DataView(Cr.buffer);
+       return br.setUint8(0, rr.kind), br.setUint8(1, rr.index), br.setUint8(2, Lr), br.setUint32(4, rr.word, !0), br.setUint32(8, null !== (pr = null === tr || void 0 === tr ? void 0 : tr.id) && void 0 !== pr ? pr : 0, !0), br.setUint16(12, Math.min(null !== (sr = null === tr ||  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L102-L204` → after: `L329-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L329-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L329-L336) · [Before (L102-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L102-L204)

```diff
-       const Me = Ue(ee),
-         Pe = null === Me || void 0 === Me ? void 0 : Me.ownerDbId,
-         Be = function(ee) {
-           var Me;
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ue(ee);
-           const Be = Ke(ee),
-             fe = ke.get(Be);
-           return fe ? fe.lastOpened < (null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.passkeyLastUpdated) && void 0 !== Me ? Me : 0) ? (ke.delete(Be), null) : [...fe.iQ] : null
-         }(ee, Me);
-       return void 0 === Pe ? {
-         cachedPasskey: Be
-       } : {
-         ownerDbId: Pe,
-         cachedPasskey: Be
-       }
-     }(0, ge.j)(Ne.b, (ee => {
- ... (87 more removed lines; see GitHub link above)
+       var Lr;
+       const tr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+       if (rr.byteLength < 20 || tr.getUint32(0, !0) !== xr || tr.getUint32(16, !0) !== jr) return [];
+       let pr, sr = 20 + tr.getUint32(12, !0);
+       try {
+         pr = JSON.parse((new TextDecoder).decode(rr.subarray(20, sr)))
+       } catch {
+         return []
```

#### 17. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L207` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L352) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L207)

```diff
-   43627: (ee, Me, Pe) => {
+   43563: (rr, Lr, tr) => {
```

#### 18. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L209` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L354) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L209)

```diff
-       b: () => Fe,
+       e: () => Rr,
```

#### 19. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L211` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L356-L357) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L211)

```diff
-       j: () => Qe
+       i: () => Nr,
+       m: () => Cr
```

#### 20. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L213-L215` → after: `L359-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L359-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L359-L437) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L213-L215)

```diff
-     var Be = Pe(43585),
-       fe = Pe(5934),
-       Ee = Pe(38712);
+     var pr = tr(43544),
+       sr = tr(38463);
+     const Kr = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(rr) {
+         this.change((() => {
+           this.page = rr
+         }))
+       }
+       setSessionFiles(rr) {
+         const Lr = void 0 !== this.session && void 0 === rr;
+ ... (63 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L218-L220` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L440) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L218-L220)

```diff
-       var ee;
-       const Me = null === (ee = (0, Ee.e)()) || void 0 === ee ? void 0 : ee.api.localId;
-       return void 0 === Me || Me === Be.Tc ? null : String(Me)
+       return (0, sr.m)().catch((() => null))
```

#### 22. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L223-L231` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L443-L444) · [Before (L223-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L223-L231)

```diff
-     function Qe(ee) {
-       const Me = (0, Ee.e)();
-       if (null !== Me) return ee(Me);
-       let Pe = null;
-       const Be = (0, fe.o)((() => {
-         const Me = (0, Ee.e)();
-         null !== Me && null === Pe && (Be(), Pe = ee(Me))
-       }));
-       return () => {
+     function kr(rr, Lr, tr) {
+       return Sr(rr, (async () => {
```

#### 23. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L233` → after: `L446-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L446-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L446-L456) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L233)

```diff
-         Be(), null === (ee = Pe) || void 0 === ee || ee()
+         const tr = await br(),
+           pr = null === tr ? null : Lr(tr),
+           sr = null !== (rr = null === pr || void 0 === pr ? void 0 : pr.slice(pr.lastIndexOf("/") + 1)) && void 0 !== rr ? rr : null;
+         return "Player_Atlas" === sr ? null : sr
+       }), tr)
+     }
+     async function Sr(rr, Lr, tr) {
+       if (null !== rr) {
+         const tr = await Lr(),
+           pr = null === tr ? null : rr.textureUrl(tr);
+         if (null !== pr) return pr
```

#### 24. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L237-L251` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L462-L473) · [Before (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L237-L251)

```diff
-     function Fe(ee, Me, Pe) {
-       return {
-         current: () => {
-           const Pe = (0, Ee.e)();
-           return null === Pe ? Me : ee(Pe)()
-         },
-         watch: Me => Qe((Be => {
-           const fe = ee(Be);
-           let Ee = fe();
-           return Me(Ee), Pe((() => {
-             const ee = fe();
-             ee !== Ee && (Ee = ee, Me(ee))
-           }))
-         }))
-       }
+     function Nr(rr) {
+       const Lr = [pr.j.ArmourAtlas, pr.j.LifeformAtlas, pr.j.GroupAtlas, pr.j.BlockImage, pr.j.Particle];
+       rr.reload(Lr, (rr => {
+         switch (rr.kind) {
+           case pr.j.Particle:
+             return rr.index === pr.m.Item;
+           case pr.j.LifeformAtlas:
+             return rr.word !== Rr;
+           default:
+             return !0
+         }
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L254` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L476) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L254)

```diff
-   43625: (ee, Me, Pe) => {
+   43490: (rr, Lr, tr) => {
```

#### 26. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L256` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L478-L481) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L256)

```diff
-       b: () => ge
+       b: () => pr,
+       c: () => br,
+       e: () => sr,
+       f: () => Kr
```

#### 27. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L258-L260` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L483) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L258-L260)

```diff
-     var Be = Pe(38712),
-       fe = Pe(43627),
-       Ee = Pe(43634);
+     const pr = 1e3;
```

#### 28. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L263-L264` → after: `L486-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L486-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L486-L492) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L263-L264)

```diff
-       var ee, Me;
-       return null !== (ee = null === (Me = (0, Be.e)()) || void 0 === Me ? void 0 : Me.itemBridgeSources) && void 0 !== ee ? ee : Ee.c
+       kr((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function Kr() {
+       return new Promise((() => {}))
```

#### 29. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L268-L274` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L496-L498) · [Before (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L268-L274)

```diff
-       return {
-         current: () => Ne().states[ee].current(),
-         watch: Me => (0, fe.j)((Pe => {
-           const Be = Pe.itemBridgeSources.states[ee];
-           return Me(Be.current()), Be.watch(Me)
-         }))
-       }
+       kr((() => {
+         window.location.replace(rr(window.location.href))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L278-L280` → after: `L502-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L502-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L502-L509) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L278-L280)

```diff
-       return {
-         watch: Me => (0, fe.j)((Pe => Pe.itemBridgeSources.events[ee].watch(Me)))
-       }
+       Promise.resolve().then((() => tr(120))).then((Lr => {
+         let {
+           currentUrl: tr
+         } = Lr;
+         Cr((() => tr.mergeSearchParamsInto(rr)))
+       }), (() => {
+         Cr((() => rr))
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L282-L313` → after: `L511-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L511-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L511-L525) · [Before (L282-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L282-L313)

```diff
-     const ge = {
-       states: {
-         inventory: Qe("inventory"),
-         hotbar: Qe("hotbar"),
-         crafting: Qe("crafting"),
-         heldItemAim: Qe("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: Fe("hotbarSlotRequested"),
-         hotbarScrolled: Fe("hotbarScrolled"),
-         numberKeyPressed: Fe("numberKeyPressed"),
-         inventoryDropRequested: Fe("inventoryDropRequested"),
-         chestToggled: Fe("chestToggled"),
-         chestRefreshed: Fe("chestRefreshed"),
-         inventorySynced: Fe("inventorySynced"),
-         enchantingTableOpened: Fe("enchantingTableOpened")
- ... (16 more removed lines; see GitHub link above)
+ 
+     function kr(rr) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => tr(1995))).then((Lr => {
+         let {
+           prepareForUnloadWithoutConfirmation: tr
+         } = Lr;
+         try {
+           tr()
+         } catch (pr) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pr), window.onbeforeunload = null
+         }
+         rr()
+       }), (() => {
+         window.onbeforeunload = null, rr()
+       })) : rr()
```

#### 32. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L316` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L528) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L316)

```diff
-   43634: (ee, Me, Pe) => {
+   43466: (rr, Lr, tr) => {
```

#### 33. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L318` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L530-L531) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L318)

```diff
-       c: () => Fe
+       b: () => kr,
+       e: () => Sr
```

#### 34. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L320-L327` → after: `L533-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L533-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L533-L545) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L320-L327)

```diff
-     var Be = Pe(42422),
-       fe = Pe(39265);
- 
-     function Ee(ee) {
-       return {
-         current: () => ee,
-         watch: () => () => {}
-       }
+     var pr = tr(38103),
+       sr = tr(43447),
+       Kr = tr(5491),
+       Cr = tr(346),
+       br = tr(38308);
+     async function kr(rr, Lr) {
+       return await Promise.all([(0, Kr.k)(void 0, !0), (0, Cr.l)()]), (0, pr.m)(rr, sr.c, {
+         ...Lr,
+         memoryMaximumBytes: (0, br.l)()
+       })
+     }
+     async function Sr() {
+       return await (0, Kr.k)(void 0, !0), (0, pr.p)((0, br.l)())
```

#### 35. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L563` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L548) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L563)

```diff
-   43587: (ee, Me, Pe) => {
+   38125: (rr, Lr, tr) => {
```

#### 36. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L569` → after: `L553-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L553-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L553-L557) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L569)

```diff
-       l: () => re
+       l: () => Nr,
+       p: () => Zr,
+       q: () => Br,
+       t: () => ar,
+       w: () => yr
```

#### 37. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L571-L584` → after: `L559-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L559-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L559-L565) · [Before (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L571-L584)

```diff
-     var Be = Pe(41829),
-       fe = Pe(1394),
-       Ee = Pe(2293),
-       Ne = Pe(2300),
-       Qe = Pe(4737),
-       Fe = Pe(39273),
-       ge = Pe(1551),
-       Ue = Pe(38712),
-       Ke = Pe(5964),
-       ke = Pe(3501),
-       ie = Pe(43593),
-       de = Pe(43599),
-       me = Pe(43625);
-     let Oe = null;
+     const pr = 30,
+       sr = 4;
+     let Kr = 0,
+       Cr = !1,
+       br = !1,
+       kr = Number.NEGATIVE_INFINITY,
+       Sr = [];
```

#### 38. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L586-L596` → after: `L567-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L567-L572) · [Before (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L586-L596)

```diff
-     function Re(ee) {
-       const Me = new Map,
-         Pe = Pe => {
-           if ("string" !== typeof Pe) return;
-           let Be = Me.get(Pe);
-           return void 0 === Be && (Be = ee(Pe), void 0 !== Be && Me.set(Pe, Be)), Be
-         };
-       return new Proxy({}, {
-         get: (ee, Me) => Pe(Me),
-         has: (ee, Me) => void 0 !== Pe(Me)
-       })
+     function Rr() {
+       0 === Kr && (Cr = !1, br = !1), Kr++;
+       let rr = !1;
+       return () => {
+         rr || (rr = !0, Kr--)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L600-L601` → after: `L576-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L576-L580) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L600-L601)

```diff
-       const Me = (0, Qe.e)(ee);
-       return void 0 !== Me && (0, Qe.h)(Me) === ee
+       rr && (br = !0)
+     }
+ 
+     function yr() {
+       return br
```

#### 40. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L621-L622` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L585) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L621-L622)

```diff
-     }));
-     const Se = (0, Ne.g)("DisplayName", "Description");
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L625` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L588) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L625)

```diff
-       return Boolean(Ee.e.get("useInventory") && Ee.e.get("useFullInventory"))
+       return Kr > 0
```

#### 42. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L627-L743` → after: `L590-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L590-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L590-L608) · [Before (L627-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L627-L743)

```diff
-     let Ie = null;
-     const De = {
-         inventory: function() {
-           const ee = me.b.states.inventory;
-           let Me = null;
-           const Pe = ee => {
-             var Pe;
-             return null === ee.chest ? ee : ((null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.from) === ee && Me.chestVersion === (0, de.e)() || (Me = {
-               from: ee,
-               chestVersion: (0, de.e)(),
-               view: {
-                 ...ee,
-                 chest: (0, de.l)(ee.chest)
-               }
-             }), Me.view)
-           };
- ... (101 more removed lines; see GitHub link above)
+ 
+     function ar(rr) {
+       return !(Kr > 0 && (Cr || rr - kr < 1e3 / pr - sr)) && (kr = rr, !0)
+     }
+ 
+     function er(rr) {
+       return Sr.push(rr), () => {
+         Sr = Sr.filter((Lr => Lr !== rr))
+       }
+     }
+ 
+     function Zr() {
+       if (0 === Sr.length) return;
+       const rr = Sr;
+       Sr = [];
+       for (const tr of rr) try {
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L746` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L612) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L746)

```diff
-   38676: (ee, Me, Pe) => {
+   43496: (rr, Lr, tr) => {
```

#### 44. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L748-L749` → after: `L614-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L614-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L614-L616) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L748-L749)

```diff
-       d: () => Be,
-       g: () => Ue,
+       c: () => gr,
+       f: () => yr,
+       h: () => wr,
```

#### 45. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L751-L752` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L618) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L751-L752)

```diff
-       m: () => fe,
-       o: () => Qe,
+       l: () => xr,
```

#### 46. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L755-L758` → after: `L621-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L621-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L621-L641) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L755-L758)

```diff
-     class Be extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var pr = tr(174),
+       sr = tr(26),
+       Kr = tr(33),
+       Cr = tr(4295),
+       br = tr(1437),
+       kr = tr(35855),
+       Sr = tr(314),
+       Rr = tr(107),
+       Nr = tr(170);
+ 
+     function yr() {
+       var rr;
+       const Lr = (0, Cr.I)(),
+         tr = function(rr, Lr) {
+           return {
+             sampleCount: rr.antiAliasing ? 4 : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L761-L762` → after: `L648-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L648-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L648-L657) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L761-L762)

```diff
-     function fe(ee) {
-       return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
+     function Zr() {
+       for (const rr of ar) rr()
+     }
+ 
+     function vr() {
+       if (null === qr) {
+         const rr = document.createElement("div");
+         rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, qr = new Cr.c(rr, Zr)
+       }
+       return qr
```

#### 48. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L767-L768` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L661-L663) · [Before (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L767-L768)

```diff
-       var Me;
-       return ee instanceof WebAssembly.RuntimeError || ee instanceof Be || fe(ee) && Ee.test(null !== (Me = ee.stack) && void 0 !== Me ? Me : "")
+       const Lr = (0, Cr.k)(),
+         [tr, pr] = vr().size(Lr);
+       return (0, Cr.g)(tr, pr, Lr, rr.n)
```

#### 49. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L771-L773` → after: `L666-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L666-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L666-L672) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L771-L773)

```diff
-     function Qe(ee, Me) {
-       if (Ne(ee)) throw ee;
-       console.error(Me, ee)
+     function xr(rr) {
+       var Lr, tr, pr, sr;
+       const Kr = (0, Cr.k)(),
+         [kr, Sr] = vr().size(Kr);
+       if (kr <= 0 || Sr <= 0) return null;
+       const Rr = (0, Cr.g)(kr, Sr, Kr, yr().n);
+       return (0, Cr.f)(rr, Rr), rr.style.left = `${null!==(Lr=null===(tr=er)||void 0===tr?void 0:tr.rect.left)&&void 0!==Lr?Lr:0}px`, rr.style.top = `${null!==(pr=null===(sr=er)||void 0===sr?void 0:sr.rect.top)&&void 0!==pr?pr:0}px`, (0, br.ab)(rr.style, er), Rr
```

#### 50. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L776-L777` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L675-L676) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L776-L777)

```diff
-     function Fe(ee, Me, Pe, fe, Ee) {
-       if (Me % fe !== 0 || Me + Pe > ee.byteLength) throw new Be(`${Ee}: ${Pe} bytes at ${Me}, ${fe}-aligned, outside ${ee.byteLength} bytes of memory`)
+     function jr(rr) {
+       er = rr, vr(), (0, br.X)(Br.style, rr, ""), Zr()
```

#### 51. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L780-L781` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L679-L680) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L780-L781)

```diff
-     function ge(ee, Me, Pe, Be, fe) {
-       return 0 === Pe ? null : (Fe(Me, Pe, Be * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, fe), new ee(Me, Pe, Be))
+     function gr(rr, Lr) {
+       rr.style.imageRendering = (0, Cr.M)(Lr.pixelated)
```

#### 52. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L784-L785` → after: `L683-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L683-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L683-L691) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L784-L785)

```diff
-     function Ue(ee, Me, Pe, Be, fe) {
-       return 0 === Me ? null : (Fe(ee, Me, Pe, Be, fe), new DataView(ee, Me, Pe))
+     function cr(rr, Lr) {
+       const tr = (0, Kr.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+           gr(rr, yr()), Lr()
+         })),
+         pr = (0, kr.A)(Lr),
+         sr = (0, Sr.p)(Lr);
+       return vr(), ar.add(Lr), () => {
+         tr(), pr(), sr(), ar.delete(Lr)
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L788` → after: `L694-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L694-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L694-L745) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L788)

```diff
-   38712: (ee, Me, Pe) => {
+   43572: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Kr
+     });
+     var pr = tr(43579),
+       sr = tr(43563);
+     const Kr = new class {
+       constructor(rr) {
+         this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(rr) {
+         if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Lr = this.inGame();
+ ... (36 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L793` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L748) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L793)

```diff
-       g: () => Oe,
+       h: () => ar,
```

#### 55. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L795-L798` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L750-L752) · [Before (L795-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L795-L798)

```diff
-       j: () => ie,
-       k: () => Ue,
-       o: () => Ke,
-       s: () => de
+       l: () => xr,
+       m: () => wr,
+       n: () => jr
```

#### 56. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L801-L804` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L759-L760) · [Before (L801-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L801-L804)

```diff
-       constructor(ee) {
-         super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
-           cause: ee
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
+       constructor(rr, Lr, tr) {
+         super(`${"fetch"===rr?"fetching":"decoding"} ${Lr} failed`, tr), this.stage = rr, this.source = Lr, this.name = "ShellImageError"
```

#### 57. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L807-L813` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L763-L769) · [Before (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L807-L813)

```diff
-     let fe = null,
-       Ee = null,
-       Ne = null;
-     const Qe = [];
-     let Fe = null;
- 
-     function ge(ee, Me) {
+     async function kr(rr) {
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
+         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Rr(await Sr(rr, Lr), "string" === typeof rr ? rr : null, tr)
+     }
+     async function Sr(rr, Lr) {
+       if ("string" !== typeof rr) return rr;
```

#### 58. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L815` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L771) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L815)

```diff
-         ee(Me)
+         return await Lr(rr)
```

#### 59. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L817` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L773-L775) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L817)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Pe)
+         throw new br("fetch", rr, {
+           cause: tr
+         })
```

#### 60. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L820-L822` → after: `L778-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L778-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L778-L792) · [Before (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L820-L822)

```diff
- 
-     function Ue() {
-       return Fe
+     async function Rr(rr, Lr, tr) {
+       try {
+         const Lr = new Blob([rr.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(Lr, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: tr
+         })
+       } catch (pr) {
+         throw new br("decode", null !== Lr && void 0 !== Lr ? Lr : `${rr.byteLength} bytes`, {
+           cause: pr
+         })
+       }
```

#### 61. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L826` → after: `L800-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L800-L805) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L826)

```diff
-       Qe.push(ee), null !== Fe && ge(ee, Fe)
+       var Lr;
+       if (Nr = rr, null !== rr) {
+         null === (Lr = rr.rCr) || void 0 === Lr || Lr.call(rr, vr);
+         for (const [Lr, tr] of yr) er(rr, Lr, tr);
+         yr.clear()
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L829-L844` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L808-L809) · [Before (L829-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L829-L844)

```diff
-     function ke(ee) {
-       return fe ??= Promise.all([Pe.e(89), Pe.e(119), Pe.e(92), Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(256), Pe.e(136), Pe.e(98), Pe.e(319), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(190), Pe.e(222), Pe.e(224), Pe.e(292), Pe.e(137), Pe.e(110), Pe.e(73)]).then((() => … [truncated]
-         Me.loadAudio(ee), Fe = Me;
-         for (const ee of Qe) ge(ee, Me);
-         return Me
-       })).catch((ee => {
-         throw fe = null, ee
-       })), fe
-     }
-     async function ie(ee, Me) {
-       try {
-         const Pe = await ke(ee);
-         await Pe.loadClientGame(Me)
-       } catch (Pe) {
-         throw new Be(Pe)
-       }
+     function er(rr, Lr, tr) {
+       Br.has(Lr) && void 0 !== rr.sCr ? rr.sCr(Lr, tr) : rr.LCr(Lr, tr)
```

#### 63. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L848-L851` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L813) · [Before (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L848-L851)

```diff
-       Ee = {
-         running: ee,
-         shell: Me
-       }
+       Nr ? er(Nr, rr, Lr) : yr.set(rr, Lr)
```

#### 64. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L854-L855` → after: `L816-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L816-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L816-L829) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L854-L855)

```diff
-     function me() {
-       return Ne
+     function vr(rr) {
+       const Lr = Br.get(rr);
+       void 0 === Lr || Lr.decoding || (Lr.decoding = !0, Rr(Lr.bytes, Lr.url, Lr.orientation).then((tr => {
+         Lr.decoding = !1, Br.get(rr) === Lr ? (Lr.failures = 0, Zr(rr, tr)) : tr.close()
+       }), (tr => {
+         Lr.decoding = !1, Lr.failures++, 1 === Lr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, tr), setTimeout((() => {
+           vr(rr)
+         }), Math.min(Kr * 2 ** (Lr.failures - 1), Cr))
+       })))
+     }
+ 
+     function wr(rr) {
+       const Lr = qr++;
+       return Zr(Lr, rr), Lr
```

#### 65. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L858-L866` → after: `L832-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L832-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L832-L853) · [Before (L858-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L858-L866)

```diff
-       const Me = Ee;
-       if ((null === Me || void 0 === Me ? void 0 : Me.running) !== ee) throw new Error("the core's session has ended");
-       const Pe = await ke(Me.shell.audio).catch((ee => {
-         throw new Be(ee)
-       }));
-       if (null !== Ne) return Ne;
-       if (Ee !== Me || ee.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (Ne = Pe.startGameHost(ee, Me.shell), null === Ne) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return Ne
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
+         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
+         Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Cr = "string" === typeof rr ? rr : null,
+         br = await Sr(rr, Lr),
+         kr = await Rr(br, Cr, tr),
+         {
+           width: Nr,
+           height: yr
+         } = kr,
+         ar = qr++;
+       return Kr && Nr * yr * 4 >= sr && Br.set(ar, {
+         bytes: br.slice(),
+         url: Cr,
+         orientation: tr,
+         decoding: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L869-L870` → after: `L856-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L856-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/259.js#L856-L900) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/259.js#L869-L870)

```diff
-     function Re() {
-       null !== Ne && (null !== Fe ? Fe.endGameHost(Ne) : Ne.closeGame()), Ne = null, Ee = null
+     function jr(rr) {
+       var Lr;
+       Br.delete(rr);
+       const tr = yr.get(rr);
+       if (tr) return tr.close(), void yr.delete(rr);
+       null === (Lr = Nr) || void 0 === Lr || Lr.KCr(rr)
+     }
+   },
+   43462: (rr, Lr, tr) => {
+     rr.exports = tr.p + "static/media/bloxd_wasm_models_bg.dad78c9774691eaa2d35.wasm"
+   },
+   43454: (rr, Lr, tr) => {
+     rr.exports = tr.p + "static/media/bloxd_wasm_workers_bg.112633cd7cdf091dfa47.wasm"
+   },
+   40217: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   55274: (ee, Me, Pe) => {
+   42214: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L6-L9)

```diff
-       d: () => Oe,
-       g: () => Qe,
-       h: () => Ne,
-       j: () => ge
+       b: () => pr,
+       e: () => sr
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L11-L33` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L9-L14) · [Before (L11-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L11-L33)

```diff
-     var Be = Pe(39666),
-       fe = Pe(41314),
-       Ee = Pe(41309);
- 
-     function Ne(ee, Me, Pe, Be) {
-       const fe = Ee.r;
-       Me.fill(0), ee.gravity.toArray(Me, fe.gravity), ee.colorDead.toArray(Me, fe.colorDead), Pe[fe.ramp] = ee.useRampGradients ? 1 : 0;
-       const Ne = ee.getColorGradients(),
-         Qe = ke(ee, Ne, "colour", Be);
-       Pe[fe.colorCount] = Qe;
-       for (let Ee = 0; Ee < Qe; Ee++) {
-         var Fe;
-         const ee = Ne[ie(Ne, Ee)];
-         Me[fe.colorPositions + Ee] = ee.gradient, ee.color1.toArray(Me, fe.color1 + 4 * Ee), (null !== (Fe = ee.color2) && void 0 !== Fe ? Fe : ee.color1).toArray(Me, fe.color2 + 4 * Ee)
-       }
-       const ge = ee.getVelocityGradients(),
- ... (7 more removed lines; see GitHub link above)
+     const pr = "The world isn't loaded, so no blocks can be seen.",
+       sr = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41445: (rr, Lr, tr) => {
+     function pr(rr) {
+       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L35-L39` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L16-L30) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L35-L39)

```diff
- 
-     function Qe() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * Ee.h)
+     tr.d(Lr, {
+       d: () => pr
+     })
+   },
+   38957: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => sr,
+       c: () => pr
+     });
+     const pr = 3,
+       sr = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L41-L42` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L32-L38) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L41-L42)

```diff
-     }
-     const Fe = [];
+   },
+   38962: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Kr,
+       f: () => sr
+     });
+     let pr = () => null;
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L44-L49` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L40-L41) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L44-L49)

```diff
-     function ge(ee, Me) {
-       return Ue(ee, Fe), !Re(Fe, Me.key) && (Me.key.length = 0, Me.key.push(...Fe), Me.key.length > 0 && function(ee, Me) {
-         for (let Pe = 0; Pe < Ee.h; Pe++) fe.i.GetCurrentGradient(Pe / Ee.h, ee, ((ee, Me, Pe) => {
-           Be.Color3.LerpToRef(ee.color, Me.color, Pe, Ke)
-         })), Me[4 * Pe] = 255 * Ke.r, Me[4 * Pe + 1] = 255 * Ke.g, Me[4 * Pe + 2] = 255 * Ke.b, Me[4 * Pe + 3] = 255
-       }(ee.getRampGradients(), Me.texels), !0)
+     function sr(rr) {
+       pr = rr
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L53-L58` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L45) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L53-L58)

```diff
-       Me.length = 0;
-       const Pe = ee.useRampGradients ? ee.getRampGradients() : null;
-       if (null !== Pe && void 0 !== Pe && Pe.length) {
-         Me.push(Pe.length);
-         for (const ee of Pe) Me.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
-       }
+       return pr(rr, Lr)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L60` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L47-L61) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L60)

```diff
-     const Ke = new Be.Color3;
+   },
+   43371: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => ar,
+       h: () => wr,
+       j: () => vr,
+       n: () => er
+     });
+     var pr = tr(33),
+       sr = tr(43374),
+       Kr = tr(38416),
+       Cr = tr(43378),
+       br = tr(43366),
+       kr = tr(43381),
+       Sr = tr(43399);
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L62-L63` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L63-L66) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L62-L63)

```diff
-     function ke(ee, Me, Pe, Be) {
-       return Me ? Me.length > Ee.b ? (Be(`particleStops:${Pe}`, `GPU particles use the first 2 and last ${Ee.b-2} of more than ${Ee.b} ${Pe} gradient stops (${ee.name})`), Ee.b) : Me.length : 0
+     function Rr(rr) {
+       var Lr, tr;
+       const pr = (0, Kr.g)();
+       return pr ? null === (Lr = (0, sr.b)(pr.api, rr[0], rr[1], rr[2])) || void 0 === Lr || null === (tr = Lr.persisted) || void 0 === tr ? void 0 : tr.shared : void 0
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L66-L67` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L69-L70) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L66-L67)

```diff
-     function ie(ee, Me) {
-       return Me < 2 || ee.length <= Ee.b ? Me : ee.length - Ee.b + Me
+     function Nr(rr) {
+       return `${rr[0]},${rr[1]},${rr[2]}`
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L69-L70` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L72-L74) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L69-L70)

```diff
-     const de = new Float32Array(Ee.l),
-       me = new Uint32Array(de.buffer);
+     const yr = new Map;
+     let qr = null,
+       Br = 0;
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L72-L73` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L76-L77) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L72-L73)

```diff
-     function Oe(ee, Me, Pe) {
-       return Ne(ee, de, me, Pe), Me && Re(me, Me) ? null : me.slice()
+     function ar() {
+       return Br
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L76-L80` → after: `L80-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L80-L98) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L76-L80)

```diff
-     function Re(ee, Me) {
-       if (ee.length !== Me.length) return !1;
-       for (let Pe = 0; Pe < ee.length; Pe++)
-         if (ee[Pe] !== Me[Pe]) return !1;
-       return !0
+     function er(rr) {
+       const Lr = null !== qr && qr.key === Nr(rr.pos) ? qr.type : null;
+       if (null === Lr) return rr;
+       let tr = null;
+       if ("Iron" === Lr) {
+         const {
+           cachedPasskey: Lr,
+           ...pr
+         } = Zr(rr.pos);
+         tr = {
+           lb: null !== Lr && void 0 !== Lr ? Lr : [0, 0, 0, 0],
+           ...pr
+         }
+       }
+       return {
+         ...rr,
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L83` → after: `L101-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L101-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L101-L217) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L83)

```diff
-     function ue(ee, Me, Pe) {
+     function Zr(rr) {
+       const Lr = Rr(rr),
+         tr = null === Lr || void 0 === Lr ? void 0 : Lr.ownerDbId,
+         pr = function(rr) {
+           var Lr;
+           let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr);
+           const pr = Nr(rr),
+             sr = yr.get(pr);
+           return sr ? sr.lastOpened < (null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.passkeyLastUpdated) && void 0 !== Lr ? Lr : 0) ? (yr.delete(pr), null) : [...sr.lb] : null
+         }(rr, Lr);
+       return void 0 === tr ? {
+         cachedPasskey: pr
+       } : {
+         ownerDbId: tr,
+         cachedPasskey: pr
+       }
+ ... (101 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L85` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L219-L220) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L85)

```diff
-       ee[Me] = Pe.gradient, ee[Me + 1] = Pe.factor1, ee[Me + 2] = null !== (Be = Pe.factor2) && void 0 !== Be ? Be : Pe.factor1
+       const Lr = null === (rr = (0, Kr.g)()) || void 0 === rr ? void 0 : rr.api.localId;
+       return void 0 === Lr || Lr === pr.bd ? null : String(Lr)
```

#### 16. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L87-L96` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L222-L229) · [Before (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L87-L96)

```diff
-   },
-   43944: (ee, Me, Pe) => {
-     function Be(ee, Me, Pe) {
-       const Be = Me * Me * 4,
-         fe = ee[0].layers,
-         Ee = fe * (ee.length - 1) + ee[ee.length - 1].layers,
-         Ne = new Uint8Array(Ee * Be);
-       ee.forEach(((Me, Pe) => {
-         const Ee = Pe + 1 < ee.length ? Math.min(Me.layers, fe) : Me.layers;
-         Ne.set(new Uint8Array(Me.pixels.buffer, Me.pixels.byteOffset, Ee * Be), Pe * fe * Be)
+ 
+     function br(rr) {
+       const Lr = (0, Kr.g)();
+       if (null !== Lr) return rr(Lr);
+       let tr = null;
+       const pr = (0, sr.w)((() => {
+         const Lr = (0, Kr.g)();
+         null !== Lr && null === tr && (pr(), tr = rr(Lr))
```

#### 17. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L98-L109` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L231-L233) · [Before (L98-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L98-L109)

```diff
-       const Qe = Math.max(1, Math.min(Ee, Pe || Ee));
-       if (Qe === Ee) return [{
-         pixels: Ne,
-         layers: Ee
-       }];
-       const Fe = [];
-       for (let ge = 0; ge < Ee; ge += Qe) {
-         const ee = Math.min(Ee, ge + Qe);
-         Fe.push({
-           pixels: Ne.slice(ge * Be, ee * Be),
-           layers: ee - ge
-         })
+       return () => {
+         var rr;
+         pr(), null === (rr = tr) || void 0 === rr || rr()
```

#### 18. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L120-L141` → after: `L238-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L238-L250) · [Before (L120-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L120-L141)

```diff
-       var Be, Ee;
-       const Ne = null !== (Be = fe.get(ee)) && void 0 !== Be ? Be : new Map;
-       fe.set(ee, Ne);
-       const Qe = null !== (Ee = Ne.get(Me[0])) && void 0 !== Ee ? Ee : [];
-       Ne.set(Me[0], Qe);
-       const Fe = Qe.find((ee => ee.urls.length === Me.length && ee.urls.every(((ee, Pe) => ee === Me[Pe]))));
-       if (Fe) return Fe.built;
-       const ge = {
-         urls: [...Me],
-         built: Pe()
-       };
-       return Qe.push(ge), ge.built.catch((() => {
-         Qe.splice(Qe.indexOf(ge), 1)
-       })), ge.built
-     }
-   },
- ... (6 more removed lines; see GitHub link above)
+       return {
+         current: () => {
+           const tr = (0, Kr.g)();
+           return null === tr ? Lr : rr(tr)()
+         },
+         watch: Lr => br((pr => {
+           const sr = rr(pr);
+           let Kr = sr();
+           return Lr(Kr), tr((() => {
+             const rr = sr();
+             rr !== Kr && (Kr = rr, Lr(rr))
+           }))
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L148` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L254) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L148)

```diff
-   55323: (ee, Me, Pe) => {
+   43401: (rr, Lr, tr) => {
```

#### 20. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L150-L152` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L256) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L150-L152)

```diff
-       createLiteRendererAsync: () => zU,
-       liteBabylonBackend: () => Ce,
-       setPipelineFailureHook: () => QM
+       b: () => Sr
```

#### 21. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L154-L199` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L258-L260) · [Before (L154-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L154-L199)

```diff
-     var Be = Pe(39666),
-       fe = Pe(39990),
-       Ee = Pe(40388),
-       Ne = Pe(39730),
-       Qe = Pe(40397);
-     class Fe extends Qe.e {
-       constructor() {
-         for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
-         super(...Me), this.color = new Be.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: Me[0].oW().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (30 more removed lines; see GitHub link above)
+     var pr = tr(38416),
+       sr = tr(43410),
+       Kr = tr(43418);
```

#### 22. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L201-L253` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L262-L264) · [Before (L201-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L201-L253)

```diff
-     function ue(ee, Me) {
-       ee.updateColor4("color", Me.color, Me.alpha)
-     }
-     var Ze = Pe(40327),
-       Se = Pe(39804);
-     var re = Pe(39738),
-       Ie = Pe(39686),
-       De = Pe(40307),
-       be = Pe(40318),
-       ve = Pe(39712),
-       ne = Pe(39721),
-       Ae = Pe(39734);
-     const ae = Ie.d.GLSL;
-     class oe {
-       constructor(ee, Me) {
-         this.name = ee, this.PO = Me, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.zW = {
- ... (37 more removed lines; see GitHub link above)
+     function Cr() {
+       var rr, Lr;
+       return null !== (rr = null === (Lr = (0, pr.g)()) || void 0 === Lr ? void 0 : Lr.itemBridgeSources) && void 0 !== rr ? rr : Kr.e
```

#### 23. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L258` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L268-L274) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L258)

```diff
-       return we.has(ee)
+       return {
+         current: () => Cr().states[rr].current(),
+         watch: Lr => (0, sr.g)((tr => {
+           const pr = tr.itemBridgeSources.states[rr];
+           return Lr(pr.current()), pr.watch(Lr)
+         }))
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L262` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L278-L280) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L262)

```diff
-       we.add(ee)
+       return {
+         watch: Lr => (0, sr.g)((tr => tr.itemBridgeSources.events[rr].watch(Lr)))
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L265-L281` → after: `L283-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L283-L287) · [Before (L265-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L265-L281)

```diff
-       create: (ee, Me) => ((0, re.l)(ee, new oe(ee.name, Me)), ne.b.defines()),
-       write: () => {},
-       addFeature: (ee, Me) => {
-         const Pe = ee.mirror;
-         Me.feature === be.i && Me.state.dirLightCount > 0 && (ee.disableLighting = !0, (0, ve.mb)(ee)), "BLOXD_LIGHTING" in Me.defines && (0, Se.g)(Pe), Me.feature === De.k && ((0, Ze.i)(Me.state, ae), function(ee, Me) {
-           const Pe = ee.oW().xd();
-           setTimeout((() => {
-             Pe.atlasArrays(Me.sources).then((Pe => {
-               (0, Ze.e)(ee, Me, Pe.map((ee => ({
-                 atlas: ee,
-                 layers: ee.layers
-               }))), Pe[0].layerWidth, ae)
-             })).catch((ee => {
-               console.error("Failed to build the atlas's texture arrays", ee)
-             }))
-           }))
- ... (1 more removed lines; see GitHub link above)
+       states: {
+         inventory: br("inventory"),
+         hotbar: br("hotbar"),
+         crafting: br("crafting"),
+         heldItemAim: br("heldItemAim")
```

#### 26. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L283-L289` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L289-L297) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L283-L289)

```diff
-       texture: (ee, Me, Pe) => {
-         let {
-           data: Be,
-           sets: fe
-         } = Pe;
-         var Ee;
-         (Xe(ee), Be) && (ee.uvSet = null !== (Ee = null === fe || void 0 === fe ? void 0 : fe.coordinatesIndex) && void 0 !== Ee ? Ee : 0, (0, re.V)(ee.matrix, null !== fe && void 0 !== fe ? fe : {}))
+       events: {
+         hotbarSlotRequested: kr("hotbarSlotRequested"),
+         hotbarScrolled: kr("hotbarScrolled"),
+         numberKeyPressed: kr("numberKeyPressed"),
+         inventoryDropRequested: kr("inventoryDropRequested"),
+         chestToggled: kr("chestToggled"),
+         chestRefreshed: kr("chestRefreshed"),
+         inventorySynced: kr("inventorySynced"),
+         enchantingTableOpened: kr("enchantingTableOpened")
```

#### 27. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L291-L372` → after: `L299-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L299-L309) · [Before (L291-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L291-L372)

```diff
-       cube: Xe,
-       canvas: (ee, Me, Pe) => {
-         let {
-           width: Be,
-           height: fe,
-           mipmaps: Ee,
-           samplingMode: Ne = Ae.f.trilinear,
-           hasAlpha: Qe = !1,
-           wrap: Fe = Ae.c.clamp
-         } = Pe;
-         const ge = function(ee) {
-             return ee.getContext("2d", {
-               willReadFrequently: !0
-             }), ee
-           }(ee.xd().createCanvas(Be, fe)),
-           Ue = new Ae.h("2d", {
- ... (66 more removed lines; see GitHub link above)
+       commands: {
+         selectHotbarSlot: rr => Cr().commands.selectHotbarSlot(rr),
+         removeInventoryItem: rr => Cr().commands.removeInventoryItem(rr),
+         swapInventorySlots: rr => Cr().commands.swapInventorySlots(rr),
+         moveInventoryItem: rr => Cr().commands.moveInventoryItem(rr),
+         quickMoveInventoryItem: rr => Cr().commands.quickMoveInventoryItem(rr),
+         closeChest: rr => Cr().commands.closeChest(rr),
+         focusCrafting: rr => Cr().commands.focusCrafting(rr),
+         craftRecipe: rr => Cr().commands.craftRecipe(rr),
+         salvageItem: rr => Cr().commands.salvageItem(rr),
+         enchantItem: rr => Cr().commands.enchantItem(rr)
```

#### 28. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L374-L409` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L311-L312) · [Before (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L374-L409)

```diff
-       YFe: () => {},
-       setBabylonFog: () => {},
-       pFe: Le,
-       tFe: () => {},
-       linesFromArrays: (ee, Me, Pe) => (0, Ee.k)(ee, Me, Pe, Fe),
-       BO: () => {},
-       hFe: Le
-     };
-     var We = Pe(55381),
-       Ye = Pe(55391),
-       Te = Pe(55401);
-     class xe {
-       constructor(ee) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const Me = new Promise((ee => {
-           this.refused = ee
- ... (20 more removed lines; see GitHub link above)
+       queries: {
+         enchantingOffer: rr => Cr().queries.enchantingOffer(rr)
```

#### 29. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L412-L413` → after: `L315-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L315-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L315-L321) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L412-L413)

```diff
-     var He = Pe(43944),
-       qe = Pe(41330);
+   },
+   43418: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => kr
+     });
+     var pr = tr(42214),
+       sr = tr(38957);
```

#### 30. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L416-L430` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L324-L327) · [Before (L416-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L416-L430)

```diff
-       return Math.max(4, 4 * Math.ceil(ee / 4))
-     }
- 
-     function pe(ee, Me, Pe, Be) {
-       const fe = ee.createBuffer({
-         label: Be,
-         size: ze(Me.byteLength),
-         usage: Pe,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(fe.getMappedRange(), 0, Me.byteLength).set(new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength)), fe.unmap(), fe
-     }
- 
-     function ce(ee, Me) {
-       return Math.floor(Math.log2(Math.max(ee, Me))) + 1
+       return {
+         current: () => rr,
+         watch: () => () => {}
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L433-L439` → after: `L330-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L330-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L330-L403) · [Before (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L433-L439)

```diff
-     function je(ee, Me, Pe, Be, fe, Ee) {
-       const Ne = ee.createTexture({
-           label: Ee,
-           size: {
-             width: Pe,
-             height: Be,
-             depthOrArrayLayers: fe
+     function Cr() {}
+     const br = Object.freeze([0, 0, 0]),
+       kr = {
+         states: {
+           health: Kr({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: Kr({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (58 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L441-L486` → after: `L405-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L405-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L405-L460) · [Before (L441-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L441-L486)

```diff
-           format: "rgba8unorm",
-           mipLevelCount: ce(Pe, Be),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         Qe = (Me, Pe, Be, Ee) => {
-           ee.queue.writeTexture({
-             texture: Ne,
-             mipLevel: Pe
-           }, Me, {
-             bytesPerRow: 4 * Be,
-             rowsPerImage: Ee
-           }, {
-             width: Be,
-             height: Ee,
-             depthOrArrayLayers: fe
-           })
- ... (30 more removed lines; see GitHub link above)
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+           chestToggled: {
+             watch: () => () => {}
+           },
+           chestRefreshed: {
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L488-L522` → after: `L462-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L462-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L462-L560) · [Before (L488-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L488-L522)

```diff
-         }(Me, Pe, Be, fe)) Qe(ge.data, Fe++, ge.width, ge.height);
-       return Ne
-     }
-     const se = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
-     function he(ee) {
-       if (ee.startsWith("data:")) {
-         const Me = ee.search(/[;,]/);
-         return `data:${Me>5?ee.slice(5,Me):""} URL of ${ee.length} characters`
-       }
-       return ee.length > 80 ? `${ee.slice(0,80)}...` : ee
-     }
-     async function te(ee) {
- ... (19 more removed lines; see GitHub link above)
+         },
+         commands: {
+           selectHotbarSlot: Cr,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: Cr,
+           setInventoryOpen: Cr,
+           changeIronChestPasskey: Cr,
+           dragReplayCamera: Cr,
+           applyTemporaryThirdPerson: Cr,
+           holdEmoteWheel: Cr,
+           recordFlyingMiddleText: Cr,
+           focusCrafting: Cr,
+           craftRecipe: () => ({
+ ... (83 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L524-L589` → after: `L562-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L562-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L562-L584) · [Before (L524-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L524-L589)

```diff
-     }
- 
-     function MM(ee, Me) {
-       return (0, He.f)(ee, Me.urls, (async () => {
-         const Pe = await Promise.all(Me.urls.map((async (ee, Pe) => {
-             var Be, fe, Ee, Ne, Qe;
-             return null !== (Ne = null !== (fe = null === (Ee = Me.pixels) || void 0 === Ee ? void 0 : Ee[Pe]) && void 0 !== fe ? fe : null, Qe = Me.layerWidth, Be = null !== Ne && void 0 !== Ne && Ne.byteLength && Qe && Ne.byteLength % (Qe * Qe * 4) === 0 ? {
-               pixels: Ne,
-               layerWidth: Qe,
-               layers: Ne.byteLength / (Qe * Qe * 4)
-             } : null) && void 0 !== Be ? Be : await async function(ee) {
-               const {
-                 pixels: Me,
-                 width: Pe
-               } = await eM(ee);
-               return {
- ... (50 more removed lines; see GitHub link above)
+   },
+   43361: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => fr,
+       h: () => lr,
+       l: () => ur,
+       o: () => cr,
+       q: () => jr
+     });
+     var pr = tr(41614),
+       sr = tr(1362),
+       Kr = tr(2266),
+       Cr = tr(2275),
+       br = tr(4846),
+       kr = tr(38962),
+       Sr = tr(1516),
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L592-L594` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L587-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L587-L596) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L592-L594)

```diff
-       for (const Me of (0, qe.j)(ee))
-         if (!BM.has((0, qe.h)(Me))) return !1;
-       return !0
+       const Lr = new Map,
+         tr = tr => {
+           if ("string" !== typeof tr) return;
+           let pr = Lr.get(tr);
+           return void 0 === pr && (pr = rr(tr), void 0 !== pr && Lr.set(tr, pr)), pr
+         };
+       return new Proxy({}, {
+         get: (rr, Lr) => tr(Lr),
+         has: (rr, Lr) => void 0 !== tr(Lr)
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L598-L605` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L600-L601) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L598-L605)

```diff
-       const Me = BM.get(ee);
-       if (!Me) return null;
-       const [Pe, Be, fe] = Me;
-       return {
-         srcFactor: PM.get(Pe),
-         dstFactor: PM.get(Be),
-         operation: fe
-       }
+       const Lr = (0, br.c)(rr);
+       return void 0 !== Lr && (0, br.d)(Lr) === rr
```

#### 37. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L621-L637` → after: `L606-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L606-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L606-L625) · [Before (L621-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L621-L637)

```diff
-       gM(ee) || (null === (Ee = NM) || void 0 === Ee || Ee(Me, Pe, Be, fe))
-     }
-     class KM {
-       constructor(ee) {
-         this.resources = ee, this.matrixKey = {
-           TK: 0
-         }, this.attributesKey = {
-           TK: 0
-         }, this.inputs = Object.create(null);
-         for (let Me = 0; Me < 4; Me++) this.inputs[`world${Me}`] = new dM(this.matrixKey, 16 * Me, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
-       }
-       bind(ee, Me) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ee, !0), Me && this.resources.vertexBufferCreated(this.attributesKey, Me, !0)
- ... (1 more removed lines; see GitHub link above)
+       const tr = null === (Lr = (0, Rr.g)()) || void 0 === Lr ? void 0 : Lr.tables;
+       if (void 0 === tr || !vr(rr)) return;
+       const pr = {
+           displayName: tr.getDisplayName(rr)
+         },
+         sr = tr.getItemStat(rr, "description");
+       void 0 !== sr && null !== sr && (pr.description = sr);
+       const {
+         rootName: Kr
+       } = tr.getMetaInfo(rr);
+       Kr !== rr && (pr.rootName = Kr);
+       const Cr = tr.getItemStat(rr, "armourReduction");
+       return void 0 !== Cr && null !== Cr && (pr.armourReduction = Cr), pr
+     }(0, Rr.q)((rr => {
+       er = rr
+     }));
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L639-L652` → after: `L627-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L627-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L627-L647) · [Before (L639-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L639-L652)

```diff
-     class kM extends KM {
-       constructor(ee, Me, Pe) {
-         super(ee), this.mesh = Me, this.rowStride = void 0, this.matrices = null, this.attributes = null;
-         const Be = this.inputs;
-         let fe = 0;
-         for (const {
-             size: Ne
-           }
-           of Pe) fe += Ne;
-         for (const {
-             name: Ne,
-             offset: Qe,
-             size: Fe,
-             type: ge
+     let gr = null;
+     const cr = {
+         inventory: function() {
+           const rr = ar.b.states.inventory;
+           let Lr = null;
+           const tr = rr => {
+             var tr;
+             return null === rr.chest ? rr : ((null === (tr = Lr) || void 0 === tr ? void 0 : tr.from) === rr && Lr.chestVersion === (0, Br.e)() || (Lr = {
+               from: rr,
+               chestVersion: (0, Br.e)(),
+               view: {
+                 ...rr,
+                 chest: (0, Br.n)(rr.chest)
+               }
+             }), Lr.view)
+           };
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L654-L774` → after: `L649-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L649-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L649-L663) · [Before (L654-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L654-L774)

```diff
-           of Pe) Be[Ne] = new dM(this.attributesKey, 4 * Qe, 4 * fe, Fe, !0, ge);
-         this.rowStride = fe, ee.OMe.set(Me, this);
-         const Ee = Me.isVerticesDataPresent;
-         Me.isVerticesDataPresent = (ee, Pe) => ee in Be || Ee.call(Me, ee, Pe)
-       }
-       attach(ee, Me) {
-         this.matrices = ee, this.attributes = Me, this.bind(ee, Me), this.mirror(ee, ee.length, ee.length / 16)
-       }
-       rebind() {
-         this.bind(this.matrices, this.attributes)
-       }
-       cMe(ee) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ee ? 64 * ee : void 0)
-       }
-       jMe() {
-         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
- ... (105 more removed lines; see GitHub link above)
+         }(),
+         crafting: ar.b.states.crafting,
+         stationItems: {
+           current() {
+             var rr;
+             return (null === (rr = gr) || void 0 === rr ? void 0 : rr.namesVersion) !== (0, br.e)() && (gr = {
+               namesVersion: (0, br.e)(),
+               items: {
+                 enchantable: Zr((rr => {
+                   const Lr = (0, br.c)(rr);
+                   return void 0 !== Lr && null !== er && er.enchantmentPerksOf(Lr).length > 0 || void 0
+                 })),
+                 salvageable: Zr((rr => !(!vr(rr) || null === (0, kr.d)(rr)) || void 0))
+               }
+             }), gr.items
```

#### 40. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L776-L782` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L665) · [Before (L776-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L776-L782)

```diff
-           writeMask: Qe
-         }]
-       } : {
-         ...ee,
-         constants: {
-           ...ee.constants,
-           [mM]: 1
+           watch: () => () => {}
```

#### 41. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L784-L815` → after: `L667-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L667-L680) · [Before (L784-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L784-L815)

```diff
-         targets: [{
-           format: Ne,
-           writeMask: Qe
-         }]
-       }
-     }
- 
-     function ZM(ee, Me) {
-       ee._renderables.push(Me)
-     }
- 
-     function SM(ee) {
-       return ee._device
-     }
- 
-     function rM(ee) {
- ... (16 more removed lines; see GitHub link above)
+         itemInfo: function() {
+           let rr = null;
+           const Lr = () => {
+             var Lr;
+             return (null === (Lr = rr) || void 0 === Lr ? void 0 : Lr.namesVersion) !== (0, br.e)() && (rr = {
+               namesVersion: (0, br.e)(),
+               infos: Zr(wr)
+             }), rr.infos
+           };
+           return {
+             current: Lr,
+             watch: tr => (0, Cr.s)((pr => {
+               pr.some(xr) && (rr = null, tr(Lr()))
+             }))
```

#### 42. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L817-L821` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L682-L690) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L817-L821)

```diff
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
+         }(),
+         creativeVisibility: (0, Cr.n)((function() {
+           const rr = {};
+           for (const sr of null !== (Lr = null === (tr = er) || void 0 === tr ? void 0 : tr.creativeItemIds()) && void 0 !== Lr ? Lr : []) {
+             var Lr, tr, Cr, kr;
+             const Sr = (0, br.d)(sr);
+             if (void 0 === Sr) continue;
+             const Rr = null !== (Cr = Kr.e.get((0, pr.d)(Sr, "showInCreativeInven"))) && void 0 !== Cr ? Cr : null === (kr = er) || void 0 === kr ? void 0 : kr.showInCreativeInvenOf(sr);
+             "boolean" === typeof Rr && (rr[Sr] = Rr)
```

#### 43. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L823-L872` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L692-L694) · [Before (L823-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L823-L872)

```diff
-         }]
-       })
-     }
-     const bM = "greater-equal",
-       vM = 2e5,
-       nM = 1e5,
-       AM = new WeakMap;
- 
-     function aM(ee, Me) {
-       let Pe = AM.get(ee);
-       if (!Pe) {
-         Pe = {
-           module: ee.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
- ... (34 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, sr.J)((0, Sr.b)().lobbyName),
+             shownInGame: rr
```

#### 44. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L874` → after: `L696-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L696-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L696-L743) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L874)

```diff
-         }), Pe.pipelines.set(Be, fe)
+         }), ["connectedGameChanged"], (0, Cr.j)("ShowInCreativeInven")),
+         fullInventory: (0, Cr.n)(jr, [], (0, Cr.m)("useInventory", "useFullInventory"))
+       },
+       lr = {
+         inventoryDropRequested: ar.b.events.inventoryDropRequested,
+         chestToggled: ar.b.events.chestToggled,
+         chestRefreshed: ar.b.events.chestRefreshed,
+         inventorySynced: ar.b.events.inventorySynced,
+         enchantingTableOpened: ar.b.events.enchantingTableOpened
+       },
+       fr = {
+         removeInventoryItem: ar.b.commands.removeInventoryItem,
+         swapInventorySlots: ar.b.commands.swapInventorySlots,
+         moveInventoryItem: ar.b.commands.moveInventoryItem,
+         quickMoveInventoryItem: ar.b.commands.quickMoveInventoryItem,
+         closeChest: ar.b.commands.closeChest,
+ ... (32 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L876-L915` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L745-L757) · [Before (L876-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L876-L915)

```diff
-       return fe
-     }
- 
-     function oM(ee, Me, Pe) {
-       const Be = Me.eye,
-         fe = Me.viewMatrix;
-       ee[0] = Be[0] + fe[2] * Pe, ee[1] = Be[1] + fe[6] * Pe, ee[2] = Be[2] + fe[10] * Pe
-     }
-     var wM = Pe(40451),
-       JM = Pe(55265),
-       XM = Pe(39693),
-       lM = Pe(38744),
-       GM = Pe(41356);
-     const VM = Math.PI,
-       yM = VM / 1.95,
-       LM = [5e-4 / 94, 125e-7, 5e-4 / 18],
- ... (24 more removed lines; see GitHub link above)
+   },
+   38376: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => pr,
+       g: () => Rr,
+       i: () => Cr,
+       l: () => sr,
+       o: () => br,
+       r: () => Sr
+     });
+     class pr extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
```

#### 46. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L951-L988` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L762) · [Before (L951-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L951-L988)

```diff
-       return qM.replace(new RegExp(`\\b(${zM.join("|")})\\b`, "g"), (Me => pM(Me, ee)))
-     }
- 
-     function jM(ee, Me, Pe) {
-       return {
-         position: Me,
-         exposure: `${ee}.exposure`,
-         turbidity: `${ee}.turbidity`,
-         rayleigh: `${ee}.rayleigh`,
-         zenithOffset: `${ee}.zenithOffset`,
-         tint: Pe
-       }
-     }
-     const sM = [128, 64],
-       hM = {
-         texture: "earthSkyLut",
- ... (22 more removed lines; see GitHub link above)
+       return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
```

#### 47. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L991-L992` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L766-L768) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L991-L992)

```diff
-     function eP(ee, Me) {
-       return `fn ${ee}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Me}.y;\n\tlet fogEnd = ${Me}.z;\n\tlet fogDensity = ${Me}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Me}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+     function Cr(rr) {
+       var Lr;
+       return rr instanceof WebAssembly.RuntimeError || rr instanceof pr || sr(rr) && Kr.test(null !== (Lr = rr.stack) && void 0 !== Lr ? Lr : "")
```

#### 48. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1024-L1054` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L772-L773) · [Before (L1024-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1024-L1054)

```diff
-       const Pe = new Map;
-       let Be = 0;
-       const fe = [],
-         Ee = [],
-         Ne = [];
-       for (const ge of Me) {
-         var Qe, Fe;
-         const Me = null !== (Qe = ge.type.trim().split(/\s+/).pop()) && void 0 !== Qe ? Qe : ge.type,
-           Ue = PP.get(Me);
-         if (!Ue) throw new Error(`Lite: no uniform layout for ${ge.name}: ${ge.type}`);
-         const Ke = null !== (Fe = ge.arraySize) && void 0 !== Fe ? Fe : 0,
-           ke = Ke ? 4 : Ue.align;
-         Be = Math.ceil(Be / ke) * ke;
-         const ie = Ke ? 4 * Math.ceil(Ue.floats / 4) : Ue.floats;
-         if (Pe.set(ge.name, {
-             offset: Be,
- ... (15 more removed lines; see GitHub link above)
+       if (Cr(rr)) throw rr;
+       console.error(Lr, rr)
```

#### 49. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1152-L1167` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L776-L777) · [Before (L1152-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1152-L1167)

```diff
-     function mP(ee, Me) {
-       const Pe = `${lM.g}.lit != 0u`,
-         Be = {
-           ...Me,
-           luminance: `${ee}.exposure`,
-           turbidity: `${ee}.turbidity`,
-           rayleigh: `${ee}.rayleigh`,
-           yCameraOffset: `${ee}.zenithOffset.y`,
-           fogColour: `${ee}.fogColour`,
-           sunOpacity: `${ee}.sunOpacity`,
-           moonOpacity: `${ee}.moonOpacity`,
-           starOpacity: `${ee}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${ee}.skyLightColour, ${Pe})`,
-           ambientLightColour: `select(vec3f(1.0), ${ee}.ambientLightColour, ${Pe})`
-         };
-       return `BloxdSkyIn(${dP.map((ee=>Be[ee])).join(", ")})`
+     function kr(rr, Lr, tr, sr, Kr) {
+       if (Lr % sr !== 0 || Lr + tr > rr.byteLength) throw new pr(`${Kr}: ${tr} bytes at ${Lr}, ${sr}-aligned, outside ${rr.byteLength} bytes of memory`)
```

#### 50. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1170-L1184` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L780-L781) · [Before (L1170-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1170-L1184)

```diff
-     function OP(ee, Me, Pe) {
-       const Be = function(ee, Me) {
-           return {
-             position: `${ee}.position`,
-             exposure: `${ee}.luminance`,
-             turbidity: `${ee}.turbidity`,
-             rayleigh: `${ee}.rayleigh`,
-             zenithOffset: `vec3f(${Me}.zenithOffset.x, ${ee}.yCameraOffset, ${Me}.zenithOffset.z)`,
-             tint: `${ee}.tint`
-           }
-         }("bloxdSpIn", ee),
-         fe = jM(ee, Be.position, Be.tint),
-         Ee = Object.keys(Be).filter((ee => Be[ee] !== fe[ee])).map((ee => `all(vec3f(${Be[ee]}) == vec3f(${fe[ee]}))`)),
-         Ne = tM(ee, fe, "let bloxdSpPlain", !0 === Pe ? "" : Me, Pe);
-       return `fn ${MP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Ee.join(" && ")}) {\n${Ne.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${tM(ee,Be,"let bloxdSpColour",Me)}\treturn BloxdSky(bloxdSpColour);\n}\n`
+     function Sr(rr, Lr, tr, pr, sr) {
+       return 0 === tr ? null : (kr(Lr, tr, pr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, sr), new rr(Lr, tr, pr))
```

#### 51. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1188-L1189` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L784-L785) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1188-L1189)

```diff
-     function uP(ee, Me) {
-       return ee ? `\n\t${RP} = ${Me};\n` : ""
+     function Rr(rr, Lr, tr, pr, sr) {
+       return 0 === Lr ? null : (kr(rr, Lr, tr, pr, sr), new DataView(rr, Lr, tr))
```

#### 52. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1191-L1200` → after: `L787-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L787-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L787-L805) · [Before (L1191-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1191-L1200)

```diff
-     const ZP = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${kP}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${kP}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
- 
-     function SP(ee, Me) {
-       if (!ee) return "";
-       const Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
-       if (!Me) return `fn ${MP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${MP.d}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${Pe}`;
-       const Be = lM.d,
-         fe = lM.u,
-         Ee = kP;
-       return `${QP.wgsl}@group(${Be}) @binding(${fe.lookup}) var ${FP.texture}: texture_2d<f32>;\n@group(${Be}) @binding(${fe.lookupSampler}) var ${FP.sampler}: sampler;\n@group(${Be}) @binding(${fe.uniform}) var<uniform> ${Ee}: ${EP};\n@group(${Be}) @binding(${fe.cube}) var blox … [truncated]
+   },
+   38416: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr,
+       f: () => Zr,
+       g: () => ar,
+       j: () => er,
+       m: () => yr,
+       o: () => qr,
+       p: () => Rr,
+       q: () => Nr,
+       s: () => Br
+     });
+     class pr extends Error {
+       constructor(rr) {
+         super(`the join's code did not load: ${rr instanceof Error?rr.message:String(rr)}`, {
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1202` → after: `L807-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L807-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L807-L811) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1202)

```diff
-     const rP = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;
+     let sr = null,
+       Kr = null,
+       Cr = null;
+     const br = [];
+     let kr = null;
```

#### 54. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1205-L1248` → after: `L814-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L814-L817) · [Before (L1205-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1205-L1248)

```diff
-       const Pe = new Map(Me),
-         Be = [],
-         fe = [],
-         Ee = () => 0 === fe.length || fe[fe.length - 1].active;
-       let Ne = null;
-       const Qe = () => {
-         const ee = [...Pe].filter((ee => {
-             let [, Me] = ee;
-             return !0 !== Me
-           })),
-           Me = ee.map((ee => {
-             let [Me] = ee;
-             return Me
-           })).join("|");
-         Ne = ee.length ? new RegExp(`\\b(${Me})\\b`, "g") : null
-       };
- ... (28 more removed lines; see GitHub link above)
+       try {
+         rr(Lr)
+       } catch (tr) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", tr)
```

#### 55. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1261-L1328` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L821) · [Before (L1261-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1261-L1328)

```diff
-     function bP(ee, Me) {
-       var Pe;
-       const Be = null !== (Pe = ee.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Pe ? Pe : [];
-       let fe = 0;
-       const Ee = () => Be[fe],
-         Ne = () => Be[fe++],
-         Qe = ee => {
-           const Pe = /^\d/.test(ee) ? ee : Me.get(ee);
-           return "string" === typeof Pe ? parseInt(Pe) : Number.NaN
-         },
-         Fe = () => {
-           const ee = Ne();
-           if ("!" === ee) return !Fe();
-           if ("(" === ee) {
-             const ee = Ue();
-             return Ne(), ee
- ... (52 more removed lines; see GitHub link above)
+     function Rr() {
```

#### 56. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1374-L1529` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L826) · [Before (L1374-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1374-L1529)

```diff
-       return Math.ceil(ee * ee / 32)
-     }
-     const MB = 8192,
-       PB = 1 << 18,
-       BB = 65536,
-       fB = 294912,
-       EB = 128,
-       NB = 4096,
-       QB = 16,
-       FB = 16385,
-       gB = 81921,
-       UB = 147457,
-       KB = 4194304;
-     const kB = [0, 0, 0],
-       iB = [0, 0, 0];
- 
- ... (140 more removed lines; see GitHub link above)
+       br.push(rr), null !== kr && Sr(rr, kr)
```

#### 57. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1533-L1538` → after: `L830-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L830-L836) · [Before (L1533-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1533-L1538)

```diff
-       return Math.min(127, Math.max(0, Math.floor((.5 * ee + .5) * EB)))
-     }
- 
-     function RB(ee, Me, Pe, Be, fe) {
-       for (let Ee = 0; Ee < 4; Ee++)
-         for (let Ne = 0; Ne < 4; Ne++) fe[4 * Ee + Ne] = ee[Me + 4 * Ee] * Pe[Be + Ne] + ee[Me + 4 * Ee + 1] * Pe[Be + 4 + Ne] + ee[Me + 4 * Ee + 2] * Pe[Be + 8 + Ne] + ee[Me + 4 * Ee + 3] * Pe[Be + 12 + Ne]
+       return sr ??= Promise.all([tr.e(89), tr.e(119), tr.e(92), tr.e(177), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(257), tr.e(136), tr.e(98), tr.e(320), tr.e(97), tr.e(235), tr.e(53), tr.e(190), tr.e(222), tr.e(224), tr.e(293), tr.e(137), tr.e(110), tr.e(73)]).then((() => … [truncated]
+         Lr.loadAudio(rr), kr = Lr;
+         for (const rr of br) Sr(rr, Lr);
+         return Lr
+       })).catch((rr => {
+         throw sr = null, rr
+       })), sr
```

#### 58. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1540-L1578` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L838-L843) · [Before (L1540-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1540-L1578)

```diff
- 
-     function uB(ee, Me, Pe, Be, fe) {
-       const Ee = ee[0] - Me,
-         Ne = ee[1] - Pe,
-         Qe = ee[2] - Be,
-         Fe = ee[3] - Me,
-         ge = ee[4] - Pe,
-         Ue = ee[5] - Be,
-         Ke = ee[6] - Me,
-         ke = ee[7] - Pe,
-         ie = ee[8] - Be;
-       if (Math.min(Ee, Fe, Ke) > fe || Math.max(Ee, Fe, Ke) < -fe) return !1;
-       if (Math.min(Ne, ge, ke) > fe || Math.max(Ne, ge, ke) < -fe) return !1;
-       if (Math.min(Qe, Ue, ie) > fe || Math.max(Qe, Ue, ie) < -fe) return !1;
-       const de = Fe - Ee,
-         me = ge - Ne,
- ... (23 more removed lines; see GitHub link above)
+     async function qr(rr, Lr) {
+       try {
+         const tr = await yr(rr);
+         await tr.loadClientGame(Lr)
+       } catch (tr) {
+         throw new pr(tr)
```

#### 59. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1586-L1596` → after: `L847-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L847-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L847-L851) · [Before (L1586-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1586-L1596)

```diff
-     function rB(ee) {
-       const [Me, Pe, Be] = SB.t;
-       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ee.group}) @binding(${ee.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
-     }
- 
-     function IB(ee) {
-       let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [fe, Ee, Ne] = wP, [Qe, Fe, ge] = oP, Ue = Math.log2(aP), Ke = Be ? "var<private> bloxdSpCrossed: bool;\n" : "", ke = Be ? "\t\t\tbloxdSpCrossed = true;\n" : "";
-       return `@group(${ee.group}) @binding(${ee.Hk}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ee.group}) @binding(${ee.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Pe?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Ke}struct BloxdSpBoxE … [truncated]
+     function Br(rr, Lr) {
+       Kr = {
+         running: rr,
+         shell: Lr
+       }
```

#### 60. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1608-L1609` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L855) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1608-L1609)

```diff
-       const ee = DB;
-       return `${rB(ee)}${IB(ee,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${SB.c}>,\n}\n@group(${ee.group}) @binding(${ee.work}) var<uniform> bloxd … [truncated]
+       return Cr
```

#### 61. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1611-L1622` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L857-L866) · [Before (L1611-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1611-L1622)

```diff
-     const vB = 2;
-     const nB = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
- 
-     function AB(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const Be = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Me.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         fe = "trace" === Pe || "lit" === Pe,
-         Ee = "maskEdge" === Pe ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         Ne = fe ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Me.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         Qe = ee.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${fe?function(){const[ee,Me,Pe]=SB.t;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         Fe = ee.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Me.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Me.renderOffset} … [truncated]
-       return `${Be}${Qe}${Fe}`
+     async function er(rr) {
+       const Lr = Kr;
+       if ((null === Lr || void 0 === Lr ? void 0 : Lr.running) !== rr) throw new Error("the core's session has ended");
+       const tr = await yr(Lr.shell.audio).catch((rr => {
+         throw new pr(rr)
+       }));
+       if (null !== Cr) return Cr;
+       if (Kr !== Lr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (Cr = tr.startGameHost(rr, Lr.shell), null === Cr) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return Cr
```

#### 62. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L1626-L1627` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/260.js#L869-L870) · [Before (L1626-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/260.js#L1626-L1627)

```diff
-     function oB(ee) {
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ee.texture}) - 1u)))`
+     function Zr() {
+       null !== Cr && (null !== kr ? kr.endGameHost(Cr) : Cr.closeGame()), Cr = null, Kr = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L4-L7)

```diff
-   38774: (ee, Me, Pe) => {
-     function Be(ee) {
-       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
-     }
+   54894: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L11-L44` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L8-L24) · [Before (L11-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L11-L44)

```diff
-       g: () => Ue,
-       i: () => Qe,
-       k: () => Ne,
-       o: () => ge,
-       p: () => Be,
-       q: () => Ee
-     });
-     const fe = "https://discord.gg/playbloxd";
- 
-     function Ee(ee, Me) {
-       return "download" === ee ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
- ... (18 more removed lines; see GitHub link above)
+       f: () => Cr,
+       g: () => Sr
+     });
+     var pr = tr(39402),
+       sr = tr(41056),
+       Kr = tr(41048);
+ 
+     function Cr(rr, Lr, tr, pr) {
+       const sr = Kr.A;
+       Lr.fill(0), rr.gravity.toArray(Lr, sr.gravity), rr.colorDead.toArray(Lr, sr.colorDead), tr[sr.ramp] = rr.useRampGradients ? 1 : 0;
+       const Cr = rr.getColorGradients(),
+         br = yr(rr, Cr, "colour", pr);
+       tr[sr.colorCount] = br;
+       for (let Kr = 0; Kr < br; Kr++) {
+         var kr;
+         const rr = Cr[qr(Cr, Kr)];
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L48` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L36) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L48)

```diff
-     function Ne(ee, Me) {
+     function br() {
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L50-L51` → after: `L38-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L38-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L38-L252) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L50-L51)

```diff
-         ...Ee(ee, Me),
-         help: Me ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
+         key: [],
+         texels: new Uint8Array(4 * Kr.p)
+       }
+     }
+     const kr = [];
+ 
+     function Sr(rr, Lr) {
+       return Rr(rr, kr), !Zr(kr, Lr.key) && (Lr.key.length = 0, Lr.key.push(...kr), Lr.key.length > 0 && function(rr, Lr) {
+         for (let tr = 0; tr < Kr.p; tr++) sr.g.GetCurrentGradient(tr / Kr.p, rr, ((rr, Lr, tr) => {
+           pr.Color3.LerpToRef(rr.color, Lr.color, tr, Nr)
+         })), Lr[4 * tr] = 255 * Nr.r, Lr[4 * tr + 1] = 255 * Nr.g, Lr[4 * tr + 2] = 255 * Nr.b, Lr[4 * tr + 3] = 255
+       }(rr.getRampGradients(), Lr.texels), !0)
+     }
+ 
+     function Rr(rr, Lr) {
+       Lr.length = 0;
+ ... (199 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L56-L63` → after: `L258-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L258-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L258-L522) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L56-L63)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       return Fr.has(rr)
+     }
+ 
+     function nr(rr) {
+       Fr.add(rr)
+     }
+     const Dr = {
+       create: (rr, Lr) => ((0, jr.l)(rr, new Yr(rr.name, Lr)), ur.c.defines()),
+       write: () => {},
+       addFeature: (rr, Lr) => {
+         const tr = rr.mirror;
+         Lr.feature === lr.k && Lr.state.dirLightCount > 0 && (rr.disableLighting = !0, (0, fr.bb)(rr)), "BLOXD_LIGHTING" in Lr.defines && (0, xr.i)(tr), Lr.feature === cr.i && ((0, wr.h)(Lr.state, Er), function(rr, Lr) {
+           const tr = rr.rM().zB();
+           setTimeout((() => {
+             tr.atlasArrays(Lr.sources).then((tr => {
+               (0, wr.d)(rr, Lr, tr.map((rr => ({
+ ... (249 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L69-L73` → after: `L602-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L602-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L602-L782) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L69-L73)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Me ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ee.code
+         srcFactor: tL.get(tr),
+         dstFactor: tL.get(pr),
+         operation: sr
+       }
+     }
+     let CL = null;
+ 
+     function bL(rr) {
+       CL = rr
+     }
+     const kL = new WeakSet;
+ 
+     function SL(rr) {
+       return kL.has(rr)
+     }
+ 
+ ... (165 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L75-L77` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L784-L787) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L75-L77)

```diff
-         discordLink: Me,
-         confirm: "general:reload",
-         cancel: "general:back"
+         targets: [{
+           format: Cr,
+           writeMask: br
+         }]
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L81` → after: `L791-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L791-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L791-L954) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L81)

```diff
-     function ge() {
+     function wL(rr, Lr) {
+       rr._renderables.push(Lr)
+     }
+ 
+     function xL(rr) {
+       return rr._device
+     }
+ 
+     function jL(rr) {
+       var Lr, tr;
+       return null !== (Lr = null === (tr = rr._frameGraph) || void 0 === tr ? void 0 : tr._tasks) && void 0 !== Lr ? Lr : []
+     }
+ 
+     function gL(rr) {
+       return rr._currentEncoder
+     }
+ ... (148 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L83-L89` → after: `L956-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L956-L961) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L83-L89)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         position: Lr,
+         exposure: `${rr}.exposure`,
+         turbidity: `${rr}.turbidity`,
+         rayleigh: `${rr}.rayleigh`,
+         zenithOffset: `${rr}.zenithOffset`,
+         tint: tr
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L95-L99` → after: `L1050-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1050-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L1050-L1269) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L95-L99)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Pe ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ee.reason
+         slots: tr,
+         floats: Math.max(4, 4 * Math.ceil(pr / 4)),
+         wgsl: `${Kr.join("\n")}\nstruct ${rr} {\n${sr.join("\n")}\n}\n`,
+         stridedArrays: Cr
+       }
+     }
+     const st = [{
+         name: "fogColour",
+         type: "vec3"
+       }, {
+         name: "sunOpacity",
+         type: "float"
+       }, {
+         name: "skyLightColour",
+         type: "vec3"
+       }, {
+ ... (204 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L101-L103` → after: `L1271-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1271-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/261.js#L1271-L1488) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/261.js#L101-L103)

```diff
-         discordLink: null === ee.name,
-         confirm: Me ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         kr = () => {
+           const rr = Cr();
+           if ("!" === rr) return !kr();
+           if ("(" === rr) {
+             const rr = Rr();
+             return Cr(), rr
+           }
+           if ("defined" === rr) {
+             const rr = "(" === Kr();
+             rr && Cr();
+             const tr = Cr();
+             return rr && Cr(), Lr.has(tr)
+           }
+           const tr = Kr();
+           if ("==" === tr || "!=" === tr || ">" === tr || "<" === tr || ">=" === tr || "<=" === tr) {
+             Cr();
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L4-L6)

```diff
-   38785: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       CreateCustomLobby: () => oe
+   38487: (rr, Lr, tr) => {
+     function pr(rr) {
+       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
+     }
+     tr.d(Lr, {
+       e: () => sr,
+       i: () => kr,
+       k: () => Rr,
+       o: () => br,
+       r: () => Cr,
+       t: () => Sr,
+       u: () => pr,
+       v: () => Kr
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L34` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L18) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L8-L34)

```diff
-     Pe(38787);
-     var Be = Pe(5607),
-       fe = Pe(59),
-       Ee = Pe(1951),
-       Ne = Pe(1251),
-       Qe = Pe.n(Ne),
-       Fe = Pe(4564),
-       ge = Pe(1276),
-       Ue = Pe(1363),
-       Ke = Pe(5564),
-       ke = Pe(1702),
-       ie = Pe(38790),
-       de = Pe(1355),
-       me = Pe(1564),
-       Oe = Pe(1769),
-       Re = Pe(24),
- ... (11 more removed lines; see GitHub link above)
+     const sr = "https://discord.gg/playbloxd";
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L36-L81` → after: `L20-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L20-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L20-L46) · [Before (L36-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L36-L81)

```diff
-     function oe(ee) {
-       var Me, Pe, Ne, oe;
-       let {
-         gameNameWithVariation: we,
-         close: Je,
-         initialDefaultGamemode: Xe
-       } = ee;
-       const {
-         t: le
-       } = (0, de.A)(), Ge = (0, Oe.useNavigatePreserveSearch)(), [Ve, ye] = (0, fe.useState)("Enter"), [Le, Ce] = (0, fe.useState)(""), We = fe.useRef(null), Ye = null === (Me = re.d[we]) || void 0 === Me ? void 0 : Me.showWorldsInsteadOfCustomLobbies, Te = Ye ? 1 : null === (Pe  … [truncated]
-       Xe || (Xe = "classic_creative" === we || "classic_creativeFlat" === we ? "creative" : "classic" === we ? "peaceful" : "survival");
-       const qe = {
-         baseOptions: {
-           gameNameWithVariation: Ye ? "classic" : we,
-           name: "",
-           visibility: "unlisted"
- ... (30 more removed lines; see GitHub link above)
+     function Kr(rr, Lr) {
+       return "download" === rr ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: `wasmUnsupported:${rr}Help${Lr?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L83-L90` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L48-L51) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L83-L90)

```diff
-       function se(ee, Me) {
-         pe({
-           ...ze,
-           baseOptions: {
-             ...ze.baseOptions,
-             [ee]: Me
-           }
-         })
+     function Cr(rr, Lr) {
+       return {
+         ...Kr(rr, Lr),
+         help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L557-L595` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L56-L64) · [Before (L557-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L557-L595)

```diff
-       let {
-         ownedSchematics: Me,
-         currentWorldSchematicId: Pe,
-         onClose: fe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
-       return (0, ge.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
-           children: [(0, ge.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: Ne("worldBuilder:schematicList")
-           }), (0, ge.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (23 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L598-L663` → after: `L67-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L67-L78) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L598-L663)

```diff
-     function ke(ee) {
-       let {
-         ownedSchematics: Me,
-         currentWorldSchematicId: Pe,
-         onClose: Be
-       } = ee;
-       fe.NotificationProvider.showCustomPopup({
-         body: ee => (0, ge.jsx)(Ke, {
-           ownedSchematics: Me,
-           currentWorldSchematicId: Pe,
-           onClose: ee
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Be,
-         unlockPointerKey: "schematicListPopup"
-       })
- ... (50 more removed lines; see GitHub link above)
+     function kr(rr, Lr) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: rr.code
+         },
+         discordLink: Lr,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L666-L702` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L81-L90) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L666-L702)

```diff
-     function Ue(ee) {
-       let {
-         mapTypes: Me,
-         value: Pe,
-         onChange: Be,
-         showAll: ge,
-         disabled: Ue = !1,
-         children: Ke
-       } = ee;
-       const {
-         t: ke
-       } = (0, Qe.A)();
-       return (0, Fe.jsxs)("div", {
-         className: fe()("BloxdForm MapTypeForm", {
-           BasicOptions: !ge
-         }),
- ... (21 more removed lines; see GitHub link above)
+     function Sr() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L704-L705` → after: `L92-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L92-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/262.js#L92-L106) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/262.js#L704-L705)

```diff
-   },
-   38787: () => {}
+ 
+     function Rr(rr, Lr, tr) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: rr.reason
+         },
+         discordLink: null === rr.name,
+         confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L4-L506) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   38790: (ee, Me, Pe) => {
+   38501: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       CreateCustomLobby: () => Yr
+     });
+     tr(38504);
+     var pr = tr(5780),
+       sr = tr(72),
+       Kr = tr(1920),
+       Cr = tr(1218),
+       br = tr.n(Cr),
+       kr = tr(4672),
+       Sr = tr(1244),
+       Rr = tr(1330),
+       Nr = tr(5741),
+       yr = tr(1678),
+       qr = tr(38510),
+ ... (487 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L7` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L509) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L7)

```diff
-       e: () => ke
+       g: () => yr
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L15` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L511-L517) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L9-L15)

```diff
-     var Be = Pe(59),
-       fe = Pe(1605),
-       Ee = Pe(1355),
-       Ne = Pe(1576),
-       Qe = Pe(4952),
-       Fe = Pe(6085),
-       ge = Pe(1456);
+     var pr = tr(72),
+       sr = tr(1583),
+       Kr = tr(1317),
+       Cr = tr(1548),
+       br = tr(5076),
+       kr = tr(6185),
+       Sr = tr(1423);
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L27` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L529) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L27)

```diff
-       } = (0, Ee.A)();
+       } = (0, Kr.z)();
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L30` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L532) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L30)

```diff
-         children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
+         children: [Lr && (0, Sr.jsx)(Cr.e, {}), !Lr && 0 === tr.length && (0, Sr.jsx)("div", {
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L33` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L535) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L33)

```diff
-         }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
+         }), !Lr && tr.map((rr => (0, Sr.jsx)(br.d, {
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L62` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L564) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L62)

```diff
-       } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
+       } = (0, Kr.z)(), [br, Nr] = (0, pr.useState)(null);
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L83` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L585) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L83)

```diff
-         }), null !== Qe && (0, ge.jsx)(Fe.j, {
+         }), null !== br && (0, Sr.jsx)(kr.h, {
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L114-L116` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L616-L619) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L114-L116)

```diff
-   55165: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       runClientGameMessage: () => oe
+   38513: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Sr,
+       i: () => Rr
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L118-L123` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L621-L622) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L118-L123)

```diff
-     var Be = Pe(2662),
-       fe = Pe(2680),
-       Ee = Pe(1551),
-       Ne = Pe(38790),
-       Qe = Pe(6122),
-       Fe = Pe(1251),
+     tr(72);
+     var pr = tr(1218),
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L125-L131` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L624-L627) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L125-L131)

```diff
-       Ue = Pe(59),
-       Ke = Pe(1605),
-       ke = Pe(1702),
-       ie = Pe(349),
-       de = Pe(1355),
-       me = Pe(1585),
-       Oe = Pe(1456);
+       Kr = tr(5780),
+       Cr = tr(375),
+       br = tr(1317),
+       kr = tr(1423);
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L135` → after: `L631-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L631-L634) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L135)

```diff
-         onFilePicked: Me
+         value: Lr,
+         onChange: tr,
+         showAll: pr,
+         disabled: Sr = !1
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L139-L148` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L638) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L139-L148)

```diff
-       } = (0, de.A)(), [Be, fe] = (0, Ue.useState)(null), {
-         getRootProps: Ee,
-         getInputProps: Ne,
-         isDragActive: Fe
-       } = (0, Qe.e)({
-         onDrop: ee => {
-           ee.length > 0 && fe(ee[0])
-         },
-         useFsAccessApi: !1
-       }), Ke = Be && Be.size > 1024 * ie.bd;
+       } = (0, br.z)();
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L150-L192` → after: `L640-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L640-L661) · [Before (L150-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L150-L192)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, Oe.jsxs)("div", {
-           ...Ee({
-             className: ge()("SchematicUpload", {
-               ActiveDrag: Fe
-             })
-           }),
-           children: [(0, Oe.jsx)("input", {
-             ...Ne({
-               accept: ".bloxdschem"
-             })
-           }), !Fe && Be ? (0, Oe.jsxs)(Oe.Fragment, {
-             children: [(0, Oe.jsx)("div", {
-               className: ge()("SchematicUploadIcon", "Active", {
-                 TooBig: Ke
-               }),
- ... (27 more removed lines; see GitHub link above)
+         className: sr()("BloxdForm GamemodeForm", {
+           BasicOptions: !pr
+         }),
+         children: [(0, kr.jsx)("div", {
+           className: "SectionTitle",
+           children: Rr("classic:defaultGamemode")
+         }), (0, kr.jsx)("div", {
+           className: "SectionBody",
+           children: Kr.I.map((rr => pr || (0, Kr.z)(rr) ? (0, kr.jsx)("button", {
+             type: "button",
+             className: sr()("WorldGamemode", {
+               Selected: Lr === rr
+             }),
+             disabled: Sr,
+             onClick: () => {
+               tr(rr)
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L199-L202` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L668-L673) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L199-L202)

```diff
-         ownedSchematics: Me,
-         onClose: Pe,
-         onChosenPreset: Be,
-         onChosenFile: fe
+         mapTypes: Lr,
+         value: tr,
+         onChange: pr,
+         showAll: Sr,
+         disabled: Rr = !1,
+         children: Nr
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L206-L213` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L677-L684) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L206-L213)

```diff
-       } = (0, de.A)();
-       return (0, Oe.jsxs)(Oe.Fragment, {
-         children: [(0, Oe.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Ee("worldBuilder:loadSchematic")
-         }), (0, Oe.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Ee("worldBuilder:chooseOneOfYourSchematics")
+       } = (0, br.z)();
+       return (0, kr.jsxs)("div", {
+         className: sr()("BloxdForm MapTypeForm", {
+           BasicOptions: !Sr
+         }),
+         children: [(0, kr.jsx)("div", {
+           className: "SectionTitle",
+           children: yr("customLobby:mapType")
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L215-L219` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L686-L694) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L215-L219)

```diff
-           className: "SchematicPopupSchematicListContainer",
-           children: (0, Oe.jsx)(Ne.c, {
-             schematics: Me,
-             onSchematicPicked: ee => {
-               Be(ee.schematicId), Pe()
+           className: "SectionBody",
+           children: Lr.map((rr => Sr || (0, Kr.D)(rr) ? (0, kr.jsx)("button", {
+             type: "button",
+             className: sr()("MapType", {
+               Selected: tr === rr
+             }),
+             disabled: Rr,
+             onClick: () => {
+               pr(rr)
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L221-L237` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L696-L701) · [Before (L221-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L221-L237)

```diff
-             loading: !1,
-             disableAutoExport: !0
-           })
-         }), (0, Oe.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Ee("worldBuilder:uploadNewSchematic")
-         }), (0, Oe.jsx)(Re, {
-           onFilePicked: async ee => {
-             try {
-               await fe(ee)
-             } catch (Me) {
-               console.warn("Schematic upload failed", Me)
-             } finally {
-               Pe()
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${Cr.m[rr]})`
+             },
+             children: Cr.k[rr]
+           }, rr) : null))
+         }), Nr]
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L240-L545` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/263.js#L704-L705) · [Before (L240-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/263.js#L240-L545)

```diff
-     var Ze = Pe(6085),
-       Se = Pe(1951),
-       re = Pe(5298),
-       Ie = Pe(1394);
- 
-     function De(ee) {
-       var Me;
-       let {
-         ownedSchematics: Pe,
-         onClose: Be,
-         onChosenEdit: fe,
-         onChosenNew: Ee,
-         onChosenDownload: Qe
-       } = ee;
-       const {
-         t: Fe
- ... (290 more removed lines; see GitHub link above)
+   },
+   38504: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [63, 264];
+ export const ids = [264];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L8685` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L4-L15) · [Before (L4-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L4-L8685)

```diff
-   41153: (ee, Me, Pe) => {
-     var Be = {
-       "./combat_1.png": 41161,
-       "./dungeon_crumbling_crypt.png": 41163,
-       "./dungeon_frozen_hollow.png": 41171,
-       "./dungeon_wildwood_grove.png": 41178,
-       "./dungeons.png": 41180,
-       "./farming_1.png": 41187,
-       "./fishing_1.png": 41194,
-       "./hub.png": 41199,
-       "./island.png": 41204,
-       "./mining_1.png": 41207,
-       "./mining_1_bridge.png": 41209,
-       "./mining_1_gallery.png": 41218,
-       "./mining_1_hollow.png": 41222,
-       "./mining_1_village.png": 41226
- ... (8666 more removed lines; see GitHub link above)
+   38510: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Rr,
+       g: () => yr
+     });
+     var pr = tr(72),
+       sr = tr(1583),
+       Kr = tr(1317),
+       Cr = tr(1548),
+       br = tr(5076),
+       kr = tr(6185),
+       Sr = tr(1423);
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8693` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L19-L23) · [Before (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8693)

```diff
-         controller: Me
+         loading: Lr,
+         schematics: tr,
+         onSchematicPicked: pr,
+         selectedSchematicIdList: sr = [],
+         disableAutoExport: kr
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8697-L8699` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L27) · [Before (L8697-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8697-L8699)

```diff
-       } = (0, Kf.A)(), Be = (0, kf.i)(ZP, Me.getSnapshot());
-       if (!Be) return null;
-       const fe = "arrival" === Be.phase;
+       } = (0, Kr.z)();
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8701-L8821` → after: `L29-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L29-L41) · [Before (L8701-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8701-L8821)

```diff
-         className: Bf()("SkyblockPortalTransit", {
-           Departure: !fe,
-           Arrival: fe
-         }),
-         style: {
-           "--portal-rgb": yN(Be.colour),
-           "--portal-duration": `${Be.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, df.jsx)("div", {
-           className: "SkyblockPortalTransitVeil",
-           "aria-hidden": "true"
-         }), (0, df.jsx)("div", {
-           className: "SkyblockPortalTransitRim",
-           "aria-hidden": "true",
- ... (105 more removed lines; see GitHub link above)
+         className: "SchematicList",
+         children: [Lr && (0, Sr.jsx)(Cr.e, {}), !Lr && 0 === tr.length && (0, Sr.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Rr("worldBuilder:noSavedSchematic")
+         }), !Lr && tr.map((rr => (0, Sr.jsx)(br.d, {
+           source: {
+             type: "schematic",
+             schematic: rr
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             pr(rr)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8823-L8853` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L43-L50) · [Before (L8823-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8823-L8853)

```diff
-           children: (0, df.jsx)(Ff.d, {
-             itemName: "Gold Coin",
-             amount: 0
-           })
-         }, Ee))
-       }
-       return (0, df.jsx)("div", {
-         className: "SkyblockDailyRewardCoins",
-         children: fe
-       })
-     }
- 
-     function qN(ee) {
-       let {
-         day: Me
-       } = ee;
- ... (15 more removed lines; see GitHub link above)
+           isSelected: sr.includes(rr.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: rr.isAutoExported && kr,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, rr.schematicId)))]
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8859-L8896` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L56-L58) · [Before (L8859-L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8859-L8896)

```diff
-         day: Me
-       } = ee;
-       const Pe = ne(Me);
-       return (0, df.jsx)("ol", {
-         className: "SkyblockDailyRewardStrip",
-         children: be.map(((ee, Be) => {
-           const fe = Be + 1;
-           return (0, df.jsxs)("li", {
-             className: Bf()("SkyblockDailyRewardTile", {
-               Claimed: fe < Me && fe !== Pe,
-               Today: fe === Me,
-               Tomorrow: fe === Pe,
-               Jackpot: fe === ve
-             }),
-             children: [(0, df.jsx)("span", {
-               className: "SkyblockDailyRewardTileDay",
- ... (22 more removed lines; see GitHub link above)
+         ownedSchematics: Lr,
+         currentWorldSchematicId: tr,
+         onClose: sr
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8900-L8930` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L62) · [Before (L8900-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8900-L8930)

```diff
-       } = (0, Kf.A)(), Be = (0, De.useRef)(null), fe = (0, De.useRef)(null), [Ee, Ne] = (0, De.useState)(null);
-       (0, De.useLayoutEffect)((() => {
-         var ee;
-         const Me = null === (ee = Be.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
-         if (Me) {
-           var Pe, Ee;
-           const ee = Array.from(null !== (Pe = null === (Ee = fe.current) || void 0 === Ee ? void 0 : Ee.children) && void 0 !== Pe ? Pe : [], (ee => WN(ee.getBoundingClientRect())));
-           Ne({
-             origin: WN(Me),
-             target: CN(),
-             itemOrigins: ee,
-             itemTarget: YN()
-           })
-         }
-       }), []);
-       const Qe = ne(Me.day),
- ... (15 more removed lines; see GitHub link above)
+       } = (0, Kr.z)(), [br, Nr] = (0, pr.useState)(null);
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8932-L8981` → after: `L64-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L64-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L64-L81) · [Before (L8932-L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8932-L8981)

```diff
-         className: Bf()("SkyblockDailyReward", {
-           Jackpot: Me.day === ve
-         }),
-         style: {
-           "--daily-duration": `${Me.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, df.jsx)("div", {
-           className: "SkyblockDailyRewardGlow",
-           "aria-hidden": "true"
-         }), (0, df.jsxs)("div", {
-           className: "SkyblockDailyRewardCard",
-           children: [(0, df.jsxs)("div", {
-             className: "SkyblockDailyRewardHeading",
-             children: [(0, df.jsx)("span", {
- ... (34 more removed lines; see GitHub link above)
+         className: "SchematicListWindow",
+         children: [null === br && (0, Sr.jsxs)(Sr.Fragment, {
+           children: [(0, Sr.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: Cr("worldBuilder:schematicList")
+           }), (0, Sr.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: Cr("worldBuilder:clickSchematicForOptions")
+           }), (0, Sr.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, Sr.jsx)(Rr, {
+               loading: !1,
+               schematics: Lr,
+               onSchematicPicked: rr => {
+                 Nr(rr)
+               },
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8983-L8990` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L83-L91) · [Before (L8983-L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L8983-L8990)

```diff
-         }), null !== Ee && (0, df.jsx)(HN, {
-           origin: Ee.origin,
-           target: Ee.target,
-           count: Me.flyingCoins
-         }), null !== Ee && Ee.itemOrigins.length === Me.items.length && (0, df.jsx)(TN, {
-           items: Me.items,
-           origins: Ee.itemOrigins,
-           target: Ee.itemTarget
+         }), null !== br && (0, Sr.jsx)(kr.h, {
+           schematic: br,
+           inSourceWorld: br.schematicId === tr,
+           onSchematicUpdate: rr => {
+             Nr(rr)
+           },
+           onClose: () => {
+             Nr(null), sr()
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9051-L9052` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L98-L100) · [Before (L9051-L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9051-L9052)

```diff
-         letter: fe,
-         index: Ee
+         ownedSchematics: Lr,
+         currentWorldSchematicId: tr,
+         onClose: pr
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9054-L9085` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L102-L110) · [Before (L9054-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9054-L9085)

```diff
-       const {
-         t: Ne
-       } = (0, Kf.A)(), Qe = null !== (Me = null === (Pe = fe.items[0]) || void 0 === Pe ? void 0 : Pe.itemName) && void 0 !== Me ? Me : jN;
-       return (0, df.jsxs)("li", {
-         className: "SkyblockMailboxLetter",
-         style: hN(Ee),
-         children: [(0, df.jsx)("div", {
-           className: "SkyblockMailboxStamp",
-           "aria-hidden": "true",
-           children: (0, df.jsx)(Ff.d, {
-             itemName: Qe,
-             amount: 0
-           })
-         }), (0, df.jsx)("div", {
-           className: "SkyblockMailboxReason",
-           children: Ne(fe.reasonKey, null !== (Be = fe.reasonParams) && void 0 !== Be ? Be : void 0)
- ... (16 more removed lines; see GitHub link above)
+       sr.NotificationProvider.showCustomPopup({
+         body: rr => (0, Sr.jsx)(Nr, {
+           ownedSchematics: Lr,
+           currentWorldSchematicId: tr,
+           onClose: rr
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: pr,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9091` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L135) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9091)

```diff
-         view: Me
+         onFilePicked: Lr
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9095-L9125` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L139-L154) · [Before (L9095-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9095-L9125)

```diff
-       } = (0, Kf.A)();
-       return (0, df.jsx)("div", {
-         className: "SkyblockMailbox",
-         style: {
-           "--mail-duration": `${Me.durationMs}ms`,
-           "--flag-up": "300ms",
-           "--door-open": "500ms",
-           "--more-land": `${sN(Me.letters.length)+300}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: (0, df.jsxs)("div", {
-           className: "SkyblockMailboxCard",
-           children: [(0, df.jsxs)("div", {
-             className: "SkyblockMailboxHeading",
-             children: [(0, df.jsx)(tN, {
- ... (15 more removed lines; see GitHub link above)
+       } = (0, Br.z)(), [pr, sr] = (0, Rr.useState)(null), {
+         getRootProps: Kr,
+         getInputProps: Cr,
+         isDragActive: kr
+       } = (0, br.e)({
+         onDrop: rr => {
+           rr.length > 0 && sr(rr[0])
+         },
+         useFsAccessApi: !1
+       }), Nr = pr && pr.size > 1024 * qr.zd;
+       return (0, er.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, er.jsxs)("div", {
+           ...Kr({
+             className: Sr()("SchematicUpload", {
+               ActiveDrag: kr
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9165-L9174` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L157-L164) · [Before (L9165-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9165-L9174)

```diff
-           children: [null !== Be.flare && (0, df.jsx)("div", {
-             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Be.flare}`
-           }, `flare:${Be.flareToken}`), (0, df.jsx)("div", {
-             className: Bf()("SkyblockMagmawardPieces", {
-               SkyblockMagmawardPiecesComplete: Be.setLit
-             }),
-             children: Be.pieces.map(((ee, Me) => (0, df.jsx)("div", {
-               className: Bf()("SkyblockMagmawardPiece", {
-                 SkyblockMagmawardPieceWorn: ee.worn,
-                 SkyblockMagmawardPieceJustWorn: ee.justWorn
+           children: [(0, er.jsx)("input", {
+             ...Cr({
+               accept: ".bloxdschem"
+             })
+           }), !kr && pr ? (0, er.jsxs)(er.Fragment, {
+             children: [(0, er.jsx)("div", {
+               className: Sr()("SchematicUploadIcon", "Active", {
+                 TooBig: Nr
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9177-L9239` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L167) · [Before (L9177-L9239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9177-L9239)

```diff
-                 itemName: ee.itemName,
-                 amount: 0
-               })
-             }, `${Me}:${ee.wornToken}`)))
-           }, `pieces:${Be.setLitToken}`), (0, df.jsxs)("div", {
-             className: "SkyblockMagmawardFuel",
-             children: [(0, df.jsx)("div", {
-               className: "SkyblockMagmawardLowGlow"
-             }), (0, df.jsxs)("div", {
-               className: Bf()("SkyblockMagmawardFuelCounter", Be.pulse && `SkyblockMagmawardFuelCounter-${Be.pulse}`),
-               children: [(0, df.jsx)("div", {
-                 className: "SkyblockMagmawardFuelIcon",
-                 children: (0, df.jsx)(Ff.d, {
-                   itemName: "Magmaward Fuel",
-                   amount: 0
-                 })
- ... (47 more removed lines; see GitHub link above)
+                 name: "file-lines"
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9241-L9456` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L169-L170) · [Before (L9241-L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9241-L9456)

```diff
-             })]
-           })]
-         })
-       })
-     }
- 
-     function EQ(ee) {
-       let {
-         controller: Me
-       } = ee;
-       const {
-         t: Pe
-       } = (0, Kf.A)(), Be = (0, kf.i)(DB, Me.getSnapshot());
-       return null === Be ? null : (0, df.jsx)(Ef.i, {
-         placement: "statBars",
-         children: (0, df.jsxs)("div", {
- ... (200 more removed lines; see GitHub link above)
+             }), (0, er.jsx)("div", {
+               className: "SchematicUploadInstructions Active",
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9458-L9460` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L172-L173) · [Before (L9458-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9458-L9460)

```diff
-             }, ee.island)))
-           }), (0, df.jsxs)("div", {
-             className: "SkyblockTideChartsBody",
+             })]
+           }) : (0, er.jsxs)(er.Fragment, {
```

#### 19. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9462-L9468` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L175-L177) · [Before (L9462-L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9462-L9468)

```diff
-               className: "SkyblockTideChartsMap",
-               role: "img",
-               "aria-label": Ee.gridLabel,
-               children: (0, df.jsx)(QQ, {
-                 chart: Ee,
-                 showHere: !0,
-                 className: "Large"
+               className: "SchematicUploadIcon",
+               children: (0, er.jsx)(ar.d, {
+                 name: "up-from-bracket"
```

#### 20. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9470-L9508` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L179-L181) · [Before (L9470-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9470-L9508)

```diff
-             }), (0, df.jsxs)("div", {
-               className: "SkyblockTideChartsInfo",
-               children: [(0, df.jsx)("h3", {
-                 children: Ee.islandName
-               }), (0, df.jsx)("p", {
-                 className: "SkyblockTideChartsLit",
-                 children: Ee.litText
-               }), null === Ee.pictureName ? (0, df.jsx)("p", {
-                 className: "SkyblockTideChartsPicture",
-                 children: Be("skyblockGame:tideChartsPictureHidden")
-               }) : (0, df.jsx)("p", {
-                 className: "SkyblockTideChartsPicture Revealed",
-                 children: Be("skyblockGame:tideChartsPictureRevealed", {
-                   picture: Ee.pictureName
-                 })
-               }, Ee.pictureName), (0, df.jsxs)("ul", {
- ... (23 more removed lines; see GitHub link above)
+             }), (0, er.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: tr("worldBuilder:dragAFileHere")
```

#### 21. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9511-L9512` → after: `L184-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L184-L194) · [Before (L9511-L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9511-L9512)

```diff
-         })
-       }) : null
+         }), (0, er.jsx)(yr.j, {
+           disabled: Nr || !pr,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !Nr && pr && Lr(pr)
+           },
+           children: Nr ? tr("worldBuilder:fileTooBig", {
+             maxSizeKb: qr.zd
+           }) : tr("worldBuilder:upload")
+         })]
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9518` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L199-L202) · [Before (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9518)

```diff
-         controller: Pe
+         ownedSchematics: Lr,
+         onClose: tr,
+         onChosenPreset: pr,
+         onChosenFile: sr
```

#### 23. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9521-L9529` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L205-L206) · [Before (L9521-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9521-L9529)

```diff
-         selectedLanguage: Be
-       } = (0, Kf.A)(), fe = Be.code;
-       (0, De.useEffect)((() => {
-         Pe.setTranslator(((ee, Me) => (0, Kf.v)(fe, ee, Me)), fe, ((ee, Me) => (0, Kf.q)(fe, ee, Me)))
-       }), [Pe, fe]);
-       const Ee = (0, kf.i)(ge, Pe.map.getSnapshot()),
-         {
-           openInGameMenuName: Ne
-         } = (0, ff.o)(["openInGameMenuName"]);
+         t: Kr
+       } = (0, Br.z)();
```

#### 24. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9531-L9545` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L208-L222) · [Before (L9531-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9531-L9545)

```diff
-         children: [(0, df.jsx)(VN, {
-           controller: Pe.quests,
-           display: Pe.navigation.display
-         }), Ee.enabled && !Ne && (0, df.jsx)(lf, {
-           controller: Pe.navigation
-         }), (0, df.jsx)(mf, {
-           controller: Pe,
-           minimap: Ee.enabled && (null === (Me = Ee.presentation) || void 0 === Me ? void 0 : Me.minimap) && (0, df.jsx)(Xf, {
-             view: Ee.presentation.minimap,
-             navigation: Pe.navigation,
-             controller: Pe.map
-           }),
-           children: (0, df.jsx)(xf, {
-             controller: Pe.quests,
-             surface: "hud"
+         children: [(0, er.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: Kr("worldBuilder:loadSchematic")
+         }), (0, er.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Kr("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, er.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, er.jsx)(Cr.c, {
+             schematics: Lr,
+             onSchematicPicked: rr => {
+               pr(rr.schematicId), tr()
+             },
+             loading: !1,
+             disableAutoExport: !0
```

#### 25. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9548-L9573` → after: `L228-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L228-L236) · [Before (L9548-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9548-L9573)

```diff
-           controller: Pe.navigation
-         }), (0, df.jsx)(LN, {
-           controller: Pe.portalTransit
-         }), (0, df.jsx)(cN, {
-           controller: Pe.dailyReward
-         }), (0, df.jsx)(PQ, {
-           controller: Pe.mailbox
-         }), (0, df.jsx)(BQ, {
-           controller: Pe.magmaward
-         }), (0, df.jsx)(fQ, {
-           controller: Pe.glowtide
-         }), (0, df.jsx)(pE, {
-           controller: Pe.passage
-         }), (0, df.jsx)(FQ, {
-           controller: Pe.tideCharts
-         }), (0, df.jsx)(EQ, {
- ... (10 more removed lines; see GitHub link above)
+           onFilePicked: async rr => {
+             try {
+               await sr(rr)
+             } catch (Lr) {
+               console.warn("Schematic upload failed", Lr)
+             } finally {
+               tr()
+             }
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9580` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L248-L252) · [Before (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9580)

```diff
-         controller: Me
+         ownedSchematics: tr,
+         onClose: pr,
+         onChosenEdit: sr,
+         onChosenNew: Kr,
+         onChosenDownload: br
```

#### 27. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9583-L9618` → after: `L258-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L258-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L258-L303) · [Before (L9583-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9583-L9618)

```diff
-         children: [(0, df.jsx)(Jf, {
-           controller: Me.map,
-           navigation: Me.navigation
-         }), (0, df.jsx)(Gf, {
-           controller: Me.skills,
-           surface: "menu"
-         }), (0, df.jsx)(xf, {
-           controller: Me.quests,
-           surface: "menu"
-         }), (0, df.jsx)(bE, {
-           controller: Me.dungeons
-         }), (0, df.jsx)(AE, {
-           controller: Me.collections
-         }), (0, df.jsx)(wE, {
-           controller: Me.questGraph
-         }), (0, df.jsx)(VE, {
- ... (20 more removed lines; see GitHub link above)
+         children: [(0, er.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: kr("worldBuilder:saveSchematic")
+         }), "choose" === Sr && (0, er.jsxs)(er.Fragment, {
+           children: [(0, er.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: kr("worldBuilder:overwriteOneOfYourSchematics")
+           }), (0, er.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, er.jsx)(Cr.c, {
+               schematics: tr,
+               onSchematicPicked: rr => {
+                 ar(rr.schematicId), vr("existing"), Nr("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9625-L9955` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L308-L318) · [Before (L9625-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9625-L9955)

```diff
-     function dQ(ee, Me) {
-       const Pe = [{
-         sound: "rpgKnifeSlice1",
-         beat: VP,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: VP,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: VP,
- ... (315 more removed lines; see GitHub link above)
+     function lr(rr) {
+       let {
+         type: Lr,
+         prepopName: tr,
+         ownedSchematics: pr,
+         onSubmit: sr,
+         onBack: Kr
+       } = rr;
+       const {
+         t: Cr
+       } = (0, Br.z)(), [br, kr] = (0, Rr.useState)(""), [Nr, qr] = (0, Rr.useState)(""), [ar, Zr] = (0, Rr.useState)(null), [vr, wr] = (0, Rr.useState)(!0), cr = rr => {
```

#### 29. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9957-L10141` → after: `L320-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L320-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L320-L331) · [Before (L9957-L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L9957-L10141)

```diff
-         const Me = this.unlocked ? this.portal.unlockedBlock : null !== (ee = this.portal.lockedBlock) && void 0 !== ee ? ee : "Light Gray Portal",
-           {
-             min: Pe,
-             max: Be
-           } = this.portal;
-         for (let fe = Pe[0]; fe <= Be[0]; fe++)
-           for (let ee = Pe[1]; ee <= Be[1]; ee++)
-             for (let Ee = Pe[2]; Ee <= Be[2]; Ee++) this.presentation.hasChunk(fe, ee, Ee) && this.presentation.bI(fe, ee, Ee) !== Me && this.presentation.HO(fe, ee, Ee, Me)
-       }
-     }
-     var lQ = Pe(41143);
-     Pe(41120);
-     const GQ = {
-         farming_1: {
-           raises: ee => "NPC" === ee.type && "chef" === ee.variation,
-           rise: .4
- ... (169 more removed lines; see GitHub link above)
+         rr = null !== (sr = rr) && void 0 !== sr ? sr : br;
+         const Kr = (0, gr.ub)(rr, "new" === Lr || "existing" === Lr && rr !== tr);
+         return Kr ? (Zr(Cr(Kr.translationKey, Kr.params)), !1) : "new" === Lr && pr.find((Lr => Lr.name === rr)) ? (Zr(Cr("worldBuilder:schematicAlreadyExists")), !1) : (Zr(null), !0)
+       };
+       return (0, er.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, er.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Cr("general:name")
+         }), (0, er.jsx)(xr.b, {
+           className: Sr()("SaveSchematicName", {
+             Error: ar
```

#### 30. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10143-L10163` → after: `L333-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L333-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L333-L346) · [Before (L10143-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10143-L10163)

```diff
-           pe = new mQ({
-             getLineOwner: ee => we.checkValid(ee) ? we.getLineOwner(ee) : null,
-             isLocalPlayer: ee => we.isLocalPlayer(ee),
-             getHookPosition: ee => {
-               const [Me, , Pe] = we.pI(ee);
-               return [Me, Pe]
-             },
-             isHushWaiting: () => {
-               var ee;
-               return "waiting" === (null === (ee = Ne.hushWait.getSnapshot()) || void 0 === ee ? void 0 : ee.phase)
-             },
-             onCastLanded: (ee, Me) => {
-               Ne.tideCharts.castLanded(ee, Me)
-             },
-             onLocalHookSettled: () => {
-               Ye.onLocalHookSettled()
- ... (5 more removed lines; see GitHub link above)
+           forcedText: tr,
+           onValueChange: rr => {
+             kr(rr), cr(rr)
+           },
+           placeholderText: Cr("worldBuilder:schematicNamePlaceholder"),
+           maxLength: gr.kb
+         }), (0, er.jsx)("h2", {
+           className: Sr()("SaveSchematicError", {
+             Hidden: !ar
+           }),
+           children: ar
+         }), (0, er.jsx)("h2", {
+           className: Sr()("SchematicPopupSubtitle", {
+             Hidden: "file" === Lr
```

#### 31. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10165-L10172` → after: `L348-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L348-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L348-L351) · [Before (L10165-L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10165-L10172)

```diff
-           ce = new nQ({
-             now: () => performance.now(),
-             playerPosition: () => we.checkValid(Ee) ? we.pI(Ee) : null,
-             play: (ee, Me, Pe, Be, fe, Ne) => we.playSound(Ee, ee, Me, 1, {
-               bE: Pe,
-               maxHearDist: Be,
-               refDistance: fe
-             }, Ne)
+           children: Cr("general:description")
+         }), (0, er.jsx)(xr.b, {
+           className: Sr()("SaveSchematicDescription", {
+             Hidden: "file" === Lr
```

#### 32. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10174-L10194` → after: `L353-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L353-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L353-L446) · [Before (L10174-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10174-L10194)

```diff
-           je = new Map;
-         let se;
-         return {
-           onCreate: ee => {
-             if (we = ee, Xe = new aQ.SkyblockEntityFacing(ee, ye ? We : null), Ne.portalTransit.resumeArrival(null !== Pe && void 0 !== Pe ? Pe : null), (null !== Pe && void 0 !== Pe ? Pe : Be) === Be) {
-               let ee = -1 / 0;
-               se = qe.i.subscribe("toggleMenu", (Me => {
-                 const Pe = performance.now();
-                 "inventory|Workbench" !== Me || "cross_to_hub" !== Ne.quests.getTrackedQuestId() || Pe - ee < 1e4 || (ee = Pe, we.sendCommand("skyblockWorkbenchOpened"))
-               }))
-             }
-             for (const [Be, fe] of Object.entries(null !== (Me = le[null !== Pe && void 0 !== Pe ? Pe : ""]) && void 0 !== Me ? Me : {})) {
-               var Me;
-               je.set(Be, new XQ({
-                 hasChunk: (Me, Pe, Be) => ee.isBlockInLoadedChunk(Me, Pe, Be),
-                 bI: (Me, Pe, Be) => ee.blockIdToBlockName(ee.getBlockId(Me, Pe, Be)),
- ... (5 more removed lines; see GitHub link above)
+           onValueChange: qr,
+           placeholderText: Cr("worldBuilder:schematicDescriptionPlaceholder"),
+           maxLength: gr.ib,
+           useTextarea: !0
+         }), (0, er.jsxs)("div", {
+           className: Sr()("SaveSchematicCheckboxContainer", {
+             WarningBorder: "existing" === Lr
+           }),
+           children: [(0, er.jsx)(jr.b, {
+             checked: vr,
+             onChange: rr => {
+               wr(rr.target.checked)
+             },
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, er.jsx)("h1", {
+ ... (78 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10196-L10232` → after: `L448-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L448-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L448-L453) · [Before (L10196-L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10196-L10232)

```diff
-               }, fe))
-             }
-             oe = (0, AQ.h)((ee => (0, bM.f)(ee) ? (0, bM.d)(ee) : null)), Ne.resolveItemName = (Me, Pe) => {
-               const Be = ee.getItemStat(Ee, Me, "displayName");
-               return Be && "object" === typeof Be && "translationKey" in Be ? Pe(Be.translationKey, (0, Kf.m)(Be.params, rQ.c.shown)) : "string" === typeof Be ? Pe(Be) : Me
-             }, Ne.quests.notifications.onShown = ee => {
-               "quest" === ee ? we.playSound(Ee, "magicAccent1", 1, 1) : "skillLevel" === ee ? we.playSound(Ee, "magicAccent1", 1, .6) : "landmark" === ee ? we.playSound(Ee, "trumpetFlare", 1, .6) : "npcNote" === ee ? we.playSound(Ee, "magicAccent2", .8, 1.1) : "started" === ee ?  … [truncated]
-             }, Ne.forge.onPartSelected = () => {
-               we.playSound(Ee, "rpgMetalClick", .6, .9 + .2 * Math.random())
-             }, Ne.forge.onOpened = () => {
-               ! function(ee) {
-                 ee.preloadSounds(dQ(4, !0).map((ee => ee.sound)))
-               }(ee)
-             }, Ne.forge.onForgeStarted = (Me, Pe, Be) => function(ee, Me, Pe, Be, fe) {
-               const Ee = [],
-                 Ne = [],
- ... (21 more removed lines; see GitHub link above)
+               } = Lr;
+               const sr = pr.BN.from(tr);
+               (0, ur.downloadBlob)(new Blob([sr], {
+                 type: "application/octet-stream"
+               }), `${rr}.bloxdschem`)
+             }))
```
