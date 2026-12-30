# Changed — Bundle Modifications Report (Part 014 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `14 / 92` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 54. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L883-L908` → after: `L982-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L982-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L982-L987) · [Before (L883-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L883-L908)

```diff
-         prompt: Bh,
-         title: bh("creatorPurchase:titleJoin", {
-           item: Bh.name
-         }),
-         children: (0, wh.jsx)(Dh, {
-           ending: Yb,
-           item: Bh.name
-         })
-       })
-     }
- 
-     function db(hh) {
-       let {
-         prompt: bh,
-         title: Bh,
-         children: xh
- ... (10 more removed lines; see GitHub link above)
+         ...Qm,
+         isDeveloper: !1,
+         viewed: {
+           owner: nm.state.data.ownerDbId,
+           load: nm
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L915-L1127` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L993-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L993-L996) · [Before (L915-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L915-L1127)

```diff
-         prompt: xh,
-         buy: Vh,
-         onOpenMemberCores: kh,
-         onLogIn: Oh
-       } = hh;
-       const {
-         t: vh
-       } = (0, oh.D)(), Zh = (0, hb.f)(uh.c, !1), {
-         reading: Rh,
-         read: nh
-       } = Ph(uh.c, {
-         skip: xh.isTest,
-         watch: Qb
-       }), Wh = (0, Hh.useCallback)((() => {
-         nh()
-       }), [nh]), {
- ... (197 more removed lines; see GitHub link above)
+         isOwner: xm,
+         isDeveloper: Qm,
+         onOwnerKnown: am,
+         ...Xm
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1129-L1133` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L998) · [Before (L1129-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1129-L1133)

```diff
-       const {
-         t: Vh
-       } = (0, oh.D)(), {
-         wrapperProps: kh
-       } = mh(Bh);
+       const Om = (0, mx.p)();
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1135-L1198` → after: `L1000-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1000-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1000-L1010) · [Before (L1135-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1135-L1198)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${Jb}ms`
-         },
-         children: [(0, wh.jsx)(Nh, {
-           title: Vh("creatorPurchase:got", {
-             item: bh.name
-           }),
-           aside: bh.isTest && (0, wh.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: Vh("creatorPurchase:testBadge")
-           })
-         }), (0, wh.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, wh.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [Om && (0, rm.jsx)(ux, {
+           ...Xm,
+           onOwnerKnown: am
+         }), !Om && xm && (0, rm.jsx)(Dx, {
+           ...Xm,
+           isDeveloper: Qm
+         }), !Om && !xm && (0, rm.jsx)(Vx, {
+           ...Xm,
+           isOwner: !1,
+           isDeveloper: Qm
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1449-L1533` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1015) · [Before (L1449-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1449-L1533)

```diff
-   39877: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Oh
-     });
-     var xh = Bh(52);
-     const Vh = 2e3,
-       kh = 10;
- 
-     function Oh(hh) {
-       let {
-         waiting: bh,
-         store: Bh,
-         data: Oh,
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
- ... (69 more removed lines; see GitHub link above)
+   10351: (mm, xm, Qm) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1539-L1608` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1021-L1026) · [Before (L1539-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1539-L1608)

```diff
-     var xh = Bh(52),
-       Vh = Bh(3286),
-       kh = Bh(1965),
-       Oh = Bh(2139),
-       vh = Bh(1388),
-       Zh = Bh(1391);
-     class Rh extends Vh.b {
-       constructor() {
-         super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
-           retries: bh ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
-       }
- ... (54 more removed lines; see GitHub link above)
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1611-L1693` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1029-L1033) · [Before (L1611-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1611-L1693)

```diff
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh.productId);
-         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
-           cores: bh,
-           pkg: hh
-         }]
-       })).sort(((hh, bh) => hh.cores - bh.cores))
-     }
-     const vh = {
-       entitlementId: xh.F,
-       placementId: xh.J
-     };
- 
-     function Zh(hh) {
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh);
- ... (67 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
+       })
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1695-L1701` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1035-L1041) · [Before (L1695-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1695-L1701)

```diff
-     const Hh = {
-       placementId: Vh.J,
-       plan: {
-         item: Vh.J
-       },
-       loadPreview: null
-     };
+     const Km = [{
+       id: "superGems",
+       icon: (0, Ym.jsx)(nm.l, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Ym.jsx)(nm.g, {})
+     }];
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1705-L1766` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1045) · [Before (L1705-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1705-L1766)

```diff
-         inPopup: bh = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Bh = (0, Oh.useMemberCorePlansSold)(),
-         {
-           offer: nh,
-           purchaseUnderWay: oh,
-           notice: Wh,
-           subscribeHeld: Th,
-           mountedRef: th,
-           checkOut: fh,
-           retry: Xh
-         } = (0, Rh.d)(Hh, hh),
-         [Kh, mh] = (0, xh.useState)(!1);
-       let wh = null;
-       async function lh(hh) {
-         if (!(0, kh.f)() || bh) return !0;
- ... (46 more removed lines; see GitHub link above)
+         earnings: xm
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1783-L1803` → after: `L1048-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1048-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1048-L1075) · [Before (L1783-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1783-L1803)

```diff
-         userContext: Vh
-       } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
-       lh.current = hh;
-       const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
-       (0, xh.useEffect)((() => {
-         if (!mh) return;
-         let hh = !1;
-         const bh = () => {
-           (async function(hh) {
-             var bh, Bh;
-             const [xh, Vh] = await Promise.all([(0, th.getBillingClient)().getSubscriptions(), null === hh ? [] : (0, Hh.g)(hh.placementId)]), kh = void 0 === (null === hh || void 0 === hh ? void 0 : hh.renewalPlacementIdOf) ? void 0 : fh(xh, hh.entitlementId), Oh = void 0 === kh … [truncated]
-             return [xh, null === Oh ? Vh : await (0, Hh.g)(Oh)]
-           })(lh.current).then((bh => {
-             let [Bh, xh] = bh;
-             hh || (ih({
-               for: Vh,
- ... (5 more removed lines; see GitHub link above)
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
+         }), (0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+ ... (12 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1805-L2147` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/176.js#L1077-L1078) · [Before (L1805-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/176.js#L1805-L2147)

```diff
-         };
-         bh();
-         const Bh = Zh.d.addRefetchListener("billing", bh);
-         return () => {
-           hh = !0, Bh()
-         }
-       }), [mh, Vh, wh, Jh]);
-       const ah = mh && null !== hh && null !== Ch && Ch.for === Vh,
-         Nh = ah ? function(hh, bh, Bh, xh) {
-           var Vh, vh;
-           const Zh = (0, Th.d)(hh.customerInfo, bh, xh),
-             nh = null === Zh ? void 0 : fh(hh, bh);
-           if (null === Zh || void 0 === nh) return null;
-           const [Wh, Hh] = nh, th = (0, Rh.getBillingStore)(), Kh = (0, Rh.getBillingSurface)(), mh = Xh(Hh), wh = Hh.store === th && null !== (Vh = Bh.find((hh => hh.productId === mh))) && void 0 !== Vh ? Vh : null;
-           return {
-             key: Wh,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   43695: (hh, bh, Bh) => {
+   55472: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       emptyColumnHeight: () => mh,
-       loadHeatmapSchematic: () => wh,
-       readSchematicBlocks: () => lh
+       onCreatorPurchaseGameMessage: () => ix
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L10)

```diff
-     var xh = Bh(4111),
+     var am = Qm(2695),
+       Xm = Qm(42654),
+       Om = Qm(1805),
+       nm = Qm(1969),
+       gm = Qm(5811),
+       Ym = Qm(4068),
+       cm = Qm(6334);
+     Qm(5567);
+     var Km = Qm(2798),
+       ym = Qm(1469),
+       em = Qm(5522),
+       Fm = Qm(4998),
+       bm = Qm(54),
+       Vm = Qm(1349),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L23-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L23-L1015) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L12-L19)

```diff
-       kh = Bh(4069),
-       Oh = Bh(43702),
-       vh = Bh(889),
-       Zh = Bh(10287),
-       Rh = Bh(43713);
-     const nh = [{
-         name: "x",
-         type: "int"
+       um = Qm(1934);
+     class Pm {
+       constructor(mm, xm) {
+         this.delayMs = mm, this.now = xm, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const mm = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1017-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1017-L1022) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1024-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1024-L1029) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       oh = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1031-L1036) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: nh
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L37-L41` → after: `L1038-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1038-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1038-L1106) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: nh
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L43-L51` → after: `L1108-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1108-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1108-L1242) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...nh, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+         delayMs: 120,
+         colour: 0,
+         size: .8,
+         spin: -600
+       }];
+ 
+     function hx(mm) {
+ ... (119 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1245-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1245-L1268) · [Before (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L54-L70)

```diff
-       }],
-       Wh = Vh().Type.forSchema({
-         type: "record",
-         fields: oh
-       }),
-       Th = Vh().Type.forSchema({
-         type: "record",
-         fields: [...oh, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...nh, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const bm = Om.NotificationProvider.showCustomPopup({
+         body: xm => {
+           Xm = xm;
+           const Qm = () => {
+             xm(), (0, gm.c)()
+           };
+           return "membership" === mm.kind ? (0, Jm.jsx)(rx, {
+             prompt: mm.prompt,
+             buy: Fm(mm.buy),
+             onOpenMemberCores: () => {
+               xm(), (0, cm.b)(mm.prompt)
+             },
+             onLogIn: Qm,
+             onClose: xm
+           }) : (0, Jm.jsx)(Rm, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1270-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1270-L1276) · [Before (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: nh
-           }
-         }]
-       }),
-       Hh = 2,
-       th = 6,
-       fh = 16,
-       Xh = 4096,
-       Kh = vh.l.KW,
-       mh = -2147483648;
-     async function wh(hh) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: em,
+         onExitButton: em,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1278-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1278-L1286) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L91-L92)

```diff
-         surface: Bh.surface,
-         topDown: ih(Bh.columnTops)
+         result: bm.getResult().then((() => (Qm || xm.isHeld || (0, nm.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: xm.sku
+         }), Qm ? "purchased" : "declined"))),
+         showSuccess: ym,
+         close: () => {
+           var mm;
+           bm.tearDownNotification(), null === (mm = Km) || void 0 === mm || mm()
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1289-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1289-L1330) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L95-L106)

```diff
-     async function lh(hh, bh) {
-       var Bh;
-       if (hh.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const xh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength).getUint32(0, !0);
-       if (xh > th) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const Vh = (xh >= Hh ? Th : Wh).decode(kh.vW.from(hh.subarray(4)), 0).value;
-       if (!Vh) throw new Error("The file isn't a schematic.");
-       if (0 === Vh.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const vh = null !== (Bh = Vh.pasteOffset) && void 0 !== Bh ? Bh : {
-           x: 0,
-           y: 0,
-           z: 0
+     const Nx = 24e4;
+     let wx = null;
+ 
+     function Ix(mm, xm) {
+       const Qm = mm.waitingBuy;
+       mm.waitingBuy = null, null === Qm || void 0 === Qm || Qm.settle(xm)
+     }
+ 
+     function Ex(mm, xm) {
+       am.gameBridge.send("answerCreatorPurchase", {
+         XY: mm,
+         accepted: !0,
+         OY: xm
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1332-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1332-L1352) · [Before (L108-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L108-L118)

```diff
-         Zh = [vh.x, vh.y, vh.z].map((hh => Math.floor(hh / Kh))),
-         Rh = Vh.chunkData.map((hh => ({
-           x: hh.x + Zh[0],
-           y: hh.y + Zh[1],
-           z: hh.z + Zh[2],
-           rle: hh.rle
-         }))),
-         nh = new Map;
-       for (const [kh, Wh] of Rh.entries()) {
-         const hh = new Uint16Array(Kh ** 3);
-         Oh.decode(Wh.rle, hh), nh.set(`${Wh.x},${Wh.y},${Wh.z}`, hh), kh % fh === fh - 1 && await Yh()
+         am = mm => Qm => function(mm, xm, Qm) {
+           return new Promise((am => {
+             const Xm = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${mm.XY}`), Ix(mm, "failed")
+             }), Nx);
+             mm.waitingBuy = {
+               OY: xm,
+               settle: mm => {
+                 clearTimeout(Xm), am(Qm(mm))
+               }
+             }, Ex(mm.XY, xm)
+           }))
+         }(xm, Qm, mm);
+       return "product" === mm.cpProductKind ? {
+         kind: "product",
+         prompt: Qm,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1354-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1354-L1402) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L120-L129)

```diff
-       const oh = (hh, bh, Bh) => hh * Kh * Kh + bh * Kh + Bh,
-         Xh = (hh, bh, Bh) => {
-           var xh, Vh;
-           const kh = Math.floor(hh / Kh),
-             Oh = Math.floor(bh / Kh),
-             vh = Math.floor(Bh / Kh);
-           return null !== (xh = null === (Vh = nh.get(`${kh},${Oh},${vh}`)) || void 0 === Vh ? void 0 : Vh[oh(hh - kh * Kh, bh - Oh * Kh, Bh - vh * Kh)]) && void 0 !== xh ? xh : 0
-         },
-         wh = new Map,
-         lh = [],
+     }
+ 
+     function ix(mm) {
+       const xm = mm;
+       "prompt" === xm.cpMsg ? function(mm) {
+         var xm;
+         if ((null === (xm = wx) || void 0 === xm ? void 0 : xm.XY) === mm.cpPromptId) return void(wx.declined ? Bx(wx.XY) : null !== wx.waitingBuy && Ex(wx.XY, wx.waitingBuy.OY));
+         const Qm = {
+             XY: mm.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           am = Ux(Mx(mm, Qm));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1421-L1422) · [Before (L132-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L132-L157)

```diff
-         const hh = nh.get(`${Oh.x},${Oh.y},${Oh.z}`),
-           Bh = [Oh.x * Kh, Oh.y * Kh, Oh.z * Kh],
-           xh = (bh, xh, Vh) => bh < 0 || xh < 0 || Vh < 0 || bh >= Kh || xh >= Kh || Vh >= Kh ? Xh(Bh[0] + bh, Bh[1] + xh, Bh[2] + Vh) : hh[oh(bh, xh, Vh)],
-           Vh = `${Oh.x},${Oh.z}`;
-         let vh = wh.get(Vh);
-         void 0 === vh && (vh = {
-           chunkX: Oh.x,
-           chunkZ: Oh.z,
-           heights: new Int32Array(Kh * Kh).fill(mh),
-           colours: new Uint8Array(Kh * Kh * 3)
-         }, wh.set(Vh, vh));
-         for (let kh = 0; kh < Kh; kh++)
-           for (let Vh = 0; Vh < Kh; Vh++)
-             for (let Oh = 0; Oh < Kh; Oh++) {
-               const Zh = hh[oh(kh, Vh, Oh)];
-               if (0 === Zh) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (em >= nm) break;
+         ym.push(Dm), em += Dm.cores, Fm = am
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1424-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1424-L1431) · [Before (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L159-L167)

```diff
-       if (0 === lh.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: Vh.name,
-         surface: {
-           positions: Int32Array.from(lh),
-           colours: Uint8Array.from(ih),
-           count: lh.length / 3
-         },
-         columnTops: [...wh.values()]
+       const bm = ym[ym.length - 1],
+         Vm = Ym.findLast(((mm, xm) => xm > Fm && em - bm.cores + mm.cores >= nm));
+       return void 0 !== Vm && (ym[ym.length - 1] = Vm), {
+         shortBy: Xm,
+         kind: "locked",
+         until: Km,
+         toEnd: ym,
+         upgradeTo: Om
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1440) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L172-L174)

```diff
-       if (0 === hh) return !0;
-       const bh = Zh.l[hh];
-       return void 0 === bh || bh.DW || bh.transTex || !1 === bh.solid
+       return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L178-L208` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1458-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1458-L1490) · [Before (L178-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L178-L208)

```diff
-       let bh = 1 / 0,
-         Bh = -1 / 0,
-         xh = 1 / 0,
-         Vh = -1 / 0;
-       for (const {
-           chunkX: Hh,
-           chunkZ: th,
-           heights: fh
-         }
-         of hh) fh.forEach(((hh, kh) => {
-         if (hh === mh) return;
-         const Oh = Hh * Kh + kh % Kh,
-           vh = th * Kh + Math.floor(kh / Kh);
-         bh = Math.min(bh, Oh), Bh = Math.max(Bh, Oh), xh = Math.min(xh, vh), Vh = Math.max(Vh, vh)
-       }));
-       const kh = Bh - bh + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       });
+       Km.current = {
+         arrived: gm,
+         onArrived: Ym,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L210-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1492) · [Before (L210-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L210-L222)

```diff
-         of hh) fh.forEach(((hh, bh) => {
-         const Vh = Hh * Kh + bh % Kh,
-           kh = th * Kh + Math.floor(bh / Kh),
-           Oh = Math.floor((kh - xh) / vh) * Zh + Math.floor((Bh - Vh) / vh);
-         hh === mh || hh <= Th[Oh] || (Th[Oh] = hh, Wh.data.set(Xh.subarray(3 * bh, 3 * bh + 3), 4 * Oh), Wh.data[4 * Oh + 3] = 255)
-       }));
-       return oh.putImageData(Wh, 0, 0), {
-         maxX: Bh,
-         minZ: xh,
-         width: Zh * vh,
-         depth: Rh * vh,
-         canvas: nh
-       }
+       }), [xm, Qm])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1501-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1501-L1507) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L225-L228)

```diff
-     function Yh() {
-       return new Promise((hh => {
-         setTimeout(hh, 0)
-       }))
+     function Xm(mm, xm, Qm) {
+       return (0, am.f)(mm, xm, function(mm) {
+         return 6e4 * Math.ceil(mm / 6e4)
+       }(Qm), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1510) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L231)

```diff
-   43713: (hh, bh, Bh) => {
+   10770: (mm, xm, Qm) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L233` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1512) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L233)

```diff
-       d: () => Vh
+       c: () => Xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L235-L240` → after: `L1514-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1514-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1514-L1530) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L235-L240)

```diff
-     var xh = Bh(43718);
-     async function Vh() {
-       const {
-         averageColors: hh
-       } = await Bh.e(9).then((() => Bh(40021)));
-       return new xh.e(hh)
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm, Qm) {
+       const Xm = (0, am.n)(mm, xm),
+         Om = Qm.map((mm => {
+           let {
+             membershipName: xm,
+             game: Qm
+           } = mm;
+           return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
+             membership: xm,
+             game: Qm.name
+           })
+         }));
+       return new Intl.ListFormat(Xm, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L243` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1533) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L243)

```diff
-   43718: (hh, bh, Bh) => {
+   10707: (mm, xm, Qm) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L245` → after: `L1535-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1535-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1535-L1536) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L245)

```diff
-       e: () => vh,
+       b: () => Km,
+       c: () => em,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L248-L257` → after: `L1539-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1539-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1539-L1550) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L248-L257)

```diff
-     var xh = Bh(10287);
-     const Vh = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       kh = [150, 150, 150],
-       Oh = -2147483648;
-     class vh {
-       constructor(hh) {
-         this.averages = hh, this.byId = new Map
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
+     class cm extends Xm.b {
+       constructor() {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
+           retries: xm ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L259-L267` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1552-L1553) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L259-L267)

```diff
-       get(hh) {
-         var bh, Bh, Oh, vh, Zh;
-         const Rh = this.byId.get(hh);
-         if (void 0 !== Rh) return Rh;
-         const nh = null !== (bh = null === (Bh = xh.l[hh]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "",
-           oh = nh.split("|")[0],
-           Wh = null !== (Oh = this.averages[nh]) && void 0 !== Oh ? Oh : this.averages[oh],
-           Th = null !== (vh = null !== (Zh = null === Wh || void 0 === Wh ? void 0 : Wh[0]) && void 0 !== Zh ? Zh : Vh[oh]) && void 0 !== vh ? vh : 0 === (null === Wh || void 0 === Wh ? void 0 : Wh.length) ? null : kh;
-         return this.byId.set(hh, Th), Th
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L269-L272` → after: `L1555-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1555-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1555-L1566) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L269-L272)

```diff
-       getDrawnIds() {
-         const hh = new Uint8Array(65536);
-         for (let bh = 1; bh < 65536; bh++) void 0 !== xh.l[bh] && null !== this.get(bh) && (hh[bh] = 1);
-         return hh
+       async end(mm) {
+         const xm = {
+             delegationId: mm
+           },
+           Qm = await this.send("/social/membercores/end", xm);
+         return "ended" === Qm.outcome && this.refresh(), Qm
+       }
+       async endLockNow(mm) {
+         const xm = {
+           delegationId: mm
+         };
+         await this.send("/social/membercores/end-lock-now", xm), this.refresh()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L274-L280` → after: `L1568-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1568-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1568-L1572) · [Before (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L274-L280)

```diff
-       drawPixel(hh, bh, Bh, xh, Vh, kh) {
-         const vh = function(hh, bh, Bh) {
-             const xh = hh - bh + (hh - Bh);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * xh))
-           }(xh, Vh === Oh ? xh : Vh, kh === Oh ? xh : kh),
-           Zh = this.get(Bh);
-         hh[bh] = Zh[0] * vh, hh[bh + 1] = Zh[1] * vh, hh[bh + 2] = Zh[2] * vh, hh[bh + 3] = 255
+       async send(mm, xm) {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L284` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1593) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L284)

```diff
-   10422: (hh, bh, Bh) => {
+   10712: (mm, xm, Qm) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L286-L287` → after: `L1595-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1595-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1595-L1600) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L286-L287)

```diff
-       d: () => Vh,
-       g: () => kh
+       c: () => Ym,
+       f: () => cm,
+       h: () => nm,
+       j: () => Km,
+       n: () => gm,
+       r: () => Om
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L289-L291` → after: `L1602-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1602-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1602-L1644) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L289-L291)

```diff
-     var xh = Bh(10324);
-     const Vh = "Air",
-       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+     var am = Qm(2833),
+       Xm = Qm(10716);
+ 
+     function Om(mm, xm) {
+       var Qm;
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
+     }
+ 
+     function nm(mm) {
+       return mm.flatMap((mm => {
+         const xm = (0, am.M)(mm.productId);
+         return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
+           cores: xm,
+           pkg: mm
+         }]
+       })).sort(((mm, xm) => mm.cores - xm.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L293-L294` → after: `L1646-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1646-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1646-L1658) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L293-L294)

```diff
-   43702: (hh, bh, Bh) => {
-     var xh = Bh(43708);
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L297-L299` → after: `L1661-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1661-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1661-L1677) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L297-L299)

```diff
-       for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
-         for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
-         Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+     }
+ 
+     function ym(mm) {
+       return (0, am.useMemo)((() => null === mm ? [] : (0, Ym.c)(mm)), [mm])
+     }
+ 
+     function em(mm) {
+       let {
+         subscription: xm,
+         reload: Qm
+       } = mm;
+       const am = ym(Km(xm) && (0, nm.storeChangesPlansHere)() ? xm.actions.changeTo : null);
+       return null === xm || 0 === am.length ? null : {
+         subscription: xm,
+         levels: am,
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L303-L311` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1680-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1680-L1692) · [Before (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L303-L311)

```diff
-     bh.size = Vh, bh.encode = function(hh, bh) {
-       bh || (bh = new Uint8Array(Vh(hh)));
-       for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
-         for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
-         for (; kh < Oh && xh >= 128;) bh[kh++] = 128 + (127 & xh), xh >>>= 7;
-         if (kh >= Oh) throw new Error("RLE buffer overflow");
-         for (bh[kh++] = xh, Bh >>>= 0; kh < Oh && Bh >= 128;) bh[kh++] = 128 + (127 & Bh), Bh >>>= 7;
-         if (kh >= Oh) throw new Error("RLE buffer overflow");
-         bh[kh++] = Bh
+ 
+     function Fm(mm) {
+       let {
+         subscription: xm
+       } = mm;
+       const Qm = Km(xm),
+         am = ym(Qm ? xm.actions.changeAtRenewalTo : null),
+         Om = Qm ? xm.info.pendingProductId : null,
+         nm = null === Om ? null : (0, Xm.M)(Om);
+       return null === xm || 0 === am.length && null === nm ? null : {
+         subscription: xm,
+         levels: am,
+         movingTo: nm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L313-L321` → after: `L1694-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1694-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L1694-L1889) · [Before (L313-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L313-L321)

```diff
-       return bh
-     }, bh.decode = function(hh, bh) {
-       for (var Bh, xh, Vh, kh, Oh = bh.length, vh = hh.length, Zh = 0, Rh = 0; Rh < vh;) {
-         for (Bh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Bh += (127 & hh[Rh++]) << xh, xh += 7;
-         if (Bh += hh[Rh++] << xh, Rh >= vh) throw new Error("RLE buffer underrun");
-         if (Zh + Bh > Oh) throw new Error("Chunk buffer overflow");
-         for (Vh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Vh += (127 & hh[Rh++]) << xh, xh += 7;
-         if (Rh >= vh) throw new Error("RLE buffer underrun");
-         for (Vh += hh[Rh++] << xh, kh = 0; kh < Bh; ++kh) bh[Zh++] = Vh
+     }
+     const bm = {
+       placementId: Xm.O,
+       plan: {
+         item: Xm.O
+       },
+       loadPreview: null
+     };
+ 
+     function Vm(mm) {
+       let {
+         inPopup: xm = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qm = (0, nm.useMemberCorePlansSold)(),
+         {
+           offer: Km,
+ ... (180 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L326-L342` → after: `L2087-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L2087-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L2087-L2126) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L326-L342)

```diff
-   43708: (hh, bh) => {
-     function Bh(hh) {
-       var bh = 32;
-       return (hh &= -hh) && bh--, 65535 & hh && (bh -= 16), 16711935 & hh && (bh -= 8), 252645135 & hh && (bh -= 4), 858993459 & hh && (bh -= 2), 1431655765 & hh && (bh -= 1), bh
-     }
-     bh.INT_BITS = 32, bh.INT_MAX = 2147483647, bh.INT_MIN = -1 << 31, bh.sign = function(hh) {
-       return (hh > 0) - (hh < 0)
-     }, bh.abs = function(hh) {
-       var bh = hh >> 31;
-       return (hh ^ bh) - bh
-     }, bh.min = function(hh, bh) {
-       return bh ^ (hh ^ bh) & -(hh < bh)
-     }, bh.max = function(hh, bh) {
-       return hh ^ (hh ^ bh) & -(hh < bh)
-     }, bh.isPow2 = function(hh) {
-       return !(hh & hh - 1) && !!hh
- ... (1 more removed lines; see GitHub link above)
+   10417: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Dm,
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
+     });
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L2128-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L2128-L2145) · [Before (L344-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L344-L363)

```diff
-       return bh = (hh > 65535) << 4, bh |= Bh = ((hh >>>= bh) > 255) << 3, bh |= Bh = ((hh >>>= Bh) > 15) << 2, (bh |= Bh = ((hh >>>= Bh) > 3) << 1) | (hh >>>= Bh) >> 1
-     }, bh.log10 = function(hh) {
-       return hh >= 1e9 ? 9 : hh >= 1e8 ? 8 : hh >= 1e7 ? 7 : hh >= 1e6 ? 6 : hh >= 1e5 ? 5 : hh >= 1e4 ? 4 : hh >= 1e3 ? 3 : hh >= 100 ? 2 : hh >= 10 ? 1 : 0
-     }, bh.popCount = function(hh) {
-       return 16843009 * ((hh = (858993459 & (hh -= hh >>> 1 & 1431655765)) + (hh >>> 2 & 858993459)) + (hh >>> 4) & 252645135) >>> 24
-     }, bh.countTrailingZeros = Bh, bh.nextPow2 = function(hh) {
-       return hh += 0 === hh, --hh, hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) + 1
-     }, bh.prevPow2 = function(hh) {
-       return hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) - (hh >>> 1)
-     }, bh.parity = function(hh) {
-       return hh ^= hh >>> 16, hh ^= hh >>> 8, hh ^= hh >>> 4, 27030 >>> (hh &= 15) & 1
-     };
-     var xh = new Array(256);
-     ! function(hh) {
-       for (var bh = 0; bh < 256; ++bh) {
-         var Bh = bh,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10716: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       let Qm = function(mm) {
+         let xm = 0;
+         for (const {
+             cores: Qm
+           }
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/177.js#L2147) · [Before (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/177.js#L365-L377)

```diff
-     }(xh), bh.reverse = function(hh) {
-       return xh[255 & hh] << 24 | xh[hh >>> 8 & 255] << 16 | xh[hh >>> 16 & 255] << 8 | xh[hh >>> 24 & 255]
-     }, bh.interleave2 = function(hh, bh) {
-       return (hh = 1431655765 & ((hh = 858993459 & ((hh = 252645135 & ((hh = 16711935 & ((hh &= 65535) | hh << 8)) | hh << 4)) | hh << 2)) | hh << 1)) | (bh = 1431655765 & ((bh = 858993459 & ((bh = 252645135 & ((bh = 16711935 & ((bh &= 65535) | bh << 8)) | bh << 4)) | bh << 2)) | … [truncated]
-     }, bh.deinterleave2 = function(hh, bh) {
-       return (hh = 65535 & ((hh = 16711935 & ((hh = 252645135 & ((hh = 858993459 & ((hh = hh >>> bh & 1431655765) | hh >>> 1)) | hh >>> 2)) | hh >>> 4)) | hh >>> 16)) << 16 >> 16
-     }, bh.interleave3 = function(hh, bh, Bh) {
-       return hh = 1227133513 & ((hh = 3272356035 & ((hh = 251719695 & ((hh = 4278190335 & ((hh &= 1023) | hh << 16)) | hh << 8)) | hh << 4)) | hh << 2), (hh |= (bh = 1227133513 & ((bh = 3272356035 & ((bh = 251719695 & ((bh = 4278190335 & ((bh &= 1023) | bh << 16)) | bh << 8)) | b … [truncated]
-     }, bh.deinterleave3 = function(hh, bh) {
-       return (hh = 1023 & ((hh = 4278190335 & ((hh = 251719695 & ((hh = 3272356035 & ((hh = hh >>> bh & 1227133513) | hh >>> 2)) | hh >>> 4)) | hh >>> 8)) | hh >>> 16)) << 22 >> 22
-     }, bh.nextCombination = function(hh) {
-       var bh = hh | hh - 1;
-       return bh + 1 | (~bh & -~bh) - 1 >>> Bh(hh) + 1
+       return am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L91) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   44317: (hh, bh, Bh) => {
+   43708: (mm, xm, Qm) => {
+     var am = Qm(43712);
+ 
+     function Xm(mm) {
+       for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
+         for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
+         Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
+       }
+       return Xm
+     }
+     xm.size = Xm, xm.encode = function(mm, xm) {
+       xm || (xm = new Uint8Array(Xm(mm)));
+       for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
+         for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
+         for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
+         if (Om >= nm) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L8` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L93-L95) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => xh,
-       textureAnimationData: () => Vh.s,
-       textureNameToIndex: () => Vh.t
+       emptyColumnHeight: () => tm,
+       loadHeatmapSchematic: () => Jm,
+       readSchematicBlocks: () => Am
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L10-L13` → after: `L97-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L97-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L97-L318) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L10-L13)

```diff
-     const xh = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((hh => [hh, `${hh}_block`])));
-     var Vh = Bh(10287)
-   },
-   10422: (hh, bh, Bh) => {
+     var am = Qm(4231),
+       Xm = Qm.n(am),
+       Om = Qm(4201),
+       nm = Qm(43708),
+       gm = Qm(898),
+       Ym = Qm(10442),
+       cm = Qm(43718);
+     const Km = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L16` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L320) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L16)

```diff
-       d: () => Vh,
-       g: () => kh
+       e: () => Xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L18` → after: `L322-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L322-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L322-L376) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L18)

```diff
-     var xh = Bh(10324);
+     var am = Qm(43721);
+     async function Xm() {
+       const {
+         averageColors: mm
+       } = await Qm.e(9).then((() => Qm(40004)));
+       return new am.e(mm)
+     }
+   },
+   43721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       f: () => nm
+     });
+     var am = Qm(10442);
+     const Xm = {
+         Water: [63, 118, 228],
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L20` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/178.js#L378) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/178.js#L20)

```diff
-       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   43419: (hh, bh, Bh) => {
+   44299: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L11)

```diff
-       getBlockFaces: () => Wh,
-       getBlockTextureUrl: () => Th,
-       getIngameIconUrl: () => fh,
-       getItemIconUrl: () => th,
-       getItemTextureUrl: () => Hh,
-       getParticleTextureUrl: () => Xh
+       FORMER_BLOCK_IMAGE_NAMES: () => am,
+       textureAnimationData: () => Xm.n,
+       textureNameToIndex: () => Xm.q
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L10-L11) · [Before (L13-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L13-L81)

```diff
-     var xh = Bh(10368),
-       Vh = Bh(10283),
-       kh = Bh(14200),
-       Oh = Bh(6658);
-     const vh = new Set,
-       Zh = new Set;
-     let Rh = null;
- 
-     function nh(hh) {
-       vh.has(hh) || (vh.add(hh), Zh.add(hh), Rh ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Zh.size} names`, [...Zh]), Zh.clear(), Rh = null
-       }), 1e3))
-     }
- 
-     function oh(hh, bh) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const am = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
+     var Xm = Qm(10442)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L13) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L83)

```diff
-   10438: (hh, bh, Bh) => {
+   10575: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L15-L16) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L85)

```diff
-       c: () => xh
+       e: () => Xm,
+       i: () => Om
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/179.js#L18-L20) · [Before (L87-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/179.js#L87-L245)

```diff
-     const xh = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L12` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L11) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L12)

```diff
-   42840: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => fh,
-       g: () => Kh,
-       i: () => Th,
-       l: () => wh,
-       m: () => Wh,
-       o: () => mh,
-       p: () => Xh
+   43434: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getBlockFaces: () => em,
+       getBlockTextureUrl: () => Fm,
+       getIngameIconUrl: () => Dm,
+       getItemIconUrl: () => Vm,
+       getItemTextureUrl: () => bm,
+       getParticleTextureUrl: () => um
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L14-L24` → after: `L13-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L13-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L13-L57) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L14-L24)

```diff
-     var xh = Bh(39752),
-       Vh = Bh(4905),
-       kh = Bh(4907),
-       Oh = Bh(13446),
-       vh = Bh(1910),
-       Zh = Bh(7166),
-       Rh = Bh(52),
-       nh = Bh(66),
-       oh = Bh(1364);
- 
-     function Wh() {
+     var am = Qm(10523),
+       Xm = Qm(10439),
+       Om = Qm(14164),
+       nm = Qm(6807);
+     const gm = new Set,
+       Ym = new Set;
+     let cm = null;
+ 
+     function Km(mm) {
+       gm.has(mm) || (gm.add(mm), Ym.add(mm), cm ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${Ym.size} names`, [...Ym]), Ym.clear(), cm = null
+       }), 1e3))
+     }
+ 
+     function ym(mm, xm) {
+       try {
+ ... (29 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L26-L92` → after: `L59-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L59-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L59-L80) · [Before (L26-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L26-L92)

```diff
-       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
-         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
-       })
-     }
- 
-     function Th(hh) {
-       var bh;
-       let {
-         show: Bh
-       } = hh;
-       (0, vh.i)(Vh.g, (0, Vh.F)());
-       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
-       return (0, Rh.useEffect)((() => {
-         var hh;
-         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
-       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
- ... (51 more removed lines; see GitHub link above)
+       const Qm = Xm.f[mm];
+       return ym(null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.itemTexture) && void 0 !== xm ? xm : "string" === typeof(null === Qm || void 0 === Qm ? void 0 : Qm.textureInfo) ? Qm.textureInfo : mm, nm.i.ITEM)
+     }
+ 
+     function Vm(mm) {
+       var xm, Qm;
+       return Xm.f[mm] ? null !== (xm = null === (Qm = em(mm)) || void 0 === Qm ? void 0 : Qm.top) && void 0 !== xm ? xm : bm(mm) : null
+     }
+ 
+     function Dm(mm) {
+       return ym(mm, nm.i.ICON)
+     }
+ 
+     function um(mm) {
+       try {
+         return Object(function() {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L95-L268` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L83) · [Before (L95-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L95-L268)

```diff
-   39752: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => kh
-     });
-     var xh = Bh(7502),
-       Vh = Bh(7492);
- 
-     function kh(hh) {
-       let {
-         children: bh,
-         showing: Bh,
-         globallyUniqueKey: kh,
-         alwaysMountChildren: Oh = !1,
-         doGameplayStartStopOnShow: vh = !0,
-         keepsMovement: Zh = !1
-       } = hh;
- ... (158 more removed lines; see GitHub link above)
+   10594: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L313-L518` → after: `L88-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L88-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L88-L186) · [Before (L313-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L313-L518)

```diff
-       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
-       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
-       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
-       carrot: th,
-       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
-       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
-       combat_1: fh,
-       cow: vh,
-       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
-       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
-       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
-       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
-       farm: Bh(31244),
-       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
-       fishing: xh,
-       fishing_1: xh,
- ... (190 more removed lines; see GitHub link above)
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
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L520-L525` → after: `L188-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L188-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/180.js#L188-L203) · [Before (L520-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/180.js#L520-L525)

```diff
-       }), [hh, bh, Bh, vh]);
-       return {
-         view: Zh,
-         zoomBy: bh => {
-           const Bh = hh.current;
-           Bh && Rh((hh => (0, Vh.n)(hh, bh, .5, .5, (0, Vh.f)(Bh.clientWidth, Bh.clientHeight, vh))))
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   10516: (hh, bh, Bh) => {
+   42764: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L6-L7)

```diff
-       e: () => vh,
-       h: () => Zh
+       b: () => Dm,
+       c: () => Pm,
+       f: () => Fm,
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L14-L29) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var xh = Bh(5596),
-       Vh = Bh(4715),
-       kh = Bh(5781),
-       Oh = Bh(1364);
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
+ 
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       })
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L34) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L16)

```diff
-         item: bh
+         show: Qm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L36-L44) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L18-L42)

```diff
-       if ("giftVoucher" === bh.kind) {
-         const hh = (0, xh.c)(bh.pack);
-         return null === hh ? null : (0, Oh.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: hh,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Bh = function(hh) {
-         switch (hh.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: hh.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L49-L51) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L46-L66)

```diff
-     function Zh(hh, bh) {
-       switch (hh.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: bh("metaInventory:xpBoostTitle", {
-               multiplier: hh.multiplier
-             }), detail: bh("metaInventory:xpBoostDetail", {
-               minutes: hh.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L56) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L105)

```diff
-         item: bh,
-         close: Bh
+         placement: xm = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L58-L64) · [Before (L107-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L107-L232)

```diff
-       const {
-         t: xh
-       } = (0, Rh.D)(), {
-         userContext: Vh
-       } = (0, fh.e)(), {
-         friends: kh
-       } = (0, mh.n)(), vh = (0, Oh.useMemo)((() => (0, mh.g)(kh).slice(0, 5)), [kh]), [Zh, Wh] = (0, Oh.useState)(""), [Th, th] = (0, Oh.useState)(null), [Xh, wh] = (0, Oh.useState)(null), Jh = (0, Oh.useRef)(null), Sh = (0, Lh.k)(), {
-         suggestions: ah,
-         loaded: Nh
-       } = (0, Lh.m)({
-         selfName: Vh.getPlayerName(),
-         max: Sh ? void 0 : 0
-       }), [gh, Fh] = (0, Oh.useState)(null), {
-         showPicker: sh,
-         showChooseFriendLink: qh,
-         typeNameInstead: zh,
- ... (110 more removed lines; see GitHub link above)
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L68-L91) · [Before (L237-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L237-L244)

```diff
-     function ah(hh, bh, Bh) {
-       if (null === hh.expiresAt) return bh("metaInventory:noExpiry");
-       if (hh.expiresAt <= Bh) return bh("metaInventory:expired");
-       const xh = (0, Sh.e)(Math.ceil((hh.expiresAt - Bh) / 6e4));
-       return "blockPass" === hh.source ? bh("metaInventory:expiresWithSeason", {
-         time: xh
-       }) : bh("metaInventory:expiresIn", {
-         time: xh
+     function um(mm) {
+       return (0, Ym.d)(Vm(mm))
+     }
+ 
+     function Pm(mm) {
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
+     }
+     const tm = new Ym.b;
+ 
+     function Jm() {
+       const mm = (0, Ym.d)(tm);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L94-L100) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L247)

```diff
-     var Nh = Bh(10518);
+   },
+   39728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(7666),
+       Xm = Qm(7656);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L109) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L251-L253)

```diff
-         item: bh,
-         busy: Bh,
-         onAct: xh
+         children: xm,
+         showing: Qm,
+         globallyUniqueKey: Om,
+         alwaysMountChildren: nm = !1,
+         doGameplayStartStopOnShow: gm = !0,
+         keepsMovement: Ym = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L111) · [Before (L255-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L255-L276)

```diff
-       const {
-         t: Vh
-       } = (0, Rh.D)(), kh = () => {
-         xh(bh)
-       };
-       switch (bh.kind) {
-         case "xpBoost":
-           return (0, Ih.jsx)(Hh.l, {
-             className: "MetaInventoryItemAction",
-             disabled: Bh,
-             onClick: kh,
-             children: Vh("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, Ih.jsx)(Hh.c, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L113-L140) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L278)

```diff
-     const Fh = new Set;
+   },
+   13482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Xm
+     });
+     let am = null;
+     const Xm = function(mm) {
+         const xm = {
+           cycle: mm,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return am = xm, () => {
+           am === xm && (am = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L144-L146) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L282-L285)

```diff
-         stack: bh,
-         busy: Bh,
-         newIds: xh,
-         onAct: Vh
+         zoom: xm,
+         zoomInLabel: Qm,
+         zoomOutLabel: nm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L296-L316` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L149-L155) · [Before (L296-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L296-L316)

```diff
-         className: "MetaInventoryItem",
-         "data-click-sound": "on",
-         onClick: th,
-         children: [oh && (0, Ih.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: kh("metaInventory:new")
-         }), (0, Ih.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, Ih.jsx)(ph.e, {
-             item: nh
-           }), bh.items.length > 1 && (0, Ih.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", bh.items.length]
-           })]
-         }), (0, Ih.jsxs)("div", {
-           ...(0, Hh.ib)(),
- ... (5 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": Qm,
+           disabled: xm.view.zoom >= am.e,
+           onClick: () => {
+             xm.zoomBy(Om)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L318-L332` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L157-L163) · [Before (L318-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L318-L332)

```diff
-           children: [(0, Ih.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: Wh
-           }), (0, Ih.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: Th
-           }), vh && (0, Ih.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: ah(nh, kh, Date.now())
-           })]
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           "data-click-sound": "off",
-           onClick: hh => {
-             hh.stopPropagation()
+           children: "+"
+         }), (0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": nm,
+           disabled: xm.view.zoom <= 1,
+           onClick: () => {
+             xm.zoomBy(1 / Om)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L334-L338` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L165) · [Before (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L334-L338)

```diff
-           children: (0, Ih.jsx)(gh, {
-             item: nh,
-             busy: Bh,
-             onAct: Vh
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L345` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L278) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L345)

```diff
-         boost: bh
+         icon: xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L347-L349` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L280-L282) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L347-L349)

```diff
-       const {
-         t: Bh
-       } = (0, Rh.D)();
+       const Qm = (0, am.useCallback)((mm => {
+         null === mm || void 0 === mm || mm.replaceChildren((0, Xm.c)(xm))
+       }), [xm]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L351-L355` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L284-L285) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L351-L355)

```diff
-         className: "MetaInventorySectionNote",
-         children: Bh("metaInventory:running", {
-           multiplier: bh.multiplier,
-           minutes: Math.max(1, Math.ceil(bh.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Qm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L360-L382` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L406) · [Before (L360-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L360-L382)

```diff
-       let {
-         title: bh,
-         stacks: Bh,
-         busy: xh,
-         newIds: Vh,
-         onAct: kh,
-         note: Oh
-       } = hh;
-       return 0 === Bh.length ? null : (0, Ih.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, Ih.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [bh, Oh]
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Bh.map((hh => (0, Ih.jsx)(sh, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(Jm, mm) || mm.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L385` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L409-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L409-L426) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L385)

```diff
-     function ch() {
+     function km(mm) {
+       var xm;
+       const Qm = null !== (xm = Jm[mm]) && void 0 !== xm ? xm : mm.startsWith("npc_") ? nm : bm;
+       if ("portal" !== mm) return Am(Qm, "SkyblockMapIcon");
+       const am = document.createElement("span");
+       am.className = "SkyblockMapIcon Portal";
+       const Xm = document.createElement("span");
+       return Xm.className = "SkyblockMapIconTint", Xm.style.maskImage = Xm.style.webkitMaskImage = `url("${ym}")`, am.append(Am(Qm, "SkyblockMapIconLayer"), Xm, Am(ym, "SkyblockMapIconLayer SkyblockMapIconShade")), am
+     }
+   },
+   66282: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(6390),
+       Xm = Qm(1469);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L388-L399` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L429-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L429-L460) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L388-L399)

```diff
-       } = (0, Rh.D)(), bh = (0, Th.useNavigatePreserveSearch)(), {
-         userContext: Bh,
-         isUserContextUpdating: xh
-       } = (0, fh.e)(), Kh = (0, dh.u)(Bh), mh = (0, dh.k)(), [lh, Ch] = (0, Oh.useState)(!1), ih = (0, th.c)(), Yh = (0, dh.q)();
-       (0, Oh.useEffect)((() => {
-         Yh && bh((0, vh.e)({
-           name: Bh.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [Yh, bh, Bh]);
-       const [Qh, Lh] = (0, Oh.useState)(null);
+       } = (0, Xm.A)();
+       (0, am.b)(15e3, Qm);
+       const nm = Math.ceil((xm - Date.now()) / 6e4);
+       return nm <= 0 ? Om(mm.rotatesSoon) : nm < 60 ? Om(mm.rotatesMinutes, {
+         minutes: String(nm)
+       }) : Om(mm.rotatesHours, {
+         hours: String(Math.floor(nm / 60)),
+         minutes: String(nm % 60)
+       })
+     }
+   },
+   66215: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(14117);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L401` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L462) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L401)

```diff
-         Lh(null)
+         cm(Xm.f)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L403-L452` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L464-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L464-L471) · [Before (L403-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L403-L452)

```diff
-         if (null === Kh || null !== Qh) return;
-         const hh = Kh.items.filter((hh => hh.isNew));
-         Lh(hh.length < Kh.items.length ? new Set(hh.map((hh => hh.id))) : Fh), (0, dh.j)(Bh, !0)
-       }), [Kh, Qh, Bh]);
-       const ph = async hh => {
-         if ("giftVoucher" !== hh.kind) {
-           if (Ch(!0), "xpBoost" === hh.kind) {
-             const bh = await (0, dh.p)(Bh, hh.id);
-             nh.f.showMessage("used" === bh ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(hh.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${bh}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => (0, Xm.j)(Qm.clientWidth, Qm.clientHeight, gm),
+           Ym = mm => {
+             const xm = Qm.getBoundingClientRect();
+             return {
+               x: (mm.clientX - xm.left) / xm.width,
+               y: (mm.clientY - xm.top) / xm.height
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L454-L519` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L473-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L473-L527) · [Before (L454-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L454-L519)

```diff
-           })
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, Ih.jsx)(Hh.b, {
-             onClick: ih,
-             children: hh("general:back")
-           })
-         }), (0, Ih.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, Ih.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, Ih.jsx)(Xh.e, {}), hh("metaInventory:title")]
-           }), sh && (0, Ih.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, Ih.jsx)(Wh.c, {})
-           }), null === Kh && !sh && (0, Ih.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           Km = new Map;
+         let ym = {
+             x: 0,
+             y: 0
+           },
+           em = !1,
+           Fm = 0;
+         const bm = mm => {
+             mm.preventDefault();
+             const xm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * mm.deltaY : mm.deltaY,
+               Qm = Ym(mm);
+             cm((mm => (0, Xm.t)(mm, Math.exp(-xm * nm), Qm.x, Qm.y, am())))
+           },
+           Vm = mm => {
+             "mouse" === mm.pointerType && 0 !== mm.button || (Km.set(mm.pointerId, Ym(mm)), 1 === Km.size && (ym = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L522` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L530-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L530-L716) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L522)

```diff
-   10518: (hh, bh, Bh) => {
+   10667: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       f: () => nm
+     });
+     const am = [{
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
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L524-L530` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L718-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L718-L737) · [Before (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L524-L530)

```diff
-       switch (hh.kind) {
-         case "giftVoucher":
-           return `voucher:${hh.pack}`;
-         case "xpBoost":
-           return `boost:${hh.multiplier}:${hh.minutes}`;
-         case "gameGold":
-           return `gold:${hh.currency}:${hh.amount}`
+       let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof mm) {
+         if (!Number.isFinite(mm)) return "0";
+         if (Math.abs(mm) < 100) {
+           const xm = mm < 0 ? "-" : "",
+             Qm = Math.abs(mm);
+           return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         xm = BigInt(Math.floor(mm))
+       } else xm = mm;
+       const Xm = xm < 0n ? -xm : xm,
+         Om = xm < 0n ? "-" : "",
+         nm = Xm.toString();
+       if (nm.length <= Qm) return `${Om}${nm}`;
+       const gm = 3 * Math.floor((nm.length - 1) / 3);
+       if (gm < 3) return `${Om}${nm}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L535-L548` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L763-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L763-L767) · [Before (L535-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L535-L548)

```diff
-       const bh = new Map;
-       for (const Vh of hh) {
-         var Bh;
-         const hh = xh(Vh);
-         bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
-       }
-       return [...bh.entries()].map((hh => {
-         let [bh, Bh] = hh;
-         return {
-           key: bh,
-           items: [...Bh].sort(((hh, bh) => {
-             var Bh, xh;
-             return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
-           }))
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L550` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L769-L775) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L550)

```diff
-       }))
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L556` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L778-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L778-L807) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/181.js#L556)

```diff
-   10514: () => {}
+   23153: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25198: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27611: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29312: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31002: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31011: mm => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   10516: (hh, bh, Bh) => {
+   10691: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L6-L7)

```diff
-       e: () => vh,
-       h: () => Zh
+       d: () => gm,
+       e: () => Ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L12)

```diff
-     var xh = Bh(5596),
-       Vh = Bh(4715),
-       kh = Bh(5781),
-       Oh = Bh(1364);
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L19)

```diff
-         const hh = (0, xh.c)(bh.pack);
+         const mm = (0, am.b)(xm.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L41)

```diff
-       return null === Bh ? null : (0, Oh.jsx)(kh.b, {
+       return null === Qm ? null : (0, nm.jsx)(Om.d, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L50)

```diff
-             title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
+             title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L62)

```diff
-             title: bh(`metaInventory:goldTitle_${hh.currency}`, {
+             title: xm(`metaInventory:goldTitle_${mm.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L64)

```diff
-             }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
+             }), detail: xm(`metaInventory:goldArrives_${mm.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L69-L71) · [Before (L69-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L69-L105)

```diff
-   10518: (hh, bh, Bh) => {
-     function xh(hh) {
-       switch (hh.kind) {
-         case "giftVoucher":
-           return `voucher:${hh.pack}`;
-         case "xpBoost":
-           return `boost:${hh.multiplier}:${hh.minutes}`;
-         case "gameGold":
-           return `gold:${hh.currency}:${hh.amount}`
-       }
-     }
- 
-     function Vh(hh) {
-       const bh = new Map;
-       for (const Vh of hh) {
-         var Bh;
- ... (21 more removed lines; see GitHub link above)
+   10675: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L114` → after: `L73-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L73-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L73-L81) · [Before (L107-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L107-L114)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1535),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(39456),
-       Zh = Bh(1388),
-       Rh = Bh(1924),
-       nh = Bh(2240),
+     Qm(10682);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(727),
+       Ym = Qm(7912),
+       cm = Qm(1469),
+       Km = Qm(2196),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L116` → after: `L83-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L83-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L83-L100) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L116)

```diff
-       Wh = Bh(1364);
+       em = Qm(1949),
+       Fm = Qm(2007),
+       bm = Qm(1934),
+       Vm = Qm(7978),
+       Dm = Qm(1394),
+       um = Qm(7333),
+       Pm = Qm(1518),
+       tm = Qm(2177),
+       Jm = Qm(1805),
+       Am = Qm(4893),
+       Zm = Qm(3999),
+       km = Qm(1577),
+       om = Qm(2307),
+       Sm = Qm(6122),
+       Tm = Qm(6124),
+       rm = Qm(10691),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L104-L105) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L121-L123)

```diff
-         onRenamed: Bh,
-         passEscape: Th = !1,
-         autoFocus: Hh = !1
+         item: xm,
+         close: Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L109) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L127)

```diff
-       } = (0, kh.D)(), {
+       } = (0, cm.A)(), {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L111-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L111-L192) · [Before (L129-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L129-L163)

```diff
-       } = (0, Zh.e)(), [Xh, Kh] = (0, xh.useState)(null !== (bh = fh.getPlayerName()) && void 0 !== bh ? bh : ""), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), ih = (0, xh.useRef)(null), Yh = (0, xh.useRef)(Bh);
-       Yh.current = Bh;
-       const Qh = (0, xh.useRef)(!0);
- 
-       function Lh(hh) {
-         hh !== Xh && ((0, Vh.p)(hh) ? (hh = (0, Vh.t)(hh), wh(th("homePage:nameCharacters"))) : wh(null), ih.current && (ih.current.value = hh), Kh(hh))
-       }
-       return (0, xh.useEffect)((() => (Qh.current = !0, () => {
-         Qh.current = !1
-       })), []), (0, xh.useEffect)((() => {
-         var hh;
-         Kh(null !== (hh = fh.getPlayerName()) && void 0 !== hh ? hh : "")
-       }), [fh]), (0, xh.useEffect)((() => {
-         const hh = ih.current;
-         Hh && hh && (hh.focus(), hh.setSelectionRange(hh.value.length, hh.value.length))
-       }), []), (0, Wh.jsxs)(Wh.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Dm.d)(), {
+         friends: Om
+       } = (0, tm.i)(), gm = (0, nm.useMemo)((() => (0, tm.e)(Om).slice(0, 5)), [Om]), [Ym, em] = (0, nm.useState)(""), [Fm, Vm] = (0, nm.useState)(null), [um, Jm] = (0, nm.useState)(null), Gm = (0, nm.useRef)(null), fm = (0, Tm.j)(), {
+         suggestions: hm,
+         loaded: Um
+       } = (0, Tm.l)({
+         selfName: Xm.getPlayerName(),
+         max: fm ? void 0 : 0
+       }), [Nm, wm] = (0, nm.useState)(null), {
+         showPicker: Im,
+         showChooseFriendLink: Em,
+         typeNameInstead: Bm,
+         chooseFriendInstead: pm
+       } = (0, Tm.f)({
+         pickerOn: fm,
+         suggestions: hm,
+ ... (66 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L194) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L165)

```diff
-                 Lh((0, Vh.e)())
+                 lm(mm.name)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L196-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L196-L216) · [Before (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L167-L177)

```diff
-               children: (0, Wh.jsx)(oh.b, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !Oh.featureFlags.canChangeName && (0, Wh.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, Vh.c)(Xh, !Oh.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, Wh.jsx)(Rh.c, {
-             className: "ChooseNameButton",
-             disabled: lh || Xh === fh.getPlayerName(),
+               children: am("metaInventory:gift")
+             })
+           }, mm.name)))
+         }), !Im && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, sm.jsx)(om.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Gm,
+             placeholderText: am("metaInventory:giftSearch"),
+             maxLength: Pm.g,
+             ariaLabel: am("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: mm => {
+               em(mm)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L218) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L179-L187)

```diff
-               Xh.length < Vh.l ? wh(th("homePage:changeNameMinLengthError", {
-                 length: Vh.l
-               })) : Xh.length > Vh.h ? wh(th("homePage:changeNameMaxLengthError", {
-                 length: Vh.h
-               })) : (Ch(!0), wh(null), (0, vh.e)(fh, Xh).then((hh => {
-                 var bh;
-                 "changed" === hh.outcome && (null === (bh = Yh.current) || void 0 === bh || bh.call(Yh, hh.name));
-                 Qh.current && (Ch(!1), "taken" === hh.outcome ? wh(th("homePage:nameTaken")) : "refused" === hh.outcome ? wh(hh.message) : "failed" === hh.outcome && wh(th((0, vh.d)(hh.failure))))
-               })))
+               lm(Ym)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L220) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L189)

```diff
-             children: th("general:choose")
+             children: am("metaInventory:gift")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L222-L231) · [Before (L191-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L191-L289)

```diff
-         }), mh && (0, Wh.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: mh
-         })]
-       })
-     }
-   },
-   39468: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => oh,
-       f: () => nh
-     });
-     var xh = Bh(1467),
-       Vh = Bh(87),
-       kh = Bh(7686),
-       Oh = Bh(1388),
- ... (83 more removed lines; see GitHub link above)
+         }), Em && (0, sm.jsx)(Sm.d, {
+           disabled: null !== Fm,
+           onClick: () => {
+             em(""), Jm(null), pm()
+           }
+         }), null !== um && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, sm.jsx)(ym.d, {
+             name: "triangle-exclamation"
+           }), " ", um]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L235) · [Before (L293-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L293-L296)

```diff
-     var Ih = Bh(10744),
-       Jh = Bh(7512),
-       Sh = Bh(1965),
-       ah = Bh(10637);
+     var fm = Qm(6017);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L238-L244) · [Before (L299-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L299-L347)

```diff
-       return Sh.c.setProfileVisibility(hh, bh, Bh)
-     }
-     var gh = Bh(10628),
-       Fh = Bh(2699),
-       sh = Bh(7058),
-       qh = Bh(87),
-       zh = Bh(7526),
-       ch = Bh(39449);
- 
-     function Dh(hh) {
-       let {
-         player: bh,
-         isEditing: Bh,
-         onEdit: xh,
-         onClose: Vh,
-         onRenamed: kh
- ... (33 more removed lines; see GitHub link above)
+       if (null === mm.expiresAt) return xm("metaInventory:noExpiry");
+       if (mm.expiresAt <= Qm) return xm("metaInventory:expired");
+       const am = (0, fm.c)(Math.ceil((mm.expiresAt - Qm) / 6e4));
+       return "blockPass" === mm.source ? xm("metaInventory:expiresWithSeason", {
+         time: am
+       }) : xm("metaInventory:expiresIn", {
+         time: am
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L247) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L350-L354)

```diff
-     var jh = Bh(1334),
-       eh = Bh(4732),
-       Gh = Bh(39464),
-       yh = Bh(2150);
-     const Ph = 3e3;
+     var Um = Qm(10693);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L251-L253) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L358-L361)

```diff
-         previewRef: bh,
-         isProfileLoading: Bh,
-         isPageReady: Vh,
-         onClosed: kh
+         item: xm,
+         busy: Qm,
+         onAct: am
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L257-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L257-L274) · [Before (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L365-L373)

```diff
-       } = (0, Yh.D)(), {
-         userContext: vh
-       } = (0, Th.e)(), Zh = (0, jh.i)(), Rh = (0, xh.useRef)(null);
-       (0, xh.useEffect)((() => {
-         var hh;
-         const Bh = Rh.current;
-         !Zh && Bh && (Rh.current = null, null !== (hh = bh.current) && void 0 !== hh && hh.isReady() && bh.current.setAllCosmetics(vh.getPlayerCosmetics()), Bh.whenSaved().then((hh => {
-           "saved" === hh ? kh() : "failed" === hh && yh.f.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, cm.A)(), Om = () => {
+         am(xm)
+       };
+       switch (xm.kind) {
+         case "xpBoost":
+           return (0, sm.jsx)(bm.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+             onClick: Om,
+             children: Xm("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, sm.jsx)(bm.f, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L276) · [Before (L375-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L375-L403)

```diff
-         })))
-       }), [Zh]);
-       const nh = () => {
-           Rh.current = (0, Gh.h)(), (0, eh.d)("profile")
-         },
-         oh = (0, xh.useRef)(null);
-       return (0, xh.useEffect)((() => {
-         Zh && (oh.current = null)
-       }), [Zh]), (0, xh.useEffect)((() => {
-         if (!Vh || null === oh.current) return;
-         const hh = setTimeout((() => {
-           var hh;
-           const bh = performance.now() - (null !== (hh = oh.current) && void 0 !== hh ? hh : -1 / 0);
-           oh.current = null, bh <= Ph && nh()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L278) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L405-L408)

```diff
-     var Uh = Bh(2861),
-       Ah = Bh(2981),
-       Mh = Bh(39468),
-       Eh = Bh(1546);
+     const wm = new Set;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L282-L285) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L412)

```diff
-         mode: bh
+         stack: xm,
+         busy: Qm,
+         newIds: am,
+         onAct: Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L416-L581` → after: `L289-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L289-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L289-L308) · [Before (L416-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L416-L581)

```diff
-       } = (0, Yh.D)(), [Vh, kh] = (0, xh.useState)(!1);
-       return "prominent" === bh ? (0, ph.jsxs)(Eh.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, ph.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, ph.jsx)(Qh.b, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), Bh("socialBar:logInToSaveProgress")]
-         }), (0, ph.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: Bh("savePrompt:popupBodyNoMinutes")
-         }), (0, ph.jsx)(Ah.e, {
- ... (150 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), [gm, Ym] = (0, nm.useState)(!1), [Km] = xm.items, ym = xm.items.some((mm => am.has(mm.id))), {
+         title: em,
+         detail: Fm
+       } = (0, rm.e)(Km, Om), Vm = () => {
+         Ym((mm => !mm))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: Vm,
+         children: [ym && (0, sm.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Om("metaInventory:new")
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, sm.jsx)(rm.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L311-L317) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, bm.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gm,
+           className: "MetaInventoryItemText",
+           onClick: mm => {
+             mm.stopPropagation(), Vm()
+           },
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L319) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L322) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L345) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L617)

```diff
-         profile: Bh
+         boost: xm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L348-L354) · [Before (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L620-L627)

```diff
-         t: xh,
-         selectedLanguage: Vh
-       } = (0, Yh.D)();
-       let kh = xh("homePage:profileUnknown");
-       if (Bh.lastOnline) {
-         const hh = (0, Yh.p)(Vh.code, "homePage:profileTimeAgo");
-         kh = xh("homePage:profileTimeAgo", {
-           time: (0, Ob.R)(hh, Bh.lastOnline, Date.now())
+         t: Qm
+       } = (0, cm.A)();
+       return (0, sm.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Qm("metaInventory:running", {
+           multiplier: xm.multiplier,
+           minutes: Math.max(1, Math.ceil(xm.endsInMs / 6e4))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L361-L366) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L666)

```diff
-         releasedGames: bh
+         title: xm,
+         stacks: Qm,
+         busy: am,
+         newIds: Xm,
+         onAct: Om,
+         note: nm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L368-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L368-L380) · [Before (L668-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L668-L690)

```diff
-       const {
-         t: Bh
-       } = (0, Yh.D)();
-       return (0, ph.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, ph.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Bh("homePage:profileReleasedGames")
-         }), 0 === bh.length && (0, ph.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Bh("homePage:profileNoReleasedGames")
-         }), bh.length > 0 && (0, ph.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: bh.map((hh => (0, ph.jsx)(wb.g, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Qm.length ? null : (0, sm.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, sm.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [xm, nm]
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Qm.map((mm => (0, sm.jsx)(Im, {
+             stack: mm,
+             busy: am,
+             newIds: Xm,
+             onAct: Om
+           }, mm.key)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L385-L396) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L701-L711)

```diff
-     function db(hh, bh, Bh) {
-       const xh = [];
-       for (let Vh = Bh - (0, ib.q)(Bh); Vh + ib.b > bh; Vh -= ib.b) {
-         const kh = [];
-         for (let xh = Vh; xh < Vh + ib.b; xh++) kh.push(xh < bh || xh > Bh ? null : {
-           day: xh,
-           played: hh.has(xh)
-         });
-         xh.push({
-           start: Vh,
-           days: kh
+     function pm() {
+       const {
+         t: mm
+       } = (0, cm.A)(), xm = (0, Fm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Dm.d)(), Pm = (0, dm.x)(Qm), tm = (0, dm.k)(), [Am, Zm] = (0, nm.useState)(!1), km = (0, Vm.h)(), om = (0, dm.u)();
+       (0, nm.useEffect)((() => {
+         om && xm((0, gm.h)({
+           name: Qm.getPlayerName()
+         }), {
+           replace: !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L398-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L398-L428) · [Before (L713-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L713-L777)

```diff
-       }
-       return xh
-     }
-     const Ib = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function Jb(hh) {
-       return hh instanceof HTMLElement && void 0 !== hh.dataset.day ? {
-         element: hh,
-         day: Number(hh.dataset.day)
-       } : null
-     }
-     const Sb = (0, xh.memo)((function(hh) {
- ... (49 more removed lines; see GitHub link above)
+       }), [om, xm, Qm]);
+       const [Sm, Tm] = (0, nm.useState)(null);
+       (0, nm.useEffect)((() => {
+         Tm(null)
+       }), [Qm]), (0, nm.useEffect)((() => {
+         if (null === Pm || null !== Sm) return;
+         const mm = Pm.items.filter((mm => mm.isNew));
+         Tm(mm.length < Pm.items.length ? new Set(mm.map((mm => mm.id))) : wm), (0, dm.j)(Qm, !0)
+       }), [Pm, Sm, Qm]);
+       const rm = async mm => {
+         if ("giftVoucher" !== mm.kind) {
+           if (Zm(!0), "xpBoost" === mm.kind) {
+             const xm = await (0, dm.t)(Qm, mm.id);
+             Km.i.showMessage("used" === xm ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L430-L435) · [Before (L779-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L779-L783)

```diff
-         }), [ch, sh, th]);
-         const Dh = (0, xh.useCallback)(((hh, bh) => {
-             Qh(null === hh ? null : {
-               refusal: hh,
-               day: bh
+           Zm(!1)
+         } else ! function(mm) {
+           Jm.NotificationProvider.showCustomPopup({
+             body: xm => (0, sm.jsx)(Gm, {
+               item: mm,
+               close: xm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L437-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L437-L452) · [Before (L785-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L785-L803)

```diff
-           }), []),
-           [jh, eh] = (0, xh.useState)(null),
-           Gh = null === Ch || null === Fh || Ch.day !== Fh && "dayChanged" !== Ch.refusal || "inGame" === Ch.refusal && null === ch ? null : Ch.refusal,
-           yh = (0, ib.s)(dh),
-           {
-             weeks: Ph,
-             daysPlayed: rh,
-             streak: Uh
-           } = (0, xh.useMemo)((() => {
-             const {
-               first: hh,
-               last: bh
-             } = (0, ib.j)(Kh, dh);
-             let Bh = 0;
-             for (const xh of Lh) xh >= hh && xh <= bh && !Sh.has(xh) && Bh++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(mm)
+       }, fm = mm => {
+         rm(mm)
+       }, hm = null === Pm ? [] : (0, Um.e)(Pm.items), Nm = function() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return hm.filter((mm => xm.includes(mm.items[0].kind)))
+       }, Im = null === Pm && (!tm || am), pm = null !== Sm && void 0 !== Sm ? Sm : wm;
+       return (0, sm.jsxs)("div", {
+         className: Xm()("MetaInventoryPage", (0, Om.o)()),
+         children: [(0, sm.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, sm.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Ym})`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L805-L846` → after: `L454-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L454-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L454-L473) · [Before (L805-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L805-L846)

```diff
-           }), [Lh, dh, Kh, Sh]),
-           Ah = (0, xh.useMemo)((() => {
-             const hh = [{
-               value: "last12Months",
-               label: fh("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let bh = yh; bh >= ib.d; bh--) hh.push({
-               value: String(bh),
-               label: String(bh)
-             });
-             return hh
-           }), [yh, fh]),
-           Mh = (0, xh.useMemo)((() => new Intl.DateTimeFormat(Xh.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [Xh.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, sm.jsx)(bm.e, {
+             padBack: !0,
+             onClick: km,
+             children: mm("general:back")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, sm.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, sm.jsx)(um.d, {}), mm("metaInventory:title")]
+           }), Im && (0, sm.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, sm.jsx)(em.c, {})
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L849` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L475-L481) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: fh("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:loadFailed")
+             }), (0, sm.jsx)(bm.f, {
+               onClick: () => {
+                 (0, dm.p)(Qm)
+               },
+               children: mm("general:tryAgain")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L851-L903` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L483-L489) · [Before (L851-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L851-L903)

```diff
-           }), !vh && (0, ph.jsxs)(ph.Fragment, {
-             children: [(0, ph.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, ph.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === rh ? fh("homePage:profileDaysPlayedCountOne") : fh("homePage:profileDaysPlayedCount", {
-                   count: rh.toLocaleString(Xh.code)
-                 })
-               }), Uh > 0 && (0, ph.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: fh("homePage:profileDaysPlayedStreak", {
-                   count: Uh.toLocaleString(Xh.code)
-                 })
-               }), (null !== ah || null !== Nh) && (0, ph.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== Fh && null !== ah && (0, ph.jsx)(pb.b, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Pm && 0 === hm.length && (0, sm.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, sm.jsx)(um.d, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, sm.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:empty")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L905-L951` → after: `L491-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L491-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L491-L517) · [Before (L905-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L905-L951)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               "data-click-sound": "off",
-               onPointerOver: hb,
-               onPointerLeave: bb,
-               onClick: Bb,
-               children: Ph.map((hh => {
-                 let {
-                   start: bh,
-                   days: Bh
-                 } = hh;
-                 const xh = function(hh) {
-                   for (const bh of hh)
-                     if (null !== bh && 1 === new Date(bh.day * Ob.g).getUTCDate()) return bh.day;
-                   return null
-                 }(Bh);
-                 return (0, ph.jsxs)("div", {
- ... (31 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: mm("metaInventory:emptyDetail")
+             })]
+           }), null !== Pm && (0, sm.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, sm.jsx)(Bm, {
+               title: mm("metaInventory:boosts"),
+               stacks: Nm("xpBoost"),
+               busy: Am,
+               newIds: pm,
+               onAct: fm,
+               note: null !== Pm.runningBoost && (0, sm.jsx)(Em, {
+                 boost: Pm.runningBoost
+               })
+             }), (0, sm.jsx)(Bm, {
+               title: mm("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L953-L1013` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L519-L520) · [Before (L953-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L953-L1013)

```diff
-         })
-       })),
-       ab = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (45 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1015` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L522-L523) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L1015)

```diff
- 
+   },
+   10693: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1017-L1044` → after: `L525-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L525-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L525-L531) · [Before (L1017-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L1017-L1044)

```diff
-       const [bh, Bh] = hh.split("-").map(Number);
-       return Date.UTC(bh, Bh - 1, 1)
-     }
-     var zb = Bh(1804),
-       cb = Bh(5575),
-       Db = Bh(1569);
-     const jb = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function eb() {
-       const {
-         t: hh,
-         selectedLanguage: bh
- ... (12 more removed lines; see GitHub link above)
+       switch (mm.kind) {
+         case "giftVoucher":
+           return `voucher:${mm.pack}`;
+         case "xpBoost":
+           return `boost:${mm.multiplier}:${mm.minutes}`;
+         case "gameGold":
+           return `gold:${mm.currency}:${mm.amount}`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1049-L1094` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L536-L540) · [Before (L1049-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L1049-L1094)

```diff
-       var bh;
-       let {
-         profileTags: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Yh.D)(), Vh = eb(), kh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.tags.filter(Fb)) && void 0 !== bh ? bh : [];
-       return Bh && 0 !== kh.length ? (0, ph.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, ph.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: xh("homePage:profileTagsTitle")
-         }), (0, ph.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: kh.map((hh => {
-             const bh = Vh(hh);
- ... (30 more removed lines; see GitHub link above)
+       const xm = new Map;
+       for (const Xm of mm) {
+         var Qm;
+         const mm = am(Xm);
+         xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1096-L2342` → after: `L542-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L542-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L542-L548) · [Before (L1096-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L1096-L2342)

```diff
-     };
- 
-     function Pb(hh) {
-       let {
-         tag: bh,
-         holders: Bh,
-         detail: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, Yh.D)(), kh = eb(), {
-         rarity: Oh,
-         descriptionKey: vh
-       } = sb(bh), Zh = function(hh) {
-         const {
-           t: bh
- ... (1231 more removed lines; see GitHub link above)
+       return [...xm.entries()].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           key: xm,
+           items: [...Qm].sort(((mm, xm) => {
+             var Qm, am;
+             return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2435-L2530` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L551) · [Before (L2435-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L2435-L2530)

```diff
-       }
-     }
- 
-     function vh(hh, bh) {
-       for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
-       if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
-       else
-         for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
-           RV: Bh,
-           nV: Vh
-         })
-     }
-   },
-   39456: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Kh,
- ... (80 more removed lines; see GitHub link above)
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2535-L2541` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L554-L555) · [Before (L2535-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L2535-L2541)

```diff
-       b: () => xh,
-       f: () => Vh,
-       j: () => kh
-     });
-     const xh = 50,
-       Vh = ["gameAndTime", "gameOnly", "hidden"],
-       kh = ["shown", "hidden"]
+       e: () => Xm
+     })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2543` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L557) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/182.js#L2543)

```diff
-   10514: () => {}
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L4)

```diff
-   39531: (hh, bh, Bh) => {
+   10691: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       e: () => Ym
+     });
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         item: xm
+       } = mm;
+       if ("giftVoucher" === xm.kind) {
+         const mm = (0, am.b)(xm.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L6)

```diff
-       MetaInventoryTutorial: () => ah
+       default: () => tQ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L24` → after: `L243-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L243-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L243-L540) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L24)

```diff
-     Bh(10514);
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(1986),
-       Oh = Bh(19),
-       vh = Bh(13460),
-       Zh = Bh(1467),
-       Rh = Bh(1924),
-       nh = Bh(1815),
-       oh = Bh(39538),
-       Wh = Bh(1388),
-       Th = Bh(7174),
-       Hh = Bh(429),
-       th = Bh(1334),
-       fh = Bh(1342),
-       Xh = Bh(1804),
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(727),
+       nm = Qm(2127),
+       gm = Qm(5322),
+       Ym = Qm(5308),
+       cm = Qm(1391),
+       Km = Qm(2120),
+       ym = Qm(5326),
+       em = Qm(7980),
+       Fm = Qm(1394),
+       bm = Qm(2653),
+       Vm = Qm(715),
+       Dm = Qm(1949),
+       um = Qm(3791),
+       Pm = Qm(3834),
+ ... (282 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L27-L29` → after: `L543-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L543-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L543-L1752) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L27-L29)

```diff
-       const hh = (0, th.n)();
-       if (function() {
-           const [hh, bh] = (0, xh.useState)((() => Xh.NotificationProvider.hasPopup()));
+       const {
+         t: mm
+       } = (0, om.A)(), {
+         userContext: xm
+       } = (0, Fm.d)(), Qm = (0, bx.x)(xm);
+       if (null === Qm || 0 === Qm.items.length) return null;
+       const am = (0, ex.e)(Qm.items),
+         Xm = function(mm) {
+           return mm.items.filter((mm => mm.isNew)).length
+         }(Qm) > 0;
+       return (0, rm.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, rm.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, rm.jsx)(Kx.d, {}), mm("metaInventory:title")]
+         }), (0, rm.jsxs)(cx.LinkPreserveSearch, {
+ ... (1194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1757) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L32)

```diff
-               bh(Xh.NotificationProvider.hasPopup())
+               Qm || Om() || (xm = setTimeout(am, 100))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L34-L101` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1759-L1760) · [Before (L34-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L34-L101)

```diff
-             return hh(), Xh.NotificationProvider.subscribePopupChanges(hh)
-           }), []), hh
-         }()) return "other";
-       if (0 === hh.length) return null;
-       if ((0, fh.o)(hh)) return "hub";
-       const bh = (0, fh.y)(hh);
-       return bh === Hh.o.SETTINGS ? "settings" : bh === Hh.o.SEASON_PASS && (0, Kh.v)() ? "blockPass" : "other"
-     }
-     var wh = Bh(8090),
-       lh = Bh(1364);
-     const Ch = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       ih = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (52 more removed lines; see GitHub link above)
+             return am(), () => {
+               Qm = !0, clearTimeout(xm)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L113` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1762-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1762-L1830) · [Before (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L103-L113)

```diff
-             if ("settings" === hh) {
-               var Bh;
-               const hh = Sh(Lh, !0);
-               if (hh) return {
-                 element: hh,
-                 step: "viewProfile"
-               };
-               const bh = null !== (Bh = Sh(ph, !0)) && void 0 !== Bh ? Bh : Sh(dh, !0);
-               return bh && {
-                 element: bh,
-                 step: "accountTab"
+           }), [mm, Om]), Om
+         }(Vx, Cm, qm, Bx),
+         Mx = (0, uQ.g)("matchHistory"),
+         ix = (0, am.useMemo)((() => pm && !jm ? (0, Hx.c)(Wm, pm, tx, Mx) : null), [Mm, Wm, jm, tx, Mx]),
+         Wx = Ox();
+       return (0, rm.jsxs)("div", {
+         className: km()("PlayerProfile", vx, {
+           PlayerProfilePortrait: om,
+           PlayerProfileShownAtOnce: !Fx
+         }),
+         children: [Dx && (0, rm.jsx)(nm.b, {
+           meta: Dx
+         }), (0, rm.jsx)(Jm.d, {
+           effect: Px && (0, rm.jsx)(Px, {}),
+           children: Vx && !jm && !tx && Em.featureFlags.useSocialFeatures && (0, rm.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L115-L150` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1832-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1832-L1842) · [Before (L115-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L115-L150)

```diff
-             }
-             const xh = Sh(Ih, !0);
-             if (xh) return {
-               element: xh,
-               step: "row"
-             };
-             const Vh = Sh(ih);
-             return Vh && {
-               element: null !== (bh = Vh.closest("[data-pad-reticle-box]")) && void 0 !== bh ? bh : Vh,
-               step: "opener"
-             }
-           }(Xh);
-           Nh((hh => null !== hh && null !== bh && hh.element === bh.element && hh.step === bh.step ? hh : bh)), hh++, null === bh && hh >= 6 && Fh(!0)
-         };
-         bh();
-         const Bh = setInterval(bh, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, rm.jsx)(DQ, {
+             profile: Vx,
+             isOwnProfile: tx,
+             userContext: Wm,
+             loginMode: dx,
+             ownPrivacy: rx,
+             friendsFeed: ox,
+             ownAchievementsPlayer: ex,
+             refetchProfile: Zx,
+             matchHistorySource: ix
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L180` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1848) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L180)

```diff
-   39538: (hh, bh, Bh) => {
+   10961: (mm, xm, Qm) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L184-L185` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1851-L1852) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L184-L185)

```diff
-       h: () => ih,
-       k: () => Hh
+       g: () => Vm,
+       j: () => bm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L208` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1854-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1854-L1864) · [Before (L187-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L187-L208)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(66),
-       vh = Bh(1824),
-       Zh = Bh(1924),
-       Rh = Bh(1815),
-       nh = Bh(1559),
-       oh = Bh(1467),
-       Wh = Bh(39541),
-       Th = Bh(1364);
- 
-     function Hh(hh) {
-       const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
-       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
-         Bh((0, Wh.p)(hh))
- ... (6 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1969),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(10926),
+       ym = Qm(10923),
+       em = Qm(1375);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L212-L214` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1868-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1868-L1871) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L212-L214)

```diff
-         tutorial: bh,
-         step: Bh,
-         enabled: xh = !0
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L216-L223` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1873-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1873-L1898) · [Before (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L216-L223)

```diff
-       const Vh = Hh(bh);
-       return xh && Vh === Bh
-     }
- 
-     function Xh(hh, bh) {
-       const Bh = (0, Wh.r)(hh),
-         xh = Bh.indexOf(bh);
-       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: cm("matchHistory:savedMatches")
+         }), (0, em.jsx)(Vm, {
+           clips: Dm ? Fm.slice(0, Xm.d) : Fm,
+           saver: Qm,
+           goTo: nm
+         }), Dm && (0, em.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L241` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1901-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1901-L1905) · [Before (L226-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L226-L241)

```diff
-     function Kh(hh, bh, Bh, xh) {
-       let {
-         tutorial: Vh,
-         step: kh,
-         waitForClick: Oh = !1,
-         onPrevious: vh
-       } = hh;
-       const Zh = bh && (0, Wh.y)(Vh, kh),
-         Rh = bh && !Xh(Vh, kh),
-         oh = Oh ? xh : Bh;
-       let Th = null;
-       Zh ? Th = () => {
-         null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
-       } : Rh && (Th = () => {
-         (0, Wh.m)(Vh)
-       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L246-L250` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1910-L1912) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L246-L250)

```diff
-         tutorial: bh,
-         step: Bh,
-         text: xh,
-         waitForClick: Vh = !1,
-         onPrevious: kh
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L253-L281` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1915-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1915-L1989) · [Before (L253-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L253-L281)

```diff
-         t: Oh
-       } = (0, oh.D)(), vh = Xh(bh, Bh);
-       return (0, Th.jsxs)(Th.Fragment, {
-         children: [(0, Th.jsx)("div", {
-           className: "TutorialStepText",
-           children: xh
-         }), (0, Th.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
-             },
-             children: Oh("tutorial:back")
-           }), !Vh && (0, Th.jsx)(Zh.c, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Xm((0, ym.E)(mm.key, mm.game))
+               },
+               ...(0, gm.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L284` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1992-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1992-L2034) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L284)

```diff
-     const wh = 6;
+   },
+   39457: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7764),
+       nm = Qm(1469),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(1994),
+       Km = Qm(1805),
+       ym = Qm(5247),
+       em = Qm(1523),
+       Fm = Qm(1375);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L288-L289` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2038) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L288-L289)

```diff
-         rect: bh,
-         margin: Bh
+         platform: xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L291-L327` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2040-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2040-L2049) · [Before (L291-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L291-L327)

```diff
-       const xh = Math.max(0, bh.top - Bh),
-         Vh = bh.bottom + Bh,
-         kh = Math.max(0, bh.left - Bh),
-         Oh = bh.right + Bh;
-       return (0, Th.jsxs)(Th.Fragment, {
-         children: [(0, Th.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: xh
-           }
-         }), (0, Th.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Qm = "youtube" === xm;
+       return (0, Fm.jsxs)("span", {
+         className: Xm()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Qm
+         }),
+         children: [Qm && (0, Fm.jsx)(ym.d, {
+           variant: "white"
+         }), !Qm && (0, Fm.jsx)(gm.d, {
+           name: bm[xm].icon,
+           kit: "brands"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L334-L340` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2056-L2060) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L334-L340)

```diff
-         target: bh,
-         placement: Bh,
-         boxRef: xh,
-         className: Zh,
-         spotlight: nh = !0,
-         spotlightMargin: oh = wh,
-         children: Wh
+         platform: xm,
+         link: Qm,
+         editable: am,
+         userContext: Xm,
+         onLinksUpdated: ym
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L343-L370` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2063-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2063-L2090) · [Before (L343-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L343-L370)

```diff
-         getArrowProps: Hh,
-         getTooltipProps: th,
-         setTooltipRef: fh,
-         setTriggerRef: Xh,
-         update: Kh
-       } = (0, vh.d)({
-         placement: Bh,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, oh]
-       });
-       (0, kh.useLayoutEffect)((() => {
-         Xh(bh)
-       }), [bh, Xh]);
- ... (12 more removed lines; see GitHub link above)
+         t: Dm
+       } = (0, nm.A)(), um = bm[xm];
+       if (!Qm && !am) return null;
+ 
+       function Pm() {
+         var mm;
+         if (!Xm || !ym) return;
+         Km.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: um.name
+             }
+           },
+           prefixText: Om.s[xm],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L404` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2093-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2093-L2135) · [Before (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L389-L404)

```diff
-       }), [bh, nh]);
-       const Ch = (0, kh.useCallback)((hh => {
-         fh(hh), xh && (xh.current = hh)
-       }), [fh, xh]);
-       return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
-         children: [mh && (0, Th.jsx)(lh, {
-           rect: mh,
-           margin: oh
-         }), (0, Th.jsxs)("div", {
-           ref: Ch,
-           ...th({
-             className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
-           }),
-           children: [Wh, (0, Th.jsx)("div", {
-             ...Hh({
-               className: "tooltip-arrow"
+       }
+       if (Qm) {
+         const mm = `@${Qm.handle}`;
+         return (0, Fm.jsxs)(em.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": um.color
+           },
+           href: Qm.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Fm.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L407-L431` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2138-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2138-L2169) · [Before (L407-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L407-L431)

```diff
-         })]
-       }), (0, Rh.j)())
-     }
-     const ih = (0, kh.forwardRef)((function(hh, bh) {
-       let {
-         placement: Bh = "right",
-         children: xh,
-         ...Vh
-       } = hh;
-       const Oh = fh(Vh),
-         vh = (0, kh.useRef)(null),
-         Zh = (0, kh.useRef)(null);
-       Kh(Vh, Oh, vh, Zh);
-       const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
-         Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
-       }), [bh, oh]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Fm.jsxs)(em.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": um.color
+         },
+         ...(0, Ym.ib)(),
+         onClick: () => {
+           Pm()
+         },
+         children: [(0, Fm.jsx)(Vm, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L435` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2173) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L435)

```diff
-     }));
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L441` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2176-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2176-L2186) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L441)

```diff
-       const bh = fh(hh),
-         Bh = (0, kh.useRef)(null);
-       return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: xm,
+         editable: Qm = !1,
+         userContext: am,
+         onLinksUpdated: Xm
+       } = mm;
+       if (!Qm && 0 === xm.length) return null;
+       const nm = new Map(xm.map((mm => [mm.platform, mm]))),
+         gm = Qm ? Om.r : xm.map((mm => mm.platform));
+       return (0, Fm.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L443-L447` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2188-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2188-L2195) · [Before (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L443-L447)

```diff
-           ref: Bh,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Th.jsx)(mh, {
-             ...hh
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: gm.map((mm => (0, Fm.jsx)(Dm, {
+             platform: mm,
+             link: nm.get(mm),
+             editable: Qm,
+             userContext: am,
+             onLinksUpdated: Xm
+           }, mm)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L449` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2197) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L449)

```diff
-       }), (0, Rh.j)()) : null
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L452-L524` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2200) · [Before (L452-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L452-L524)

```diff
-   13460: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Th,
-       f: () => Wh,
-       g: () => Vh.m,
-       h: () => Vh.n,
-       j: () => Vh.r,
-       l: () => Vh.t
-     });
-     var xh = Bh(3212),
-       Vh = Bh(1559);
-     const kh = hh => {
-         const bh = [];
-         let Bh = hh;
-         for (; Bh && Bh !== document.body;) {
-           const hh = getComputedStyle(Bh).zIndex;
- ... (57 more removed lines; see GitHub link above)
+   10801: (mm, xm, Qm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L526-L539` → after: `L2202-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2202-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2202-L2204) · [Before (L526-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L526-L539)

```diff
-       A: () => Qh,
-       D: () => gh,
-       H: () => Fh,
-       L: () => sh,
-       N: () => Nh,
-       R: () => qh,
-       e: () => Zh,
-       h: () => dh,
-       l: () => vh,
-       m: () => ah,
-       p: () => Lh,
-       r: () => Ch,
-       v: () => Sh,
-       y: () => Jh
+       b: () => nm,
+       c: () => gm,
+       f: () => cm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L541-L566` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2206-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2206-L2208) · [Before (L541-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L541-L566)

```diff
-     var xh = Bh(34);
-     const Vh = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       vh = kh.filter((hh => "docsButton" !== hh)),
-       Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
-       Rh = "codeEditorTutorials",
-       nh = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       oh = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1994),
+       Om = Qm(10803);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L569-L571` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2211) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L569-L571)

```diff
-       Kh.forEach((hh => {
-         hh()
-       }))
+       return Qm.e(188).then((() => Qm(44290)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L574-L586` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2215-L2216) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L574-L586)

```diff
-     function wh() {
-       if (!Wh) {
-         const hh = xh.e.getItem(Rh);
-         Wh = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof hh && null !== hh ? hh : {}
-         }
-       }
-       return Wh
+     function Ym(mm, xm, Qm) {
+       return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L589-L594` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2219-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2219-L2277) · [Before (L589-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L589-L594)

```diff
-     function lh(hh) {
-       const bh = wh();
-       bh[hh] || (Wh = {
-         ...bh,
-         [hh]: !0
-       }, xh.e.setItem(Rh, Wh))
+     function cm(mm, xm) {
+       var Qm;
+       const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
+         userContext: mm,
+         target: xm
+       });
+       Fm.current = {
+         userContext: mm,
+         target: xm
+       };
+       const bm = (0, am.useRef)(0),
+         Vm = (0, am.useCallback)(((mm, xm) => {
+           const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
+           if (!Qm()) return Promise.resolve(!1);
+           const am = ++bm.current;
+           return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L597-L598` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2287-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2287-L2291) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L597-L598)

```diff
-     function Ch(hh) {
-       return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
+     function Om(mm, xm, Qm) {
+       const am = {
+         ...mm
+       };
+       return am[xm] = Qm, am
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L602` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2294-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2294-L2356) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L601-L602)

```diff
-     function ih(hh) {
-       return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
+     function nm(mm, xm, Qm, nm, gm) {
+       const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
+       Km !== xm && (ym(xm), cm(null));
+       const em = (0, am.useRef)({}),
+         Fm = (0, am.useRef)(0),
+         bm = (0, am.useRef)(null),
+         Vm = (0, am.useRef)({}),
+         Dm = (0, am.useRef)(!0);
+       (0, am.useEffect)((() => (Dm.current = !0, () => {
+         Dm.current = !1
+       })), []);
+       const um = (0, am.useCallback)(((mm, xm, Qm) => {
+           cm((am => {
+             const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
+             return {
+               userContext: mm,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L605-L607` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2428-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2428-L2435) · [Before (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L605-L607)

```diff
-     function Yh(hh) {
-       var bh;
-       return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L611-L621` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2439-L2445) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L611-L621)

```diff
-       if (! function(hh) {
-           return fh ? fh.name === hh : "welcome" === hh
-         }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
-       if (fh) return !0;
-       const Bh = nh[bh];
-       return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
-     }
- 
-     function Lh(hh) {
-       var bh;
-       return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L625-L626` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2468) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L625-L626)

```diff
-       var bh;
-       lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
+       return Ym[mm]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L630-L634` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2472) · [Before (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L630-L634)

```diff
-       const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
-       if (!bh) return;
-       Yh(bh).add(hh);
-       const Bh = nh[hh];
-       Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L651` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2475-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2475-L2481) · [Before (L637-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L637-L651)

```diff
-     function Ih(hh, bh) {
-       const Bh = Ch(hh),
-         xh = Yh(hh);
-       for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
-         if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
-       return null
-     }
- 
-     function Jh(hh, bh) {
-       return null !== Ih(hh, bh)
-     }
- 
-     function Sh(hh, bh) {
-       const Bh = Ih(hh, bh);
-       Bh && (Yh(hh).delete(Bh), mh())
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L655-L658` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2485) · [Before (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L655-L658)

```diff
-       ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
-         const bh = nh[hh];
-         bh && lh(bh)
-       })), mh()
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L662-L665` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2489-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2489-L2492) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L662-L665)

```diff
-       fh = {
-         name: hh,
-         stepsDone: new Set
-       }, mh()
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L669` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2494-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2494-L2499) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L667-L669)

```diff
- 
-     function gh() {
-       (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L674` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2501-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2501-L2510) · [Before (L671-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L671-L674)

```diff
- 
-     function Fh(hh, bh) {
-       const Bh = bh ? hh : Th === hh ? null : Th;
-       Bh !== Th && (Th = Bh, mh())
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L678` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2514-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2514-L2517) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L678)

```diff
-       Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L683` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2519-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2519-L2529) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L683)

```diff
- 
-     function qh(hh) {
-       return Kh.add(hh), () => {
-         Kh.delete(hh)
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
+       return {
+         outcome: "taken"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L687` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2533-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2533-L2543) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/183.js#L687)

```diff
-   10514: () => {}
+   10793: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm,
+       h: () => Om
+     });
+     const am = 50,
+       Xm = ["gameAndTime", "gameOnly", "hidden"],
+       Om = ["shown", "hidden"]
+   },
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10583: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Xh
+   39501: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MetaInventoryTutorial: () => hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L72) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L22)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(2773),
-       vh = Bh(128),
-       Zh = Bh(2009),
-       Rh = Bh(10534),
-       nh = Bh(1467),
-       oh = Bh(1804),
-       Wh = Bh(1974),
-       Th = Bh(8484),
-       Hh = Bh(1924),
-       th = Bh(10591),
-       fh = Bh(1364);
-     const Xh = (0, kh.memo)((function(hh) {
+     Qm(10682);
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(2014),
+       nm = Qm(16),
+       gm = Qm(13495),
+       Ym = Qm(1469),
+       cm = Qm(1934),
+       Km = Qm(1809),
+       ym = Qm(39508),
+       em = Qm(1394),
+       Fm = Qm(7333),
+       bm = Qm(454),
+       Vm = Qm(1351),
+       Dm = Qm(1361),
+       um = Qm(1805),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L75-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L75-L132) · [Before (L30-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L30-L80)

```diff
-         t: Kh,
-         selectedLanguage: mh
-       } = (0, nh.D)(), [wh, lh] = (0, kh.useState)(!1), [Ch, ih] = (0, kh.useState)(null), {
-         delegationId: Yh,
-         game: Qh,
-         membershipName: Lh,
-         cores: ph,
-         lockedUntil: dh,
-         unlocked: Ih
-       } = Bh, Jh = null !== (bh = null === Qh || void 0 === Qh ? void 0 : Qh.name) && void 0 !== bh ? bh : Kh("memberCores:unavailableGame"), Sh = (0, Oh.H)(ph), ah = Ih || Date.now() >= dh, Nh = hh => Kh("memberCores:lockedUntil", {
-         date: (0, th.b)(mh.code, "memberCores:lockedUntil", hh)
-       });
-       let gh = null;
-       null !== xh ? gh = Kh("memberCores:endsOn", {
-         date: (0, th.b)(mh.code, "memberCores:endsOn", xh)
-       }) : ah || (gh = Nh(dh));
- ... (35 more removed lines; see GitHub link above)
+         t: xm
+       } = (0, Ym.A)(), {
+         userContext: Qm
+       } = (0, em.d)(), bm = (0, Pm.x)(Qm), {
+         pathname: Vm
+       } = (0, Om.s)(), {
+         gameState: Dm
+       } = (0, nm.s)(["gameState"]), um = tm(), [hm, Um] = (0, am.useState)(null), [Nm, wm] = (0, am.useState)(!1), Im = (0, am.useRef)(null), [Em, Bm] = (0, am.useState)(Gm), pm = null !== (mm = null === bm || void 0 === bm ? void 0 : bm.items[bm.items.length - 1]) && void 0 !==  … [truncated]
+       (0, am.useEffect)((() => {
+         if (Um(null), wm(!1), !lm) return;
+         let mm = 0;
+         const xm = () => {
+           const xm = function(mm) {
+             var xm;
+             if ("blockPass" === mm) {
+               const mm = fm(Sm, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L134-L149) · [Before (L82-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L82-L113)

```diff
-       };
-       return (0, fh.jsxs)("div", {
-         className: Vh()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: Xh
-         }),
-         children: [!Xh && null !== Qh && (0, fh.jsx)(Wh.LinkPreserveSearch, {
-           "aria-label": Qh.name,
-           to: (0, Zh.y)((0, vh.x)(Qh.schematicId), null === Qh.urlId ? null : {
-             urlId: Qh.urlId,
-             name: Qh.name
-           }),
-           children: (0, fh.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, fh.jsx)(Th.c, {
-               game: Qh
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [lm, um, Vm]);
+       const Mm = lm && null !== pm && (null !== hm || null === hm && Nm && null === um),
+         im = null === hm || "row" === hm.step,
+         Wm = im ? () => {
+           (0, Pm.j)(Qm, !0)
+         } : () => {
+           Gm = !0, Bm(!0)
+         },
+         jm = null !== hm && "blockPassExit" === hm.step;
+       if ((0, gm.o)("popup", Im, Wm, Mm && !jm), !Mm) return null;
+       let qm;
+       qm = null === hm ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialWhere")}` : "opener" === hm.step ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialOpener")}` : "blockPassExit" === hm.step ? `${xm(Zm.xpBoost)} ${xm("metaInventory:tutorialOpener")}` : "hubSettings" === hm. … [truncated]
+       const zm = (0, Am.jsxs)(Am.Fragment, {
+         children: [(0, Am.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== hm && (0, Am.jsx)(Fm.d, {}), (0, Am.jsx)("span", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L152-L159) · [Before (L116-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L116-L126)

```diff
-         }), (0, fh.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [ah && (0, fh.jsx)(Hh.R, {
-             className: "MemberCoreDelegationButton",
-             loading: wh,
-             padDestructive: !0,
-             onClick: () => {
-               Fh()
-             },
-             children: Kh("memberCores:end")
-           }), !1]
+         }), (0, Am.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, Am.jsx)(cm.g, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Wm,
+             children: xm(im ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L178) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L180) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L131)

```diff
-   10602: (hh, bh, Bh) => {
+   39508: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L133-L135` → after: `L182-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L182-L185) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L133-L135)

```diff
-       e: () => Kh,
-       g: () => wh,
-       i: () => Xh
+       d: () => om,
+       f: () => Zm,
+       i: () => km,
+       m: () => bm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L187) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L137)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L189-L204) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L139-L150)

```diff
-       kh = Bh(52),
-       Oh = Bh(2773),
-       vh = Bh(5695),
-       Zh = Bh(10539),
-       Rh = Bh(1467),
-       nh = Bh(5615),
-       oh = Bh(5643),
-       Wh = Bh(4803),
-       Th = Bh(5914),
-       Hh = Bh(1924),
-       th = Bh(5922),
-       fh = Bh(1364);
+       Om = Qm(54),
+       nm = Qm(63),
+       gm = Qm(1811),
+       Ym = Qm(1934),
+       cm = Qm(1809),
+       Km = Qm(1541),
+       ym = Qm(1469),
+       em = Qm(39515),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
+       return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
+         Qm((0, em.q)(mm))
+       })))), [mm]), xm
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L207) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L153-L155)

```diff
-       var Bh, xh, Vh;
-       let kh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === hh ? null : null !== (Bh = null !== (xh = null !== (Vh = hh.find((hh => hh.cores === bh))) && void 0 !== Vh ? Vh : (0, Zh.n)(hh, kh)) && void 0 !== xh ? xh : hh.at(-1)) && void 0 !== Bh ? Bh : null
+       "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L212-L214) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L161-L172)

```diff
-         plans: Bh,
-         loadingLevels: xh = Oh.D,
-         actionLabel: Vh,
-         busy: Zh,
-         paymentPending: Wh = !1,
-         notice: Kh,
-         closed: wh = !1,
-         analyticsClick: lh,
-         quiet: Ch = !1,
-         startOnCores: ih = 0,
-         AH: Yh,
-         onChoose: Qh
+         tutorial: xm,
+         step: Qm,
+         enabled: am = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L216-L217) · [Before (L174-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L174-L225)

```diff
-       const {
-         t: Lh
-       } = (0, Rh.D)(), ph = Ch ? Hh.c : Hh.l, [dh, Ih] = (0, kh.useState)(null), Jh = void 0 === Yh ? dh : Yh.cores, Sh = Xh(Bh, Jh, ih), ah = null === Sh ? "\u2026" : (0, vh.f)(Lh, Sh.pkg, "short"), Nh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.map((hh => ({
-         cores: hh.cores,
-         pkg: hh.pkg
-       })))) && void 0 !== bh ? bh : xh.map((hh => ({
-         cores: hh,
-         pkg: null
-       })));
-       return (0, fh.jsxs)(fh.Fragment, {
-         children: [(0, fh.jsx)("div", {
-           className: "MemberCorePlans",
-           children: Nh.map((hh => {
-             let {
-               cores: bh,
-               pkg: xh
- ... (36 more removed lines; see GitHub link above)
+       const Xm = bm(xm);
+       return am && Xm === Qm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L220-L223) · [Before (L266-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L266-L279)

```diff
-     function wh(hh) {
-       let {
-         retry: bh
-       } = hh;
-       return (0, fh.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, fh.jsx)(oh.g, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: bh,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function um(mm, xm) {
+       const Qm = (0, em.s)(mm),
+         am = Qm.indexOf(xm);
+       return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L226) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L295)

```diff
-     function oh(hh) {
+     function Pm(mm, xm, Qm, am) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L228-L231) · [Before (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L297-L301)

```diff
-         upgrading: bh,
-         quiet: Bh = !1,
-         AH: oh,
-         startOnCores: Wh = 0,
-         saysWhyClosed: Th = !0
+         tutorial: Xm,
+         step: Om,
+         waitForClick: nm = !1,
+         onPrevious: gm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L233-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L233-L241) · [Before (L303-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L303-L351)

```diff
-       const {
-         t: Hh
-       } = (0, Zh.D)(), {
-         plans: th,
-         loadFailed: fh,
-         retry: Xh,
-         purchaseUnderWay: Kh,
-         subscribeHeld: mh,
-         notice: wh,
-         changePlan: lh
-       } = (0, vh.c)(Oh.c), Ch = null === th ? null : (0, Vh.g)(th, bh.levels), ih = bh.subscription.actions.planChangedToday;
-       return fh ? (0, nh.jsx)(Rh.g, {
-         retry: Xh
-       }) : 0 === (null === Ch || void 0 === Ch ? void 0 : Ch.length) ? null : (0, nh.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, nh.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Ym = xm && (0, em.y)(Xm, Om),
+         cm = xm && !um(Xm, Om),
+         ym = nm ? am : Qm;
+       let Fm = null;
+       Ym ? Fm = () => {
+         null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
+       } : cm && (Fm = () => {
+         (0, em.m)(Xm)
+       }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L246-L250) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L364-L365)

```diff
-         mine: bh,
-         amountClassName: Bh
+         tutorial: xm,
+         step: Qm,
+         text: am,
+         waitForClick: Xm = !1,
+         onPrevious: Om
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L254) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L369)

```diff
-       } = (0, xh.D)();
+       } = (0, ym.A)(), gm = um(xm, Qm);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L256-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L256-L280) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L371-L375)

```diff
-         children: [(0, kh.jsx)(Vh.b, {
-           amount: bh.freeCores,
-           className: Bh
-         }), Oh(1 === bh.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(bh.ownedCores)
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialStepText",
+           children: am
+         }), (0, Fm.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
+             },
+             children: nm("tutorial:back")
+           }), !Xm && (0, Fm.jsx)(Ym.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, em.f)(Qm)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L379-L414` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L284) · [Before (L379-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L379-L414)

```diff
-   },
-   10559: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => oh
-     });
-     var xh = Bh(2773),
-       Vh = Bh(2748),
-       kh = Bh(1467),
-       Oh = Bh(5730),
-       vh = Bh(1364);
-     const Zh = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       Rh = {
-         appStore: {
- ... (20 more removed lines; see GitHub link above)
+     const Jm = 6;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L418-L419` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L288-L289) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L418-L419)

```diff
-         management: bh,
-         backsMemberships: Bh
+         rect: xm,
+         margin: Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L291-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L291-L328) · [Before (L421-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L421-L428)

```diff
-       const {
-         t: xh
-       } = (0, kh.D)();
-       return (0, vh.jsx)(Oh.d, {
-         management: bh,
-         name: xh("memberCores:planName"),
-         cancelSubtitleKeys: Bh ? Zh : void 0,
-         storePageKeys: nh(bh)
+       const am = Math.max(0, xm.top - Qm),
+         Xm = xm.bottom + Qm,
+         Om = Math.max(0, xm.left - Qm),
+         nm = xm.right + Qm;
+       return (0, Fm.jsxs)(Fm.Fragment, {
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: am
+           }
+         }), (0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L438-L461` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L332) · [Before (L438-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L438-L461)

```diff
-     function Vh(hh, bh, Bh) {
-       return (0, xh.g)(hh, bh, function(hh) {
-         return 6e4 * Math.ceil(hh / 6e4)
-       }(Bh), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10567: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Hh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
- ... (8 more removed lines; see GitHub link above)
+     function Zm(mm) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L463-L468` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L334-L340) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L463-L468)

```diff
-         entry: {
-           game: bh
-         },
-         lit: Bh,
-         analyticsValue: xh,
-         onClick: Th
+         target: xm,
+         placement: Qm,
+         boxRef: am,
+         className: Ym,
+         spotlight: Km = !0,
+         spotlightMargin: ym = Jm,
+         children: em
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L486` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L343-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L343-L400) · [Before (L471-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L471-L486)

```diff
-         schematicId: Hh,
-         name: th
-       } = bh, fh = (0, kh.useRef)(null), Xh = (0, oh.e)(fh);
-       return (0, Wh.jsx)("li", {
-         ref: fh,
-         className: Vh()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: Bh
-         }),
-         children: (0, Wh.jsxs)(Rh.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, vh.y)((0, Oh.x)(Hh), bh),
-           showPress: !0,
-           title: th,
-           ...(0, Zh.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: xh
+         getArrowProps: bm,
+         getTooltipProps: Vm,
+         setTooltipRef: Dm,
+         setTriggerRef: um,
+         update: Pm
+       } = (0, gm.d)({
+         placement: Qm,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, ym]
+       });
+       (0, Om.useLayoutEffect)((() => {
+         um(xm)
+       }), [xm, um]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L488-L493` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L402-L404) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L488-L493)

```diff
-           onClick: Th,
-           children: [(0, Wh.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, Wh.jsx)(nh.c, {
-               game: bh,
-               defer: !Xh
+           children: [em, (0, Fm.jsx)("div", {
+             ...bm({
+               className: "tooltip-arrow"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L499` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L407-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L407-L433) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L499)

```diff
-         })
+         })]
+       }), (0, cm.o)())
+     }
+     const km = (0, Om.forwardRef)((function(mm, xm) {
+       let {
+         placement: Qm = "right",
+         children: am,
+         ...Xm
+       } = mm;
+       const nm = Dm(Xm),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null);
+       Pm(Xm, nm, gm, Ym);
+       const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
+         Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
+       }), [xm, ym]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L504-L525` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L438-L449) · [Before (L504-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L504-L525)

```diff
-       let {
-         games: bh,
-         layout: Bh,
-         joinable: xh,
-         analyticsValue: kh,
-         onClick: Oh
-       } = hh;
-       return (0, Wh.jsx)("ul", {
-         className: Vh()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Bh,
-           MemberCoresGameTilesFew: "card" === Bh && bh.length <= 3
-         }),
-         children: bh.map((hh => {
-           var bh;
-           return (0, Wh.jsx)(Th, {
-             entry: hh,
- ... (6 more removed lines; see GitHub link above)
+       const xm = Dm(mm),
+         Qm = (0, Om.useRef)(null);
+       return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Fm.jsx)("div", {
+           ref: Qm,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Fm.jsx)(tm, {
+             ...mm
+           })
+         })
+       }), (0, cm.o)()) : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L528` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L452) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L528)

```diff
-   10576: (hh, bh, Bh) => {
+   13495: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L530-L532` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L454-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L454-L459) · [Before (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L530-L532)

```diff
-       c: () => Hh,
-       d: () => Xh,
-       e: () => fh
+       b: () => Fm,
+       f: () => em,
+       g: () => Xm.m,
+       j: () => Xm.o,
+       k: () => Xm.s,
+       o: () => Xm.w
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L534-L567` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L461-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L461-L488) · [Before (L534-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L534-L567)

```diff
-     var xh = Bh(52),
-       Vh = Bh(2773),
-       kh = Bh(2748),
-       Oh = Bh(10534),
-       vh = Bh(10539),
-       Zh = Bh(5382),
-       Rh = Bh(1965),
-       nh = Bh(1391),
-       oh = Bh(2770);
- 
-     function Wh(hh, bh) {
-       var Bh;
-       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
-       if (null === xh) return null;
-       if (!bh) return hh.gamesOnly ??= {
-         games: xh,
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(3300),
+       Xm = Qm(1541);
+     const Om = mm => {
+         const xm = [];
+         let Qm = mm;
+         for (; Qm && Qm !== document.body;) {
+           const mm = getComputedStyle(Qm).zIndex;
+           "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
+         }
+         return xm.reverse()
+       },
+       nm = (mm, xm) => {
+         const Qm = ((mm, xm) => {
+           const Qm = Math.max(mm.length, xm.length);
+           for (let Om = 0; Om < Qm; Om++) {
+             var am, Xm;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L569-L585` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L490-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L490-L521) · [Before (L569-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L569-L585)

```diff
-         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
-         return hh && (Bh.plans ??= this.fetchPlans().then((hh => (Bh.settledPlans = hh, hh)))), await Promise.all([Bh.games, hh ? Bh.plans : null]), Wh(Bh, hh)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const hh = {
-           staleAt: this.now() + oh.c,
-           games: this.fetchGames().then((bh => {
-             let {
-               games: Bh
-             } = bh;
-             return hh.settledGames = Bh, Bh
-           }), (bh => (console.error("MemberCores: loading the games to spend MemberCores in failed:", bh), hh.settledGames = null, hh.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
+       },
+       Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
+     let cm = null,
+       Km = null,
+       ym = -1;
+     const em = () => {
+         var mm;
+         const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
+           Qm = "number" === typeof xm ? xm : null;
+         if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
+         let Om = null;
+         const nm = [],
+           em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
+         for (const cm of (0, Xm.h)()) {
+           const mm = cm.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L587-L590` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L523-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L523-L566) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L587-L590)

```diff
-     }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
+   },
+   39515: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Nm,
+       D: () => wm,
+       E: () => Im,
+       G: () => Um,
+       H: () => Em,
+       e: () => Ym,
+       f: () => dm,
+       i: () => gm,
+       m: () => hm,
+       q: () => Tm,
+       s: () => Zm,
+       w: () => fm,
+       y: () => Gm,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L593-L599` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L569-L571) · [Before (L593-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L593-L599)

```diff
-       if (!(0, kh.memberCorePlansSold)()) return;
-       Th.load(!0);
-       const {
-         data: hh,
-         failed: bh
-       } = Oh.c.getState();
-       null !== hh || bh || Oh.c.refreshUnlessFetching()
+       Pm.forEach((mm => {
+         mm()
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L602-L610` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L574-L583) · [Before (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L602-L610)

```diff
-     function th(hh, bh) {
-       const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
-       return (0, xh.useEffect)((() => {
-         if (!hh) return;
-         let Bh = !1;
-         return Th.load(bh).then((hh => {
-           Bh || Vh(hh)
-         })), () => {
-           Bh = !0
+     function Jm() {
+       if (!em) {
+         const mm = am.f.getItem(cm);
+         em = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof mm && null !== mm ? mm : {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L585-L586) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L612)

```diff
-       }), [hh, bh]), hh ? Bh : null
+       }
+       return em
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L615-L631` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L589-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L589-L594) · [Before (L615-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L615-L631)

```diff
-     function fh() {
-       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const bh = (0, kh.useMemberCorePlansSold)(),
-         Bh = th(hh && bh, !0);
-       return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
-         const [Bh] = bh;
-         return void 0 === Bh ? null : {
-           games: hh,
-           levels: bh.map((hh => {
-             let {
-               cores: bh
-             } = hh;
-             return bh
-           })),
-           smallestPlan: Bh.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Am(mm) {
+       const xm = Jm();
+       xm[mm] || (em = {
+         ...xm,
+         [mm]: !0
+       }, am.f.setItem(cm, em))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L634-L636` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L597-L598) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L634-L636)

```diff
-     function Xh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
+     function Zm(mm) {
+       return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L638-L679` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L600-L602) · [Before (L638-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L638-L679)

```diff
-   },
-   10534: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => nh,
-       g: () => Wh,
-       i: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(3286),
-       kh = Bh(1965),
-       Oh = Bh(2139),
-       vh = Bh(1388),
-       Zh = Bh(1391);
-     class Rh extends Vh.b {
-       constructor() {
-         super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function km(mm) {
+       return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L683-L692` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L605-L607) · [Before (L683-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L683-L692)

```diff
-     function oh() {
-       const {
-         userContext: hh
-       } = (0, vh.e)();
-       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
-       const bh = (0, Vh.f)(nh, !0);
-       return bh.accountId === hh.whamm ? bh : {
-         ...bh,
-         data: null
-       }
+     function om(mm) {
+       var xm;
+       return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L696` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L611-L616) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L696)

```diff
-       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
+       if (! function(mm) {
+           return Dm ? Dm.name === mm : "welcome" === mm
+         }(mm) || !km(xm) || om(mm).has(xm)) return !1;
+       if (Dm) return !0;
+       const Qm = Km[xm];
+       return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L711` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L619) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L711)

```diff
-     function kh(hh, bh) {
+     function Tm(mm) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L713` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L621) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L713)

```diff
-       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+       return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L717-L723` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L625-L626) · [Before (L717-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L717-L723)

```diff
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh.productId);
-         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
-           cores: bh,
-           pkg: hh
-         }]
-       })).sort(((hh, bh) => hh.cores - bh.cores))
+       var xm;
+       Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L731-L734` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L630-L634) · [Before (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L731-L734)

```diff
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh);
-         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
-       }))
+       const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
+       if (!xm) return;
+       om(xm).add(mm);
+       const Qm = Km[mm];
+       Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L738` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L638-L642) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L738)

```diff
-       return hh.filter((hh => bh.includes(hh.cores)))
+       const Qm = Zm(mm),
+         am = om(mm);
+       for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
+         if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
+       return null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L741-L749` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L645-L646) · [Before (L741-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L741-L749)

```diff
-     function nh(hh, bh, Bh) {
-       if (null === hh) return new Map;
-       let xh = [];
-       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
-         let {
-           delegationId: Bh
-         } = bh;
-         return [Bh, hh.date.at]
-       })))
+     function Gm(mm, xm) {
+       return null !== sm(mm, xm)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L766-L767` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L649-L651) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L766-L767)

```diff
-     function nh(hh) {
-       return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
+     function fm(mm, xm) {
+       const Qm = sm(mm, xm);
+       Qm && (om(mm).delete(Qm), tm())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L771` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L655-L658) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L771)

```diff
-       return (0, xh.useMemo)((() => null === hh ? [] : (0, Zh.e)(hh)), [hh])
+       rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
+         const xm = Km[mm];
+         xm && Am(xm)
+       })), tm()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L775-L784` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L662-L665) · [Before (L775-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L775-L784)

```diff
-       let {
-         subscription: bh,
-         reload: Bh
-       } = hh;
-       const xh = oh(nh(bh) && (0, Oh.storeChangesPlansHere)() ? bh.actions.changeTo : null);
-       return null === bh || 0 === xh.length ? null : {
-         subscription: bh,
-         levels: xh,
-         reload: Bh
-       }
+       Dm = {
+         name: mm,
+         stepsDone: new Set
+       }, tm()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L787-L799` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L668-L669) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L787-L799)

```diff
-     function Th(hh) {
-       let {
-         subscription: bh
-       } = hh;
-       const Bh = nh(bh),
-         xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
-         kh = Bh ? bh.info.pendingProductId : null,
-         Oh = null === kh ? null : (0, Vh.I)(kh);
-       return null === bh || 0 === xh.length && null === Oh ? null : {
-         subscription: bh,
-         levels: xh,
-         movingTo: Oh
-       }
+     function Nm() {
+       (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L809-L848` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L672-L674) · [Before (L809-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L809-L848)

```diff
-     function th(hh) {
-       let {
-         inPopup: bh = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Bh = (0, Oh.useMemberCorePlansSold)(),
-         {
-           offer: nh,
-           purchaseUnderWay: oh,
-           notice: Wh,
-           subscribeHeld: Th,
-           mountedRef: th,
-           checkOut: fh,
-           retry: Xh
-         } = (0, Rh.d)(Hh, hh),
-         [Kh, mh] = (0, xh.useState)(!1);
-       let wh = null;
- ... (24 more removed lines; see GitHub link above)
+     function wm(mm, xm) {
+       const Qm = xm ? mm : Fm === mm ? null : Fm;
+       Qm !== Fm && (Fm = Qm, tm())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L871-L878` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L678) · [Before (L871-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L871-L878)

```diff
-       let {
-         customerInfo: Bh
-       } = hh;
-       const xh = (0, Oh.c)(Bh.entitlements, bh);
-       if (void 0 !== xh) return Object.entries(Bh.subscriptions).find((hh => {
-         let [, bh] = hh;
-         return bh.productId === xh.productId && bh.store === xh.store && !(0, Vh.k)(bh.status)
-       }))
+       um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L882-L984` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L682-L683) · [Before (L882-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L882-L984)

```diff
-       var bh;
-       return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
-     }
- 
-     function Kh(hh, bh) {
-       var Bh;
-       const {
-         userContext: Vh
-       } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
-       lh.current = hh;
-       const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
-       (0, xh.useEffect)((() => {
-         if (!mh) return;
-         let hh = !1;
-         const bh = () => {
-           (async function(hh) {
- ... (87 more removed lines; see GitHub link above)
+       return Pm.add(mm), () => {
+         Pm.delete(mm)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L988-L1009` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L687) · [Before (L988-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/184.js#L988-L1009)

```diff
-   10547: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       let Bh = function(hh) {
-         let bh = 0;
-         for (const {
-             cores: Bh
-           }
-           of hh) bh += Bh;
-         return bh
-       }(hh);
-       const xh = [],
-         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
-       for (const kh of Vh) {
-         if (Bh <= bh) break;
-         xh.push(kh), Bh -= kh.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L528) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L21)

```diff
-   39430: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       prefetchStoreOffers: () => vh
-     });
-     var xh = Bh(19),
-       Vh = Bh(5382),
-       kh = Bh(2389),
-       Oh = Bh(10576);
- 
-     function vh(hh) {
-       let bh = !1;
-       (0, kh.f)((() => {
-         (0, Vh.k)();
-         (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
-       })), bh = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10753: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(2833),
+       gm = Qm(127),
+       Ym = Qm(2042),
+       cm = Qm(10707),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(2007),
+       Fm = Qm(8632),
+       bm = Qm(1934),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L24-L35` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L531-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L531-L542) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L24-L35)

```diff
-       d: () => Xh,
-       e: () => fh
-     });
-     var xh = Bh(52),
-       Vh = Bh(2773),
-       kh = Bh(2748),
-       Oh = Bh(10534),
-       vh = Bh(10539),
-       Zh = Bh(5382),
-       Rh = Bh(1965),
-       nh = Bh(1391),
-       oh = Bh(2770);
+       g: () => um,
+       k: () => Dm
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(2798),
+       nm = Qm(10707),
+       gm = Qm(10712),
+       Ym = Qm(5615),
+       cm = Qm(1994),
+       Km = Qm(1397),
+       ym = Qm(2826);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L546) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L39)

```diff
-       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
+       const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L569) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L62)

```diff
-         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
+         const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L80` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L587) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L80)

```diff
-     }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L590) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L83)

```diff
-     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
+     })), (async () => (0, gm.h)(await (0, Ym.j)(Xm.O))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L91-L92` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L598-L599) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L91-L92)

```diff
-       } = Oh.c.getState();
-       null !== hh || bh || Oh.c.refreshUnlessFetching()
+       } = nm.b.getState();
+       null !== mm || xm || nm.b.refreshUnlessFetching()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L612) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L105)

```diff
-       }), [hh, bh]), hh ? Bh : null
+       }), [mm, xm]), mm ? Qm : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L129-L133` → after: `L636-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L636-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L636-L641) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L129-L133)

```diff
-       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
-     }
-   },
-   10534: (hh, bh, Bh) => {
-     Bh.d(bh, {
+       return null !== (mm = null === (xm = Vm(!0, !1)) || void 0 === xm ? void 0 : xm.games) && void 0 !== mm ? mm : null
+     }
+   },
+   10707: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L135-L143` → after: `L643-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L643-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L643-L650) · [Before (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L135-L143)

```diff
-       g: () => Wh,
-       i: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(3286),
-       kh = Bh(1965),
-       Oh = Bh(2139),
-       vh = Bh(1388),
-       Zh = Bh(1391);
+       g: () => ym
+     });
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L146` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L653) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L146)

```diff
-         super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L168` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L675) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L168)

```diff
-         return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L686) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L179)

```diff
-       } = (0, vh.e)();
+       } = (0, gm.d)();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L182` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L689) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L182)

```diff
-       return bh.accountId === hh.whamm ? bh : {
+       return xm.accountId === mm.whamm ? xm : {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L192-L195` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L699-L702) · [Before (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L192-L195)

```diff
-   10539: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       g: () => Rh,
+   10712: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       f: () => cm,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L198-L202` → after: `L705-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L705-L709) · [Before (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L198-L202)

```diff
-       m: () => vh,
-       n: () => kh
-     });
-     var xh = Bh(2773),
-       Vh = Bh(10547);
+       n: () => gm,
+       r: () => Om
+     });
+     var am = Qm(2833),
+       Xm = Qm(10716);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L713) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L206)

```diff
-       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L211-L212` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L718-L719) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L211-L212)

```diff
-         const bh = (0, xh.I)(hh.productId);
-         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
+         const xm = (0, am.M)(mm.productId);
+         return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L726-L727) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L219-L220)

```diff
-       entitlementId: xh.F,
-       placementId: xh.J
+       entitlementId: am.H,
+       placementId: am.O
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L225-L226` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L732-L733) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L225-L226)

```diff
-         const bh = (0, xh.I)(hh);
-         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+         const xm = (0, am.M)(mm);
+         return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L237` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L744) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L237)

```diff
-       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
+       return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L752-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L752-L988) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L245)

```diff
-   10547: (hh, bh, Bh) => {
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
+ 
+     function Km(mm) {
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L264` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L1007) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/185.js#L264)

```diff
-       e: () => xh
+       b: () => am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   10612: (hh, bh, Bh) => {
+   39402: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L6-L29` → after: `L6-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L6-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L6-L217) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L6-L29)

```diff
-       default: () => Sh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(7724),
-       Oh = Bh(52),
-       vh = Bh(1986),
-       Zh = Bh(2639),
-       Rh = Bh(1334),
-       nh = Bh(7726),
-       oh = Bh(1467),
-       Wh = Bh(1835),
-       Th = Bh(1937),
-       Hh = Bh(1974),
-       th = Bh(1924),
-       fh = Bh(7526),
- ... (8 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => gm
+     });
+     var am = Qm(16),
+       Xm = Qm(5615),
+       Om = Qm(2415),
+       nm = Qm(10749);
+ 
+     function gm(mm) {
+       let xm = !1;
+       (0, Om.g)((() => {
+         (0, Xm.k)();
+         (xm || void 0 === mm ? "landingPage" === am.e.get("gameState") : mm) && (0, nm.c)()
+       })), xm = !0
+     }
+   },
+   10749: (mm, xm, Qm) => {
+ ... (196 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L31-L37` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L219-L221) · [Before (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L31-L37)

```diff
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       Lh = Object.keys(Qh);
+       entitlementId: am.H,
+       placementId: am.O
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L40-L258` → after: `L224-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L224-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L224-L250) · [Before (L40-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L40-L258)

```diff
-       let {
-         hidden: bh,
-         setHidden: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, oh.D)(), [kh, vh] = (0, Oh.useState)(!1), Zh = (0, Oh.useRef)(null), Rh = (0, Oh.useRef)(null), nh = (0, Oh.useCallback)((() => {
-         vh(!1)
-       }), []);
-       (0, lh.c)(Zh, nh), (0, mh.t)("popup", Rh, nh, kh), (0, Oh.useEffect)((() => {
-         if (!kh) return;
-         const hh = hh => {
-           "Escape" === hh.key && (hh.stopPropagation(), nh())
-         };
-         return window.addEventListener("keydown", hh, !0), () => {
-           window.removeEventListener("keydown", hh, !0)
- ... (203 more removed lines; see GitHub link above)
+       return mm.flatMap((mm => {
+         const xm = (0, am.M)(mm);
+         return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
+       }))
+     }
+ 
+     function cm(mm, xm) {
+       return mm.filter((mm => xm.includes(mm.cores)))
+     }
+ 
+     function Km(mm, xm, Qm) {
+       if (null === mm) return new Map;
+       let am = [];
+       return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
+         let {
+           delegationId: Qm
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L260-L479` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L252-L259) · [Before (L260-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L260-L479)

```diff
-         }
-         case "achievements": {
-           const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
-           if (hh) {
-             const Bh = bh.ffCount - 1;
-             return Bh > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: hh,
-                 count: Bh
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: hh
- ... (204 more removed lines; see GitHub link above)
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+         if (Qm <= xm) break;
+         am.push(Om), Qm -= Om.cores
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L612-L696` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L265) · [Before (L612-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/186.js#L612-L696)

```diff
-     });
-     var xh = Bh(52),
-       Vh = Bh(1804);
- 
-     function kh(hh, bh, Bh) {
-       const xh = {
-         ...hh
-       };
-       return xh[bh] = Bh, xh
-     }
- 
-     function Oh(hh, bh, Bh, Oh, vh) {
-       const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
-       nh !== bh && (oh(bh), Rh(null));
-       const Wh = (0, xh.useRef)({}),
-         Th = (0, xh.useRef)(0),
- ... (69 more removed lines; see GitHub link above)
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   44313: (hh, bh, Bh) => {
+   10786: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L8) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L11)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L22` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L16) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L13-L22)

```diff
-       Oh = Bh(133),
-       vh = Bh(745),
-       Zh = Bh(5060),
-       Rh = Bh(2009),
-       nh = Bh(1467),
-       oh = Bh(5764),
-       Wh = Bh(1546),
-       Th = Bh(3636),
-       Hh = Bh(2989),
-       th = Bh(1974),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(2014),
+       Ym = Qm(2695),
+       cm = Qm(1351),
+       Km = Qm(7912),
+       ym = Qm(1469),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L24-L35` → after: `L18-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L18-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L18-L37) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L24-L35)

```diff
-       Xh = Bh(1384),
-       Kh = Bh(10617),
-       mh = Bh(3138);
-     var wh = Bh(8099),
-       lh = Bh(1364);
-     const Ch = 5,
-       ih = 10,
-       Yh = (0, Zh.c)() ? () => Promise.all([Bh.e(319), Bh.e(318)]).then((() => Bh(56020))) : null;
- 
-     function Qh(hh, bh) {
-       return "achievements" === hh.ffKind && bh ? hh.ffKeys.filter((hh => null !== bh.getFriendsFeedAchievementTitle(hh))) : []
-     }
+       Fm = Qm(1949),
+       bm = Qm(2007),
+       Vm = Qm(1934),
+       Dm = Qm(7705),
+       um = Qm(7978),
+       Pm = Qm(1394),
+       tm = Qm(1541),
+       Jm = Qm(1523),
+       Am = Qm(3002),
+       Zm = Qm(10788),
+       km = Qm(2294),
+       om = Qm(1375);
+     const Sm = {
+         played: "friendsFeed:filterPlayed",
+         achievements: "friendsFeed:filterAchievements",
+         published: "friendsFeed:filterPublished",
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L41-L42) · [Before (L39-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L39-L64)

```diff
-         entry: bh,
-         achievements: Bh,
-         listed: xh
-       } = hh;
-       const Vh = xh ? void 0 : Qh(bh, Bh)[0],
-         kh = void 0 !== Vh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.hasFriendsFeedAchievementIcon(Vh)) ? Vh : void 0;
-       if (void 0 !== kh && Bh) return (0, lh.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, lh.jsx)(Bh.FriendsFeedAchievementIcon, {
-           achievementKey: kh
-         })
-       });
-       const Oh = "played" === bh.ffKind && null !== bh.ffMinutes ? "stopwatch" : Kh.e[bh.ffKind];
-       return (0, lh.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${bh.ffKind}`,
-         children: (0, lh.jsx)(fh.b, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: xm,
+         setHidden: Qm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L68-L98` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L46-L100) · [Before (L68-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L68-L98)

```diff
-       } = (0, nh.D)(), [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)(null), Rh = Qh(bh, Bh);
-       if ((0, xh.useEffect)((() => {
-           var hh;
-           Oh && (null === (hh = Zh.current) || void 0 === hh || hh.focus())
-         }), [Oh]), "achievements" !== bh.ffKind || !Bh || 0 === Rh.length) return null;
-       if (1 === Rh.length) return (0, lh.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: Bh.getFriendsFeedAchievementDescription(Rh[0])
-       });
-       const oh = Vh ? Rh.slice(1) : Rh,
-         Wh = Rh.length - oh.length,
-         Th = Vh ? 1 / 0 : Kh.b,
-         {
-           listed: Hh,
-           more: th,
-           canOpen: Xh
- ... (15 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), [Om, gm] = (0, nm.useState)(!1), Ym = (0, nm.useRef)(null), cm = (0, nm.useRef)(null), Km = (0, nm.useCallback)((() => {
+         gm(!1)
+       }), []);
+       (0, Am.b)(Ym, Km), (0, tm.w)("popup", cm, Km, Om), (0, nm.useEffect)((() => {
+         if (!Om) return;
+         const mm = mm => {
+           "Escape" === mm.key && (mm.stopPropagation(), Km())
+         };
+         return window.addEventListener("keydown", mm, !0), () => {
+           window.removeEventListener("keydown", mm, !0)
+         }
+       }), [Om, Km]);
+       return (0, om.jsxs)("div", {
+         ref: Ym,
+         className: "FriendsFeedFilter",
+         onClick: mm => {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L102-L104) · [Before (L100-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L100-L108)

```diff
-             }), (0, lh.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, lh.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: Bh.getFriendsFeedAchievementTitle(hh)
-               }), (0, lh.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: Bh.getFriendsFeedAchievementDescription(hh)
-               })]
+             }), (0, om.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: am(Sm[mm])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L106) · [Before (L110-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L110-L124)

```diff
-           }, hh)
-         })), th > 0 && (0, lh.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: Xh ? (0, lh.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               vh(!0)
-             },
-             children: kh("friendsFeed:andMore", {
-               count: th
-             })
-           }) : kh("friendsFeed:andMore", {
-             count: th
-           })
+           }, mm)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L110-L116) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L128-L137)

```diff
-     const dh = (0, xh.memo)((function(hh) {
-       let {
-         entry: bh,
-         player: Bh,
-         isYou: Vh,
-         names: kh,
-         nowMs: vh,
-         achievements: Zh,
-         expanded: Rh
-       } = hh;
+     var dm = Qm(10801);
+     const sm = new Set,
+       Gm = (0, nm.lazy)((() => (0, dm.b)().then((mm => ({
+         default: mm.FriendsFeedList
+       })))));
+ 
+     function fm() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L118-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L118-L149) · [Before (L139-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L139-L181)

```diff
-         t: oh,
-         selectedLanguage: Wh
-       } = (0, nh.D)(), Th = Qh(bh, Zh).length, Hh = Rh && Th >= 2, [th, fh] = (0, xh.useState)(!1), Xh = !Hh && Th >= 2, mh = (0, Kh.l)(oh, bh, Vh, Hh ? function(hh) {
-         return {
-           ...hh,
-           achievementTitle: () => null
-         }
-       }(kh) : kh), wh = "homePage:profileTimeAgo", Ch = "streakMilestone" === bh.ffKind || "streakLost" === bh.ffKind ? null : oh(wh, {
-         time: (0, Oh.R)((0, nh.p)(Wh.code, wh), bh.ffAt, vh)
-       });
-       return (0, lh.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, lh.jsx)(Ih, {
-           player: Bh,
-           isYou: Vh
-         }), (0, lh.jsx)(Lh, {
- ... (27 more removed lines; see GitHub link above)
+         t: mm
+       } = (0, ym.A)(), xm = (0, bm.useNavigatePreserveSearch)(), Qm = (0, gm.s)(), {
+         userContext: am,
+         isUserContextUpdating: tm
+       } = (0, Pm.d)(), {
+         feed: Jm,
+         answer: Am,
+         refetch: Zm
+       } = (0, dm.f)(am, tm ? null : dm.c), [km, Sm] = (0, nm.useState)(sm);
+       (0, nm.useEffect)((() => {
+         Ym.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), cm.d.close({
+           gameState: "landingPage"
+         })
+       }), [Qm.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L183-L196` → after: `L151-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L151-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L151-L188) · [Before (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L183-L196)

```diff
-             return "player" === hh.ffSlot ? (0, lh.jsx)(Jh, {
-               player: Bh,
-               isYou: Vh
-             }, bh) : (0, lh.jsx)(Sh, {
-               game: mh.game
-             }, bh)
-           }))
-         }), null !== Ch && (0, lh.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: Ch
-         }), (Rh || Xh && th) && (0, lh.jsx)(ph, {
-           entry: bh,
-           achievements: Zh,
-           beyondNamed: !Rh
+           })
+         }), (0, om.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, om.jsx)(Vm.e, {
+             padBack: !0,
+             onClick: Gm,
+             children: mm("general:back")
+           })
+         }), (0, om.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, om.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, om.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: mm("friendsFeed:title")
+             }), Jm && Jm.entries.length > 0 && (0, om.jsx)(rm, {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L227-L228` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L195-L196) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L227-L228)

```diff
-         player: bh,
-         isYou: Bh
+         feed: xm,
+         hiddenKinds: Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L232-L242` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L200-L210) · [Before (L232-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L232-L242)

```diff
-       } = (0, nh.D)();
-       return Bh || !bh ? (0, lh.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: Bh ? xh("friendsFeed:you") : "?"
-       }) : (0, lh.jsx)(th.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, vh.e)({
-           urlId: bh.ffUrlId,
-           name: bh.ffName
-         }),
-         children: bh.ffName
+       } = (0, ym.A)(), Xm = (0, nm.useMemo)((() => (0, Zm.r)(xm.entries)), [xm]), Om = (0, nm.useMemo)((() => Xm.filter((mm => !Qm.has(mm.ffKind)))), [Xm, Qm]);
+       return 0 === Om.length ? (0, om.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: am("friendsFeed:filteredEmpty")
+       }) : (0, om.jsx)(nm.Suspense, {
+         fallback: (0, om.jsx)(Fm.c, {}),
+         children: (0, om.jsx)(Gm, {
+           feed: xm,
+           entries: Om,
+           expanded: !0
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L366` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L214) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L366)

```diff
-   10617: (hh, bh, Bh) => {
+   10788: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L368-L371` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L216-L219) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L368-L371)

```diff
-       b: () => Oh,
-       e: () => kh,
-       h: () => wh,
-       l: () => Zh,
+       d: () => nm,
+       f: () => Om,
+       j: () => Jm,
+       k: () => Ym,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L373` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L221) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L373)

```diff
-       n: () => mh,
+       q: () => tm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L375` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L223) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L375)

```diff
-       t: () => Wh
+       u: () => em
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L377-L378` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L225-L226) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L377-L378)

```diff
-     var xh = Bh(10622),
-       Vh = Bh(133);
+     var am = Qm(10793),
+       Xm = Qm(135);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L389` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L237) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L389)

```diff
-       const Vh = Bh ? hh : hh.slice(0, xh);
+       const Xm = Qm ? mm : mm.slice(0, am);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L457` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L305) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L457)

```diff
-               return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
+               return (null !== (Qm = xm.minutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.minutes) && void 0 !== am ? am : -1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L459` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L307) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L459)

```diff
-           }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
+           }((null !== (Xm = xm.ffPlays) && void 0 !== Xm ? Xm : [xm]).map((xm => ({
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L515` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L363) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L515)

```diff
-       return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
+       return "ffGame" in am ? null !== (Xm = Qm.bloxdGame(am.ffGame)) && void 0 !== Xm ? Xm : {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L543-L546` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L391-L394) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L543-L546)

```diff
-         player: `${nh}player${nh}`,
-         game: `${nh}game${nh}`,
-         games: `${nh}games${nh}`,
-         more: `${nh}more${nh}`
+         player: `${Km}player${Km}`,
+         game: `${Km}game${Km}`,
+         games: `${Km}games${Km}`,
+         more: `${Km}more${Km}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L557` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L405) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L557)

```diff
-               game: `${nh}game${nh}`,
+               game: `${Km}game${Km}`,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L559` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L407) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L559)

```diff
-             })).map((hh => "ffText" in hh ? hh : {
+             })).map((mm => "ffText" in mm ? mm : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L564` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L412) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L564)

```diff
-         }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
+         }(mm, null !== (am = xm.games) && void 0 !== am ? am : []) : [{
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L578` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L426) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L578)

```diff
-       return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
+       return "ffGame" in xm || null !== xm.ffSchematicId ? "ffGame" in xm ? `g${xm.ffGame}` : `c${xm.ffSchematicId}` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L584` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L432) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L584)

```diff
-           return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
+           return `${mm.ffPlayer}|played|${Fm(mm.ffAt)}`;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L586` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L434) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L586)

```diff
-           return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
+           return `${mm.ffPlayer}|achievements|${Fm(mm.ffAt)}`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L594` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L442) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L594)

```diff
-       return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
+       return (null !== (Qm = xm.ffMinutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.ffMinutes) && void 0 !== am ? am : -1) || xm.ffAt - mm.ffAt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L613` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L461) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L613)

```diff
-         }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
+         }(null !== Qm && void 0 !== Qm ? Qm : [am], xm), Om = Math.max(mm.ffAt, xm.ffAt);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L626` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L474) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L626)

```diff
-         const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
+         const Qm = Array.from(new Set([...mm.ffKeys, ...xm.ffKeys])).slice(0, am.c);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L642` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L490) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/187.js#L642)

```diff
-             if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
+             if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % Xm.e !== Xm.e - 1) return mm;
```
