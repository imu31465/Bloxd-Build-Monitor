# Changed — Bundle Modifications Report (Part 050 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `50 / 119` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 40. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L675-L886` → after: `L601-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L601-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L601-L619) · [Before (L675-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L675-L886)

```diff
-       } = (0, jx.J)(), {
-         userContext: yx,
-         isUserContextUpdating: Ux
-       } = (0, ox.c)(), kx = (0, rx.e)(), {
-         gameState: Lx
-       } = (0, Ax.j)(["gameState"]), [Ox, EE] = (0, Kx.useState)({}), KE = (0, Kx.useRef)(Ox);
-       KE.current = Ox;
-       const [vE, BE] = (0, Kx.useState)({}), [oE, cE] = (0, Kx.useState)(null), {
-         previewEmote: pE,
-         triggerEmote: hE
-       } = (0, ux.e)(), PE = (0, Kx.useRef)(px.p.reduce(((xx, Ex) => (xx[Ex] = (0, dx.d)(Ex), xx)), {})), SE = (0, Kx.useRef)(!1), dE = (0, Kx.useRef)(null), {
-         listRef: GE,
-         listProps: uE,
-         isSectionDrawn: aE,
-         sectionRef: RE
-       } = rE(cx, Vx, Ix), [tE, AE] = (0, Kx.useState)(!1), bE = (0, Kx.useRef)(pE);
- ... (196 more removed lines; see GitHub link above)
+       } = (0, oT.G)();
+       return (0, MT.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, MT.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, MT.jsx)(WT.d, {
+             name: "circle-check"
+           }), (0, MT.jsx)(BT.d, {
+             amount: wT
+           }), (0, MT.jsx)("span", {
+             children: dT("newPlayerDeal:added")
+           })]
+         }), (0, MT.jsx)(mT.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: NT,
+           children: dT("general:ok")
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L888-L948` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L621-L627) · [Before (L888-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L888-L948)

```diff
-       function CE() {
-         return (0, Jx.jsxs)(Jx.Fragment, {
-           children: [!1, (0, Jx.jsx)(ex, {
-             wornOutfit: (0, Gx.l)(PE.current),
-             onApply: xx => {
-               XE(xx)
-             }
-           }), (0, Jx.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: JE.map((xx => {
-               let [Ex, Hx] = xx;
-               const {
-                 cosmetics: Kx
-               } = Hx, rx = (0, Sx.e)(Hx), vx = (0, Nx.z)(Kx, qE), Bx = !vx && function(xx, Ex) {
-                 return Object.entries(Ex).some((Ex => {
-                   let [Hx, Kx] = Ex;
- ... (45 more removed lines; see GitHub link above)
+     function UT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: NT
+       } = (0, hT.b)(), yT = (TT, NT) => {
+         wT(), (0, rT.d)(TT, NT, {
+           newPlayerDeal: !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L950-L985` → after: `L629-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L629-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L629-L645) · [Before (L950-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L950-L985)

```diff
-       }
- 
-       function sE(xx) {
-         return (0, Jx.jsxs)(Jx.Fragment, {
-           children: [("cape" === xx || "nameColour" === xx) && !(0, Px.c)(yE) && (0, Jx.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, Jx.jsx)(tx.h, {}), lx((0, tx.r)(Date.now()).unlockWithKey), IE && (0, Jx.jsx)(Rx.m, {
-               onClick: () => {
-                 Wx()
-               },
-               children: lx("general:getItNow")
-             })]
-           }), "characters" === xx && CE(), "emote" === xx && (0, Jx.jsx)(fE, {
-             emotes: lE.get("emote"),
-             equippedEmoteIds: (0, Nx.r)(PE.current.emote, qE, VE),
-             ownedPacks: qE,
- ... (20 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: YT,
+         notice: oT,
+         buy: VT
+       } = (0, xT.d)(yT), mT = (0, GT.usePageBillingEligible)(NT), WT = (0, AT.o)(), BT = null === WT ? !mT : WT.guest && !NT.isLoggedIn();
+       return {
+         purchaseUnderWay: YT,
+         notice: oT,
+         needsLogin: BT,
+         buyPack: function(wT, rT) {
+           (0, ST.D)("new_player_deal.buy", (0, DT.d)(wT.arm, TT, rT.pack.packageId)), null === WT ? VT(function(TT) {
+             return {
+               sku: TT.pack.packageId,
+               tier: TT.tier,
+               amount: TT.pack.gems,
+               bonusPercent: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L987-L1057` → after: `L647-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L647-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L647-L666) · [Before (L987-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L987-L1057)

```diff
-           }), "characters" !== xx && "emote" !== xx && (Ex = xx, (0, Jx.jsxs)(Jx.Fragment, {
-             children: [!1, (0, Jx.jsx)("div", {
-               className: Tx()("CharCustomisationSectionItems", {
-                 CharCustomisationSectionItemsWide: "profileEffect" === Ex
-               }),
-               children: lE.get(Ex).map((xx => {
-                 let {
-                   wH: Hx,
-                   hasColours: Kx
-                 } = xx;
-                 return NE(Ex, Hx, Kx)
-               }))
-             })]
-           }))]
-         });
-         var Ex
- ... (55 more removed lines; see GitHub link above)
+           }(rT), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((TT => {
+             ! function(TT, wT, NT) {
+               const yT = (0, ST.b)(wT);
+               switch (TT.kind) {
+                 case "completed":
+                   fT(yT, NT);
+                   break;
+                 case "pending":
+                 case "blocked":
+                   uT.followForPage(TT.intentId, (() => {
+                     FT.premiumCurrencyWalletStore.refresh(), fT(yT, NT)
+                   }));
+                   break;
+                 case "unknownPackage":
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1059-L1111` → after: `L668-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L668-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L668-L677) · [Before (L1059-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L1059-L1111)

```diff
-             }), null !== WE && (0, Jx.jsx)(TE, {
-               nH: WE.nH,
-               wH: WE.wH,
-               colourGroup: OE,
-               onPickColour: xx => {
-                 zE(WE, xx)
-               }
-             }), null !== iE && (0, Jx.jsx)("div", {
-               className: "CharCustomisationPreviewActions",
-               children: (0, Jx.jsx)(ZE, {
-                 get: iE
-               })
-             })]
-           })]
-         })
-       })
- ... (37 more removed lines; see GitHub link above)
+             }(TT, NT, rT)
+           })) : BT ? yT(rT.pack.packageId, null) : fT((0, ST.b)(NT), rT) && (0, RT.u)() && (0, RT.E)({
+             amount: rT.pack.gems,
+             bonus: 0,
+             bonusTrack: null,
+             tier: rT.tier,
+             key: null,
+             heldInWallet: 0
+           })
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1124` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L680-L681) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L1124)

```diff
-   }
+   },
+   37451: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   37696: (xx, Ex, Hx) => {
+   37467: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/272.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       b: () => rx,
-       c: () => vx
+       d: () => dT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L9-L458` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/272.js#L8) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/272.js#L9-L458)

```diff
-     var Kx = Hx(5694);
- 
-     function rx() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Ex = new BroadcastChannel(Kx.h);
-         Ex.postMessage({
-           stored: xx
-         }), Ex.close()
-       } catch {
-         return null
-       }
-       return xx
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const dT = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [272, 273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   37712: (xx, Ex, Hx) => {
+   40039: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L190) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L8)

```diff
-       g: () => Sx,
+       h: () => GT,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L14-L22` → after: `L194-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L194-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L194-L216) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L14-L22)

```diff
-       s: () => Px,
-       u: () => fx,
-       v: () => px
-     });
-     const Kx = 1179937895,
-       rx = 1313821514;
-     class vx extends Error {
-       constructor(xx) {
-         super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
+       r: () => YT
+     });
+     var dT = NT(40043),
+       yT = NT(4260),
+       rT = NT(4253);
+ 
+     function xT(TT) {
+       return TT.achRecent.length > 0 || TT.achSets.some((TT => TT.achUnlocked > 0))
+     }
+ 
+     function YT(TT, wT) {
+       var NT;
+       return wT || (null !== (NT = TT.achXp) && void 0 !== NT ? NT : 0) > 0 || xT(TT)
+     }
+ 
+     function GT(TT) {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L24-L27` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L218-L224) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L24-L27)

```diff
-     }
-     class Bx extends Error {
-       constructor(xx) {
-         super(xx), this.name = "GlbError"
+       if (0 === NT.length && 0 === xT.length) return null;
+       const GT = new Set(xT);
+       return {
+         keys: NT,
+         xp: YT,
+         inGames: xT.length,
+         inGameScope: 1 === GT.size ? [...GT][0] : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L30-L148` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L227-L239) · [Before (L30-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L30-L148)

```diff
-     class ox extends Bx {
-       constructor(xx, Ex, Hx) {
-         super(`fetching ${xx} failed: ${0===Ex?Hx:`${Ex} ${Hx}`}`), this.status = Ex
-       }
-     }
- 
-     function fx(xx) {
-       return Reflect.get(xx, "scene")
-     }
-     const cx = 5130562,
-       Tx = "is not a binary glTF 2.0 file";
- 
-     function px(xx) {
-       var Ex;
-       const Hx = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
-         Bx = function(xx) {
- ... (103 more removed lines; see GitHub link above)
+ 
+     function oT(TT) {
+       return TT.achSets.filter((TT => TT.achScope !== yT.cb && TT.achUnlocked > 0)).sort(((TT, wT) => wT.achUnlocked - TT.achUnlocked || wT.achUnlocked / wT.achTotal - TT.achUnlocked / TT.achTotal))
+     }
+     const VT = 4;
+ 
+     function hT(TT) {
+       return TT > VT + 1 ? VT : TT
+     }
+ 
+     function mT(TT) {
+       return TT.achRecent.filter((wT => null === wT.achKey || !TT.achShowcase.includes(wT.achKey)))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L150-L308` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/273.js#L241-L245) · [Before (L150-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/273.js#L150-L308)

```diff
-   37702: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       packDisplayName: () => jx,
-       packModelMessage: () => Yx,
-       packModelSummary: () => dx,
-       refusedPackModels: () => Sx
-     });
-     var Kx = Hx(37709),
-       rx = Hx(37712);
-     const vx = "DRACO",
-       Bx = 0,
-       ox = 1,
-       fx = 0,
-       cx = 1,
-       Tx = 32768;
- 
- ... (143 more removed lines; see GitHub link above)
+   37467: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => dT
+     });
+     const dT = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [272, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   37709: (xx, Ex, Hx) => {
+   42348: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6-L7` → after: `L6-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L131) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L7)

```diff
-       d: () => Xx,
-       g: () => Fx,
+       e: () => FT,
+       i: () => WT
+     });
+     NT(42354);
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(1414),
+       YT = NT(1501),
+       GT = NT(40041),
+       oT = NT(42333),
+       VT = NT(40056),
+       hT = NT(42356),
+       mT = NT(1513);
+ 
+     function WT() {
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10-L67` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L134-L137) · [Before (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L67)

```diff
-     var Kx = Hx(37712);
-     const rx = {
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
-       vx = {
-         items: 1024,
-         perFile: 1024,
- ... (42 more removed lines; see GitHub link above)
+     var dT = NT(4260),
+       yT = NT(1414),
+       rT = NT(40056),
+       xT = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L70` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L140) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L70)

```diff
-       return xx.toLocaleString("en-US")
+       return `AchievementDifficulty-${TT}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L73-L74` → after: `L143-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L143-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L143-L163) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L73-L74)

```diff
-     function Sx(xx, Ex, Hx) {
-       return xx > Ex ? `has ${Yx(xx)} ${Hx} (the limit is ${Yx(Ex)})` : null
+     function GT(TT) {
+       let {
+         difficulty: wT,
+         labelShown: NT = !0
+       } = TT;
+       const {
+         t: GT
+       } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
+       return (0, xT.jsxs)("span", {
+         className: `AchievementDifficultyPips ${YT(wT)}`,
+         children: [(0, xT.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
+             className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, TT)))
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L77-L78` → after: `L183-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L183-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L183-L346) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L77-L78)

```diff
-     function dx(xx, Ex) {
-       return Number.isInteger(xx) && xx >= 0 && xx < (null !== Ex && void 0 !== Ex ? Ex : 0)
+     function WT(TT) {
+       var wT;
+       const [NT, yT] = (0, dT.useState)(null);
+       return (0, dT.useEffect)((() => {
+         if (null === TT || mT.has(TT) || ! function(TT) {
+             return oT.has(TT)
+           }(TT)) return;
+         let wT = !0;
+         return async function(TT) {
+           const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
+           return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
+         }(TT).then((NT => {
+           null !== NT && (mT.set(TT, NT), wT && yT({
+             scope: TT,
+             art: NT
+           }))
+ ... (148 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L82` → after: `L361-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L361-L370) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L82)

```diff
-       return Number.isInteger(xx) && xx >= 0
+       switch (TT.kind) {
+         case "unlock":
+           return [TT.event.key];
+         case "moreUnlocks":
+           return TT.events.map((TT => TT.key));
+         case "backfill":
+           return TT.backfill.keys;
+         case "claimed":
+           return TT.claimed.keys
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L86` → after: `L374-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L374-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L374-L380) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L86)

```diff
-       return void 0 !== xx && (!Array.isArray(xx) || xx.length > Ex)
+       return "moreUnlocks" === TT.kind && "moreUnlocks" === wT.kind ? {
+         kind: "moreUnlocks",
+         events: [...TT.events, ...wT.events]
+       } : "claimed" === TT.kind && "claimed" === wT.kind ? {
+         kind: "claimed",
+         claimed: (0, GT.e)(TT.claimed, wT.claimed)
+       } : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L90` → after: `L403-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L403-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L403-L440) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L90)

```diff
-       return "object" === typeof xx && null !== xx && Object.keys(xx).length > Ex
+       var NT;
+       const dT = null !== (NT = (0, BT.b)(wT.companions, TT)) && void 0 !== NT ? NT : null,
+         yT = (0, bT.d)(wT, TT);
+       if (yT) {
+         const {
+           scope: wT,
+           id: NT,
+           title: rT,
+           description: xT,
+           gameName: YT
+         } = yT;
+         return {
+           key: TT,
+           scope: wT,
+           id: NT,
+           title: rT,
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L94-L95` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L444) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L94-L95)

```diff
-       var Ex;
-       return `${xx.normalized?"normalized ":""}${null!==(Ex=Kx.d[xx.componentType])&&void 0!==Ex?Ex:xx.componentType} ${xx.type}`
+       return TT.reduce(((TT, wT) => ST.f.indexOf(wT.difficulty) > ST.f.indexOf(TT.difficulty) ? wT : TT))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L99-L101` → after: `L448-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L448-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L448-L487) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L99-L101)

```diff
-       const Ex = Ex => {
-         var Hx;
-         return null !== (Hx = xx[Ex]) && void 0 !== Hx ? Hx : -1
+       return TT.filter((TT => null !== TT && "" !== TT)).join(" \xb7 ")
+     }
+ 
+     function cT(TT, wT, NT, dT, yT, rT) {
+       const xT = dT.length.toLocaleString(wT);
+       if ("claimed" === NT.kind) {
+         const yT = iT((0, lT.H)(TT, wT, NT.claimed.xp, NT.claimed.rewards)),
+           rT = "" === yT ? null : yT;
+         return 1 === dT.length ? {
+           name: dT[0].title,
+           happened: TT("achievements:toastClaimedOne"),
+           gains: rT,
+           description: null
+         } : {
+           name: TT("achievements:toastClaimedMany", {
+             count: xT
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L103` → after: `L489-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L489-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L489-L521) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L103)

```diff
-       return 255 === Ex(0) && 216 === Ex(1) ? "JPEG" : 82 === Ex(0) && 73 === Ex(1) && 87 === Ex(8) && 69 === Ex(9) ? "WebP" : 171 === Ex(0) && 75 === Ex(1) && 84 === Ex(2) && 88 === Ex(3) ? "KTX2" : "non-PNG"
+       if ("unlock" === NT.kind || 1 === dT.length) {
+         const [wT] = dT;
+         if (null !== wT.creatorGameName) return {
+           name: wT.title,
+           happened: (0, eT.jsxs)(eT.Fragment, {
+             children: [(0, eT.jsx)(kT.i, {}), iT([TT("achievements:toastCreator"), wT.creatorGameName])]
+           }),
+           gains: null,
+           description: wT.description
+         };
+         const NT = null === wT.companion ? TT("achievements:toastUnlocked") : TT("achievements:toastUnlockedWith", {
+           name: wT.companion
+         });
+         return {
+           name: wT.title,
+           happened: (0, eT.jsxs)(eT.Fragment, {
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L106-L107` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L524-L525) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L106-L107)

```diff
-     function Ax(xx) {
-       return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Ex, Hx) => xx[Hx] === Ex)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
+     function KT(TT, wT) {
+       return "claimed" !== TT.kind && oT(TT).some((TT => wT.claimable.includes(TT)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L111` → after: `L529-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L529-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L529-L719) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L111)

```diff
-       return /^[aeiou]/i.test(xx) ? `an ${xx}` : `a ${xx}`
+       const wT = function(TT, wT) {
+         const NT = oT(TT).flatMap((TT => {
+           var NT;
+           return wT.claimable.includes(TT) && null !== (NT = LT(TT, wT)) && void 0 !== NT ? NT : []
+         }));
+         return NT.length > 0 ? ET(NT).key : null
+       }(TT, xT.achievementClientState.getSnapshot());
+       null !== wT && (0, fT.i)(wT), rT.b.set({
+         openEverythingMenuName: yT.q
+       })
+     }
+     var PT = NT(4242);
+     (0, hT.i)({
+       View: function(TT) {
+         let {
+           toastKey: wT,
+ ... (175 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L115-L116` → after: `L732-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L732-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L732-L930) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L115-L116)

```diff
-       const Ex = xx.byteStride;
-       return void 0 === Ex || Number.isInteger(Ex) && Ex >= 4 && Ex <= 252 && Ex % 4 === 0
+       let {
+         achRarities: wT
+       } = TT;
+       return new Map(Object.entries(wT).map((TT => {
+         let [wT, {
+           achPercent: NT,
+           achTier: dT
+         }] = TT;
+         return [wT, {
+           percent: NT,
+           tier: dT
+         }]
+       })))
+     }
+     var xT = NT(1876),
+       YT = NT(1345),
+ ... (183 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L120-L124` → after: `L934-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L934-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L934-L944) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L120-L124)

```diff
-       var Kx, rx;
-       const vx = null === (Kx = xx.bufferViews) || void 0 === Kx ? void 0 : Kx[Hx];
-       if (!vx || !Ex || 0 !== vx.buffer) return null;
-       const Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
-       return !Gx(Bx) || !Gx(vx.byteLength) || Bx + vx.byteLength > Ex.byteLength ? null : Ex.subarray(Bx, Bx + vx.byteLength)
+       const dT = TT(`achievements:rarity_${NT.tier}`);
+       if (NT.percent > 0 && NT.percent < .1) return TT("achievements:rarityUnderTenth", {
+         tier: dT
+       });
+       const yT = NT.percent < 1 ? 1 : 0;
+       return TT("achievements:rarityLine", {
+         tier: dT,
+         percent: (Math.floor(NT.percent * 10 ** yT) / 10 ** yT).toLocaleString(wT, {
+           maximumFractionDigits: yT
+         })
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L128-L139` → after: `L948-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L948-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L948-L980) · [Before (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L128-L139)

```diff
-       var Hx, rx, vx;
-       const Bx = Kx.o[Ex.type],
-         ox = Kx.b[Ex.componentType];
-       if (!Bx || !ox || !Number.isInteger(Ex.count) || Ex.count < 0) return !1;
-       if (void 0 === Ex.bufferView) return !0;
-       const fx = null === (Hx = xx.bufferViews) || void 0 === Hx ? void 0 : Hx[Ex.bufferView],
-         cx = null !== (rx = Ex.byteOffset) && void 0 !== rx ? rx : 0;
-       if (!fx || !Gx(cx) || cx % ox !== 0) return !1;
-       const Tx = Bx * ox,
-         px = null !== (vx = fx.byteStride) && void 0 !== vx ? vx : Tx;
-       if (px < Tx) return !1;
-       return (0 === Ex.count ? 0 : cx + px * (Ex.count - 1) + Tx) <= fx.byteLength
+       return new Date(1e3 * wT).toLocaleDateString(TT, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
+     }
+ 
+     function uT(TT, wT) {
+       return new Date(wT).toLocaleDateString(TT, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
+     }
+ 
+     function fT(TT, wT, NT) {
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L143` → after: `L997-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L997-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L997-L1000) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L143)

```diff
-       return xx > rx.fileBytes ? `is ${(xx/Bx).toFixed(1)} MiB (the limit is ${rx.fileBytes/Bx} MiB)` : null
+       yT = {
+         key: TT,
+         atMs: performance.now()
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L147-L379` → after: `L1019-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1019-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L1019-L1022) · [Before (L147-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L147-L379)

```diff
-       try {
-         return function(xx, Ex) {
-           var Hx, Bx, px, Yx, Gx, Dx, Fx, Xx, qx, gx, Vx, Ix, lx, yx, Ux, kx, Mx;
-           const Jx = Array.isArray(xx.extensionsUsed) && xx.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(xx, Ex) {
-               var Hx, Kx;
-               const {
-                 items: rx,
-                 perFile: Bx,
-                 surfaces: ox,
-                 few: fx,
-                 bounds: cx,
-                 attributeMembers: Tx
-               } = vx;
-               if (ux(xx.extensionsRequired, fx) || ux(xx.animations, 1 / 0) || ux(xx.skins, 1 / 0)) return !0;
-               if (null !== (Hx = xx.animations) && void 0 !== Hx && Hx.length || null !== (Kx = xx.skins) && void 0 !== Kx && Kx.length) return !1;
- ... (217 more removed lines; see GitHub link above)
+       let NT = 0;
+       for (const rT in TT.unlocks) {
+         var yT;
+         (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L384-L386` → after: `L1028-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L1028-L1031) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L384-L386)

```diff
-       const Ex = Dx(xx.byteLength);
-       if (Ex) return Ex;
-       try {
+       const {
+         creatorSet: wT
+       } = TT, NT = [];
+       if (wT) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L388-L394` → after: `L1033-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1033-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L1033-L1059) · [Before (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L388-L394)

```diff
-           json: Ex,
-           bin: Hx
-         } = (0, Kx.v)(xx);
-         return Fx(Ex, Hx)
-       } catch (Hx) {
-         if (Hx instanceof Kx.m) return Hx.reason;
-         throw Hx
+           scope: rT,
+           name: xT
+         } = wT.game, YT = wT.achievements.map((wT => {
+           const NT = (0, dT.f)(rT, wT.id),
+             yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
+             xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
+           return {
+             key: NT,
+             scope: rT,
+             id: wT.id,
+             title: wT.title,
+             description: wT.description,
+             unlockedAt: yT,
+             progress: null === yT && void 0 !== wT.target ? {
+               value: Math.min(xT, wT.target),
+               target: wT.target
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L397` → after: `L1081-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1081-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/274.js#L1081-L1088) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/274.js#L397)

```diff
-   }
+   },
+   37467: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => dT
+     });
+     const dT = 10
+   },
+   42354: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L3)

```diff
- export const ids = [275];
+ export const ids = [272, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L5-L8` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L29) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L5-L8)

```diff
-   41010: (xx, Ex, Hx) => {
-     function Kx() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   53017: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       GameAchievementsPanel: () => LT,
+       default: () => eT
+     });
+     NT(40036);
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(1290),
+       YT = NT(40043),
+       GT = NT(42268),
+       oT = NT(1414),
+       VT = NT(42263),
+       hT = NT(1501),
+       mT = NT(1828),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L11` → after: `L32-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L32-L43) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L11)

```diff
-       return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
+       let {
+         view: wT,
+         className: NT
+       } = TT;
+       const {
+         t: dT
+       } = (0, oT.G)(), yT = (0, uT.q)(dT, wT);
+       return null !== yT && (0, fT.jsx)("span", {
+         className: rT()("AchievementProgressNote", NT),
+         title: dT("achievements:progressLimitDetail"),
+         children: yT
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L15` → after: `L48-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L48-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L48-L118) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L15)

```diff
-       return xx instanceof ArrayBuffer
+       let {
+         view: wT,
+         context: NT
+       } = TT;
+       const {
+         t: dT,
+         selectedLanguage: yT
+       } = (0, oT.G)(), xT = null === wT.unlockedAt, YT = (0, uT.i)(dT, wT), GT = xT || wT.toClaim ? (0, uT.N)(dT, yT.code, wT.xp) : null, VT = NT.rarities.get(wT.key), mT = (0, DT.l)(dT, yT.code, wT, Date.now()), BT = null === NT.claims && wT.scope !== RT.cb ? dT("achievements:cl … [truncated]
+         game: (0, uT.u)(dT, wT.scope)
+       }) : dT("achievements:toClaimTag");
+       return (0, fT.jsxs)(hT.d, {
+         level: 2,
+         surface: xT ? "panel" : "card",
+         className: rT()("AchievementRow", (0, AT.h)(wT.difficulty), {
+           Locked: xT
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L19-L105` → after: `L122-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L122-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L122-L159) · [Before (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L19-L105)

```diff
-       return !!Kx() && Buffer.isBuffer(xx)
-     }
-     var ox = Hx(41018).e,
-       fx = Hx(41025).d,
-       cx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Ex.c = function(xx) {
-       if (!rx(xx) && !vx(xx) && !Bx(xx)) throw new TypeError(cx);
-       var Ex = !1,
-         Hx = !1;
-       rx(xx) ? Ex = !0 : vx(xx) && (Hx = !0, xx = new Uint8Array(xx));
-       var Kx, ox, Tx, px = new fx(xx),
-         hx = px.maxCompressedLength();
-       if (Ex ? (Kx = new Uint8Array(hx), Tx = px.compressToBuffer(Kx)) : Hx ? (Kx = new ArrayBuffer(hx), ox = new Uint8Array(Kx), Tx = px.compressToBuffer(ox)) : (Kx = Buffer.alloc(hx), Tx = px.compressToBuffer(Kx)), !Kx.slice) {
-         var Px = new Uint8Array(Array.prototype.slice.call(Kx, 0, Tx));
-         if (Ex) return Px;
-         if (Hx) return Px.buffer;
- ... (71 more removed lines; see GitHub link above)
+       let {
+         secrets: wT
+       } = TT;
+       const {
+         t: NT,
+         selectedLanguage: dT
+       } = (0, oT.G)();
+       return (0, fT.jsxs)(hT.d, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, fT.jsx)(ST.d, {
+           className: "AchievementRowIcon",
+           scope: wT[0].scope,
+           id: wT[0].id,
+           locked: !0,
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L133-L138` → after: `L166-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L166-L182) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L133-L138)

```diff
-       for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
-     }
- 
-     function rx(xx, Ex, Hx, Kx) {
-       var rx;
-       for (rx = 0; rx < Kx; rx++) xx[Ex + rx] = xx[Ex - Hx + rx]
+       let {
+         gameNameWithVariation: NT,
+         inEventPanel: dT
+       } = TT;
+       const yT = function(TT) {
+           var wT;
+           return null !== (wT = YT.f.getAchievementSetsForGame((0, xT.e)(TT, !0))[0]) && void 0 !== wT ? wT : null
+         }(NT),
+         rT = (0, bT.f)(yT && {
+           achScope: yT.scope
+         }),
+         oT = "loaded" === rT.status ? rT.response : null;
+       return yT && null !== (null === oT || void 0 === oT ? void 0 : oT.achView) && (0, GT.j)(null !== (wT = null === oT || void 0 === oT ? void 0 : oT.achReleasedScopes) && void 0 !== wT ? wT : GT.d.releasedSets, yT.scope) ? (0, fT.jsx)(LT, {
+         set: yT,
+         response: oT,
+         inEventPanel: dT
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L142-L421` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L186-L207) · [Before (L142-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L142-L421)

```diff
-       this.array = xx, this.pos = 0
-     }
-     vx.prototype.readUncompressedLength = function() {
-       for (var xx, Ex, Hx = 0, Kx = 0; Kx < 32 && this.pos < this.array.length;) {
-         if (xx = this.array[this.pos], this.pos += 1, (Ex = 127 & xx) << Kx >>> Kx !== Ex) return -1;
-         if (Hx |= Ex << Kx, xx < 128) return Hx;
-         Kx += 7
-       }
-       return -1
-     }, vx.prototype.uncompressToBuffer = function(xx) {
-       for (var Ex, vx, Bx, ox, fx = this.array, cx = fx.length, Tx = this.pos, px = 0; Tx < fx.length;)
-         if (Ex = fx[Tx], Tx += 1, 0 === (3 & Ex)) {
-           if ((vx = 1 + (Ex >>> 2)) > 60) {
-             if (Tx + 3 >= cx) return !1;
-             Bx = vx - 60, vx = 1 + ((vx = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24)) & Hx[Bx]), Tx += Bx
-           }
- ... (264 more removed lines; see GitHub link above)
+       let {
+         set: wT,
+         response: NT,
+         inEventPanel: yT
+       } = TT;
+       const {
+         t: xT,
+         selectedLanguage: YT
+       } = (0, oT.G)(), [RT, ST] = (0, dT.useState)(!1), AT = (0, dT.useMemo)((() => function(TT) {
+         var wT, NT, dT, yT, rT, xT, YT, oT;
+         return (0, VT.c)({
+           hasRecord: null !== TT,
+           releasedScopes: null !== (wT = null === TT || void 0 === TT ? void 0 : TT.achReleasedScopes) && void 0 !== wT ? wT : GT.d.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (NT = null === TT || void 0 === TT || null === (dT = TT.achOwnSet) || void 0 === dT ? void 0 : dT.achUnlocks) && void 0 !== NT ? NT : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L423-L4184` → after: `L209-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L209-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L209-L238) · [Before (L423-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L423-L4184)

```diff
-       },
-       Px = function*(xx, Ex) {
-         let Hx = 0;
-         const Kx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-         for (; Hx + Ex <= xx.length;) {
-           let xx;
-           1 === Ex ? xx = Kx.getUint8(Hx) : 2 === Ex ? xx = Kx.getUint16(Hx, !1) : 3 === Ex ? xx = (0, rx.sb)(Kx, Hx, !1) : ((0, rx.K)(4 === Ex), xx = Kx.getUint32(Hx, !1)), Hx += Ex, yield {
-             offset: Hx,
-             length: xx
-           }, Hx += xx
-         }
-       },
-       Zx = xx => 31 & xx,
-       jx = xx => {
-         const Ex = [],
-           Hx = xx.length;
- ... (3746 more removed lines; see GitHub link above)
+       }(NT)), [NT]), DT = (0, XT.n)(AT, wT), MT = DT.filter((TT => !TT.hidden)), uT = DT.filter((TT => TT.hidden)), kT = (0, XT.v)(AT, wT), bT = {
+         claims: null,
+         saveShowcase: null,
+         rarities: (0, BT.b)(),
+         friends: null
+       }, eT = MT.length > gT || uT.length > 0;
+       return 0 === DT.length ? null : (0, fT.jsx)("section", {
+         className: rT()("GameAchievementsPanel", {
+           InEventPanel: yT
+         }),
+         children: (0, fT.jsxs)(hT.d, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, fT.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4186-L4534` → after: `L240-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L240-L252) · [Before (L4186-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L4186-L4534)

```diff
-             } else Hx.push({
-               key: "trkn",
-               value: lx("data", [Qx(0), Qx(0), tx(0), tx(rx), tx(xx.tracksTotal ?? 0), tx(0)])
-             });
-             break;
-           case "discNumber":
-             Ex || Hx.push({
-               key: "disc",
-               value: lx("data", [Qx(0), Qx(0), tx(0), tx(rx), tx(xx.discsTotal ?? 0), tx(0)])
-             });
-             break;
-           case "tracksTotal":
-           case "discsTotal":
-           case "raw":
-             break;
-           default:
- ... (333 more removed lines; see GitHub link above)
+             })]
+           }), (0, fT.jsxs)("div", {
+             className: "GameAchievementsPanelList",
+             children: [(RT ? MT : MT.slice(0, gT)).map((TT => (0, fT.jsx)(UT, {
+               view: TT,
+               context: bT
+             }, TT.key))), RT && uT.length > 0 && (0, fT.jsx)(lT, {
+               secrets: uT
+             })]
+           }), eT && (0, fT.jsx)(mT.W, {
+             className: "GameAchievementsPanelMore SmallTextLight",
+             onClick: () => {
+               ST(!RT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4536-L5087` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L254-L255) · [Before (L4536-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L4536-L5087)

```diff
-             timescale: fx,
-             samples: [],
-             sampleQueue: [],
-             timestampProcessingQueue: [],
-             timeToSampleTable: [],
-             compositionTimeOffsetTable: [],
-             lastTimescaleUnits: null,
-             lastSample: null,
-             startTimestampOffset: null,
-             finalizedChunks: [],
-             currentChunk: null,
-             compactlyCodedChunkTable: [],
-             closed: !1,
-             avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
-             maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0
-           };
- ... (536 more removed lines; see GitHub link above)
+             children: RT ? xT("achievements:showLess") : xT("achievements:showAll", {
+               count: DT.length.toLocaleString(YT.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L5089-L5769` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L257) · [Before (L5089-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L5089-L5769)

```diff
-           } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Hx);
-           if (this.formatOptions.onMoov) {
-             const {
-               data: xx,
-               start: Ex
-             } = this.writer.stopTrackingWrites();
-             this.formatOptions.onMoov(xx, Ex)
-           }
-         }
-         var Ex;
-         xx()
-       }
-     }
-     class jH {
-       constructor(xx) {
-         this.value = xx
- ... (665 more removed lines; see GitHub link above)
+           })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L5771-L6325` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L259) · [Before (L5771-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L5771-L6325)

```diff
-       }
-       getVideoTrackData(xx, Ex, Hx) {
-         const Kx = this.trackDatas.find((Ex => Ex.track === xx));
-         if (Kx) return Kx;
-         (0, rx.Y)(Hx, xx.source._codec), (0, ox.K)(Hx), (0, ox.K)(Hx.decoderConfig), (0, ox.K)(void 0 !== Hx.decoderConfig.codedWidth), (0, ox.K)(void 0 !== Hx.decoderConfig.codedHeight);
-         const vx = Hx.decoderConfig.displayAspectWidth,
-           Bx = Hx.decoderConfig.displayAspectHeight,
-           fx = void 0 === vx || void 0 === Bx ? null : (0, ox.bd)({
-             num: vx,
-             den: Bx
-           }),
-           cx = {
-             track: xx,
-             type: "video",
-             info: {
-               width: Hx.decoderConfig.codedWidth,
- ... (539 more removed lines; see GitHub link above)
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6328` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L262) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L6328)

```diff
-   41160: (xx, Ex, Hx) => {
+   37467: (TT, wT, NT) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6332-L8304` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/275.js#L266) · [Before (L6332-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/275.js#L6332-L8304)

```diff
-     var Kx = Hx(41168),
-       rx = Hx(41175),
-       vx = Hx(41179),
-       Bx = Hx(41244),
-       ox = Hx(41213),
-       fx = Hx(41209),
-       cx = Hx(41197),
-       Tx = Hx(41229),
-       px = Hx(41187);
-     const hx = ["video", "audio", "subtitle"];
-     class Px {
-       constructor(xx, Ex, Hx, Kx, rx) {
-         this.id = xx, this.output = Ex, this.type = Hx, this.source = Kx, this.metadata = rx
-       }
-       isVideoTrack() {
-         return "video" === this.type
- ... (1957 more removed lines; see GitHub link above)
+     const dT = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L6)

```diff
-   43653: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => vx
+   37487: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => MT,
+       e: () => uT,
+       f: () => DT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L9` → after: `L10-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L10-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L10-L311) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9)

```diff
-     var Kx = Hx(39733),
-       rx = Hx.n(Kx);
+     var dT = NT(1318),
+       yT = NT.n(dT),
+       rT = NT(1947),
+       xT = NT(695),
+       YT = NT(3995),
+       GT = NT(1414),
+       oT = NT(2581),
+       VT = NT(1828),
+       hT = NT(2646),
+       mT = NT(3040),
+       WT = NT(3146),
+       BT = NT(4428),
+       FT = NT(3799),
+       RT = NT(4603),
+       ST = NT(4961),
+       AT = NT(1513);
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L12` → after: `L314-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L314-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L314-L520) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L12)

```diff
-       return rx()('/*! For license information please see replayMoments.worker.7b4f77c1.worker.js.LICENSE.txt */\n(()=>{var xx={11:(xx,Ex,Hx)=>{var Kx=Hx(16),rx=Hx(27);xx.exports={Protocol:Kx.Service,assemble:Kx.assembleProtocol},rx.copyOwnProperties(Kx,xx.exports)},16:(xx,Ex,Hx) … [truncated]
+       var TT;
+       null === (TT = pT) || void 0 === TT || TT.tearDownNotification()
+     }
+     const OT = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function CT(TT) {
+       var wT;
+       let {
+         reward: NT,
+         rewardKey: yT,
+ ... (191 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L15-L24` → after: `L523-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L523-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L523-L552) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L15-L24)

```diff
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
-       try {
-         try {
-           var vx;
-           try {
-             vx = new rx.Blob([xx])
-           } catch (cx) {
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+   37475: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => xT
+     });
+     var dT = NT(2496),
+       yT = NT(1876);
+     const rT = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(TT, wT) {
+         TT !== this.userContext && this.sendHeld(), this.userContext = TT;
+         for (const [dT, yT] of wT) this.pending.set(dT, yT);
+         if (null !== this.timer) return;
+         const NT = this.lastSentAt + 1100 - Date.now();
+         NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L26-L35` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L554-L557) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L26-L35)

```diff
-           var Bx = rx.URL || rx.webkitURL,
-             ox = Bx.createObjectURL(vx),
-             fx = new rx[Ex](ox, Hx);
-           return Bx.revokeObjectURL(ox), fx
-         } catch (cx) {
-           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
-         }
-       } catch (cx) {
-         if (!Kx) throw Error("Inline worker is not supported");
-         return new rx[Ex](Kx, Hx)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
+           console.error("Failed to update cosmetics", TT)
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L38` → after: `L570-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/276.js#L570-L572) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/276.js#L38)

```diff
-   }
+   },
+   37498: () => {},
+   37504: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   64029: (xx, Ex, Hx) => {
+   53312: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L7)

```diff
-       loadGlbAsset: () => QE,
-       loadGlbTree: () => bE
+       CharacterCustomisationUI: () => Aw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L70` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L59) · [Before (L9-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L70)

```diff
-     var Kx = Hx(41574),
-       rx = Hx(799),
-       vx = Hx(1407);
- 
-     function Bx(xx) {
-       return (0, rx.isThroughDiscordProxy)() ? `https://${vx.b.discordDomain}/${xx.href}` : xx.href
-     }
-     const ox = {
-       scriptUrl: Bx(new Hx.U(Hx(64033))),
-       wasmBinaryUrl: Bx(new Hx.U(Hx(64040)))
-     };
-     var fx = Hx(3148),
-       cx = Hx(39733),
-       Tx = Hx.n(cx);
- 
-     function px() {
- ... (46 more removed lines; see GitHub link above)
+     var dT = NT(78),
+       yT = NT(3792),
+       rT = NT(6019),
+       xT = NT(5995),
+       YT = NT(1337),
+       GT = NT(1345),
+       oT = NT(1318),
+       VT = NT.n(oT),
+       hT = NT(757),
+       mT = NT(706),
+       WT = NT(695),
+       BT = NT(425),
+       FT = NT(1414),
+       RT = NT(3126),
+       ST = NT(1944),
+       AT = NT(4334),
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L72-L78` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L61) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L72-L78)

```diff
-       }))
-     }
- 
-     function bx(xx) {
-       const Ex = Gx.indexOf(xx); - 1 !== Ex && Gx.splice(Ex, 1);
-       const Hx = ux.shift();
-       Hx && nx(Hx)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L80-L102` → after: `L63-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L63-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L63-L122) · [Before (L80-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L80-L102)

```diff
- 
-     function Qx(xx, Ex) {
-       xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
-       xx.worker.then((Hx => {
-         const Kx = ax++;
-         Hx.onmessage = rx => {
-           let {
-             data: vx
-           } = rx;
-           if (("decoded" === vx.id || "decodeError" === vx.id) && vx.seq === Kx) {
-             if (Hx.onmessage = null, Hx.onerror = null, "decoded" === vx.id) return Rx.decodes++, Ex.resolve({
-               indices: vx.indices,
-               attributes: vx.attributes,
-               totalVertices: vx.totalVertices
-             }), void(() => {
-               const Ex = ux.shift();
- ... (7 more removed lines; see GitHub link above)
+     class zT extends KT.b {
+       constructor() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qT;
+         super("saved outfits", (async wT => {
+           const NT = TT.isFor(wT.whamm),
+             dT = new Map(TT.slots),
+             yT = await jT.e.getSavedOutfits(wT);
+           return NT ? TT.overlay(yT, dT) : yT
+         })), this.unsaved = TT, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L104-L133` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L124) · [Before (L104-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L104-L133)

```diff
-         }, Hx.onerror = Kx => {
-           Hx.onmessage = null, Hx.onerror = null, Hx.terminate(), Ex.reject(new Error(`Draco: the decode worker failed: ${Kx.message}`)), bx(xx)
-         };
-         const rx = {
-           id: "decode",
-           seq: Kx,
-           data: Ex.data,
-           attributeIds: Ex.attributeIds,
-           expected: Ex.expected
-         };
-         Hx.postMessage(rx, [Ex.data.buffer])
-       }), (Hx => {
-         Ex.reject(Hx instanceof Error ? Hx : new Error(String(Hx))), bx(xx)
-       }))
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+           for (const [TT, wT] of NT) this.unsaved.slots.get(TT) === wT && this.unsaved.slots.delete(TT)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L135` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L126) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L135)

```diff
-         ux.push(xx)
+         this.sending = !1, TT && this.refresh()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L138-L160` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L129-L131) · [Before (L138-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L138-L160)

```diff
- 
-     function wx(xx, Ex, Hx) {
-       return new Promise(((Kx, rx) => {
-         nx({
-           data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
-           attributeIds: Ex,
-           expected: Hx,
-           resolve: Kx,
-           reject: rx
-         })
-       }))
-     }
-     var Dx = Hx(42898),
-       Fx = Hx(42915),
-       Xx = Hx(37712),
-       qx = Hx(37709);
- ... (7 more removed lines; see GitHub link above)
+     const sT = new zT;
+     var aT = NT(1720),
+       pT = NT(1513);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L163-L164` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L134-L137) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L163-L164)

```diff
-       const Ex = (0, qx.h)(xx.byteLength);
-       if (Ex) throw new Xx.m(Ex);
+       let {
+         wornOutfit: wT,
+         onApply: NT
+       } = TT;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L166-L242` → after: `L139-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L139-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L139-L187) · [Before (L166-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L166-L242)

```diff
-         json: Hx,
-         bin: Kx
-       } = (0, Xx.v)(xx), rx = (0, qx.g)(Hx, Kx);
-       if (rx) throw new Xx.m(rx);
-       try {
-         return function(xx, Ex) {
-           var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx;
-           const Sx = new Map,
-             dx = Hx => {
-               let Kx = Sx.get(Hx);
-               if (!Kx) {
-                 var rx;
-                 const vx = xx.bufferViews[Hx],
-                   Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
-                 Kx = {
-                   index: Hx,
- ... (61 more removed lines; see GitHub link above)
+         t: yT
+       } = (0, FT.G)(), {
+         accountId: rT,
+         data: xT
+       } = (0, KT.g)(sT, !1), {
+         userContext: GT
+       } = (0, YT.b)();
+ 
+       function oT(TT) {
+         var NT;
+         (0, DT.b)(null !== (NT = sT.getState().data) && void 0 !== NT ? NT : [], wT, TT) ? PT.f.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): sT.save(TT, wT)
+       }
+       return (0, dT.useEffect)((() => {
+         sT.ensureLoaded()
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L244-L315` → after: `L189-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L189-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L189-L217) · [Before (L244-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L244-L315)

```diff
-                   }
-                 return {
-                   index: Hx,
-                   mode: null !== (rx = Ex.mode) && void 0 !== rx ? rx : 4,
-                   attributes: fx,
-                   indices: Bx || void 0 === Ex.indices ? null : ux(Ex.indices),
-                   position: void 0 === Ex.attributes.POSITION ? null : ux(Ex.attributes.POSITION),
-                   material: null !== (vx = Ex.material) && void 0 !== vx ? vx : null,
-                   draco: ox
-                 }
-               }));
-               return {
-                 index: Hx,
-                 name: Ex.name,
-                 primitives: Kx,
-                 extras: Ex.extras
- ... (56 more removed lines; see GitHub link above)
+                   }), (0, pT.jsx)(fT.W, {
+                     padSecondaryLabelKey: "homePage:saveOutfit",
+                     stopPropagation: !0,
+                     onClick: () => {
+                       (0, DT.e)(wT, TT) || oT(dT)
+                     },
+                     children: yT("general:save")
+                   })]
+                 })]
+               }), !xT && (0, pT.jsx)("button", {
+                 type: "button",
+                 className: "SavedOutfitDeleteButton",
+                 "data-pad-destructive": !0,
+                 "aria-label": yT("general:delete"),
+                 title: yT("general:delete"),
+                 onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L317-L368` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L219-L226) · [Before (L317-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L317-L368)

```diff
-                 image: null !== (rx = Ex.source) && void 0 !== rx ? rx : -1
-               }
-             })),
-             wx = (null !== (hx = xx.images) && void 0 !== hx ? hx : []).map(((xx, Ex) => ({
-               index: Ex,
-               name: xx.name,
-               mimeType: xx.mimeType,
-               bufferView: dx(xx.bufferView)
-             }))),
-             Dx = null !== (Px = (0, Xx.u)(xx)) && void 0 !== Px ? Px : 0;
-           return {
-             json: xx,
-             rootNodes: null !== (Zx = null === (jx = xx.scenes) || void 0 === jx || null === (Yx = jx[Dx]) || void 0 === Yx ? void 0 : Yx.nodes) && void 0 !== Zx ? Zx : [],
-             nodes: tx,
-             meshes: Rx,
-             materials: Qx,
- ... (36 more removed lines; see GitHub link above)
+                 children: (0, pT.jsx)(LT.d, {
+                   name: "trash-can"
+                 })
+               })]
+             }, dT)
+           }))
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L371-L388` → after: `L232-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L232-L237) · [Before (L371-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L371-L388)

```diff
-     function Ux(xx) {
-       const Ex = xx.bufferView,
-         Hx = 5125 === xx.componentType ? Uint32Array : Uint16Array,
-         Kx = Ex.bytes.buffer,
-         rx = Ex.bytes.byteOffset + (xx.byteOffset || 0);
-       return rx % Hx.BYTES_PER_ELEMENT !== 0 ? new Hx(Kx.slice(rx, rx + xx.count * Hx.BYTES_PER_ELEMENT), 0) : new Hx(Kx, rx, xx.count)
-     }
- 
-     function kx(xx, Ex) {
-       if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
-       const Hx = Ex.find((xx => {
-           let {
-             kind: Ex
-           } = xx;
-           return "position" === Ex
-         })),
- ... (2 more removed lines; see GitHub link above)
+     function CT() {
+       (0, OT.j)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L392-L410` → after: `L241-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L241-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L241-L267) · [Before (L392-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L392-L410)

```diff
-       const Ex = xx.attributes.map((xx => {
-           var Ex, Hx;
-           let {
-             kind: Kx,
-             accessor: rx
-           } = xx;
-           const {
-             bufferView: vx,
-             numComponents: Bx
-           } = rx;
-           if (!vx) {
-             return {
-               kind: Kx,
-               data: yx(rx, (() => new Float32Array(Bx * rx.count))),
-               offset: 0,
-               stride: 4 * Bx,
- ... (3 more removed lines; see GitHub link above)
+       let {
+         uN: wT,
+         fN: NT,
+         missingRanks: dT,
+         playerRanks: yT,
+         canBuy: rT,
+         closePopup: xT
+       } = TT;
+       const {
+         t: YT
+       } = (0, FT.G)(), GT = (0, kT.w)(Date.now()), oT = WT.n.find((TT => yT.includes(TT.rank))), VT = YT((void 0 === oT ? GT : (0, kT.r)(oT.id)).nameKey), {
+         title: hT,
+         subtitle: BT,
+         textOpts: RT,
+         soldRankUnlocks: ST
+       } = function(TT, wT, NT, dT) {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L412-L440` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L269-L274) · [Before (L412-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L412-L440)

```diff
-           }
-           const ox = null !== (Ex = vx.byteStride) && void 0 !== Ex ? Ex : Bx * Xx.b[rx.componentType];
-           return {
-             kind: Kx,
-             data: vx.bytes,
-             offset: null !== (Hx = rx.byteOffset) && void 0 !== Hx ? Hx : 0,
-             stride: ox,
-             components: Bx,
-             glType: rx.componentType,
-             isNormalized: rx.normalized
-           }
-         })),
-         Hx = xx.indices,
-         Kx = Hx && yx(Hx, Ux),
-         rx = xx.position;
-       return new Fx.e(Ex, Kx, rx.count, ...kx(rx, Ex))
- ... (13 more removed lines; see GitHub link above)
+           },
+           soldRankUnlocks: !1
+         };
+         const rT = {
+           rank: mT.n[yT].chatTag[0].str
+         };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L442-L448` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L276-L285) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L442-L448)

```diff
-           kind: Ex,
-           data: Hx,
-           offset: rx,
-           stride: vx,
-           components: Kx,
-           glType: 5120 + Jx.indexOf(Hx.constructor),
-           isNormalized: Bx
+           title: "homePage:creatorCape",
+           subtitle: wT.some(mT.u) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: rT,
+             subtitle: {
+               ...rT,
+               tierRank: dT
+             }
+           },
+           soldRankUnlocks: !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L450-L451` → after: `L287-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L287-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L287-L313) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L450-L451)

```diff
-       }));
-       return new Fx.e(Hx, Ex.indices, Ex.totalVertices, ...kx(xx.position, Hx))
+       }(dT, yT, GT, VT), AT = rT && ST;
+       return (0, pT.jsx)(JT.g, {
+         className: "RankLockedCosmeticPopup",
+         title: hT,
+         subtitle: BT,
+         textOpts: RT,
+         confirm: AT ? {
+           text: "general:getItNow",
+           onClick: () => {
+             xT(), CT()
+           }
+         } : {
+           text: "general:ok",
+           onClick: xT
+         },
+         cancel: AT ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L454-L456` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L318-L320) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L454-L456)

```diff
-     function mx(xx) {
-       const Ex = xx.lastIndexOf("/");
-       return Ex < 0 ? xx : xx.substring(Ex + 1)
+     function QT(TT, wT) {
+       const NT = (0, RT.h)(TT, wT);
+       return void 0 === (null === NT || void 0 === NT ? void 0 : NT.colourGroup) ? null : `${NT.cosmeticPack}_${TT}_${NT.colourGroup}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L459-L461` → after: `L323-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L323-L330) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L459-L461)

```diff
-     function Lx(xx) {
-       const Ex = xx.lastIndexOf("/");
-       return Ex < 0 ? "" : xx.substring(0, Ex + 1)
+     function HT(TT, wT) {
+       const NT = new Set,
+         dT = new Set;
+       for (const yT of Object.keys(RT.e[TT])) {
+         const rT = QT(TT, yT);
+         null !== rT && ((0, tT.t)(TT, yT, wT) ? dT : NT).add(rT)
+       }
+       return new Set([...NT].filter((TT => dT.has(TT))))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L464-L465` → after: `L333-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L333-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L333-L338) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L464-L465)

```diff
-     function Ox(xx) {
-       return xx.name || `node${xx.index}`
+     function Tw(TT, wT, NT) {
+       var dT;
+       const yT = (0, RT.h)(TT, wT);
+       if (void 0 === (null === yT || void 0 === yT ? void 0 : yT.colourGroup)) return null;
+       const rT = null === (dT = lT.b[yT.cosmeticPack].colourGroups) || void 0 === dT ? void 0 : dT[yT.colourGroup];
+       return !0 !== (null === rT || void 0 === rT ? void 0 : rT.showSwatchSelector) || NT.has(QT(TT, wT)) ? null : rT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L487-L490` → after: `L341-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L341-L344) · [Before (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L487-L490)

```diff
-     function Nx(xx) {
-       var Ex, Hx, Kx, rx;
-       const vx = null !== (Ex = xx.minFilter) && void 0 !== Ex ? Ex : 9987;
-       return 9729 === (null !== (Hx = xx.magFilter) && void 0 !== Hx ? Hx : 9729) ? null !== (Kx = ix[vx]) && void 0 !== Kx ? Kx : 3 : null !== (rx = zx[vx]) && void 0 !== rx ? rx : 4
+     function ww(TT, wT, NT, dT) {
+       const yT = (0, RT.l)(TT, wT),
+         rT = (0, bT.H)(TT, wT, NT);
+       return !(yT.purchasable && !rT && !dT) && (yT.clientSelectable || rT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L497-L499` → after: `L347-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L347-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L347-L373) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L497-L499)

```diff
-     function sx(xx) {
-       var Ex;
-       return null !== (Ex = Cx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== Ex ? Ex : 1
+     function Nw(TT, wT, NT, dT) {
+       const yT = HT(TT, wT),
+         rT = [],
+         xT = Object.keys(RT.e[TT]).sort(((wT, NT) => {
+           var dT, yT, rT, xT;
+           return (null !== (dT = null === (yT = (0, RT.h)(TT, wT)) || void 0 === yT ? void 0 : yT.clientIdx) && void 0 !== dT ? dT : 0) - (null !== (rT = null === (xT = (0, RT.h)(TT, NT)) || void 0 === xT ? void 0 : xT.clientIdx) && void 0 !== rT ? rT : 0)
+         }));
+       for (const GT of xT) {
+         var YT;
+         if (!ww(TT, GT, wT, NT)) continue;
+         const xT = Tw(TT, GT, yT),
+           oT = (0, RT.f)(GT);
+         if (null === xT || !oT) {
+           rT.push({
+             fN: GT,
+             hasColours: !1
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L502-L504` → after: `L377-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L377-L382) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L502-L504)

```diff
-     function xE(xx) {
-       return 9728 === xx.minFilter || 9729 === xx.minFilter
-     }
+     function yw(TT, wT, NT) {
+       const yT = (0, dT.useRef)(null),
+         rT = (0, dT.useRef)(new Map),
+         xT = (0, dT.useRef)(null),
+         YT = (0, dT.useRef)(null),
+         [GT, oT] = (0, dT.useState)(new Set);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L506-L512` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L384-L385) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L506-L512)

```diff
-     function EE(xx) {
-       var Ex, Hx, Kx;
-       const rx = Float64Array.from(null !== (Ex = xx.scale) && void 0 !== Ex ? Ex : [1, 1, 1]);
-       return xx.hasCamera && (rx[0] = -1), {
-         translation: Float64Array.from(null !== (Hx = xx.translation) && void 0 !== Hx ? Hx : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (Kx = xx.rotation) && void 0 !== Kx ? Kx : [0, 0, 0, 1]),
-         scale: rx
+       function VT() {
+         null !== YT.current && (cancelAnimationFrame(YT.current), YT.current = null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L516-L552` → after: `L388-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L388-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L388-L395) · [Before (L516-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L516-L552)

```diff
-     function HE(xx, Ex) {
-       let {
-         translation: Hx,
-         rotation: Kx,
-         scale: rx
-       } = xx;
-       const vx = new Float32Array(16);
-       return (0, Dx.d)(rx, 0, Kx, 0, Hx, 0, vx), Ex && (0, Dx.j)(vx, Ex, 0, vx), vx
-     }
-     class KE {
-       constructor(xx, Ex, Hx, Kx) {
-         this.model = xx, this.decode = Ex, this.fileInfo = Hx, this.uniqueRootUrl = Kx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const rx = new Set,
-           vx = (Ex, Hx) => {
-             const Kx = xx.nodes[Ex];
-             if (this.parents.has(Kx)) throw new Xx.j(`/nodes/${Ex}: Invalid recursive node hierarchy`);
- ... (21 more removed lines; see GitHub link above)
+       function hT(TT, wT, NT) {
+         if (0 === NT) return void(YT.current = null);
+         const dT = yT.current,
+           rT = dT.scrollTop;
+         dT.scrollTop += TT.getBoundingClientRect().top - dT.getBoundingClientRect().top;
+         const xT = dT.scrollTop === rT ? wT + 1 : 0;
+         YT.current = xT > 2 ? null : requestAnimationFrame((() => {
+           hT(TT, xT, NT - 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L555` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L398-L399) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L555)

```diff
-       decodeGeometries() {
+       return (0, dT.useEffect)((() => {
+         if (dw) return;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L557-L574` → after: `L401-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L401-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L401-L415) · [Before (L557-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L557-L574)

```diff
-         return Promise.all(this.primitives.map((async Ex => {
-           const {
-             primitive: Hx
-           } = Ex, Kx = Hx.draco;
-           let rx = Kx ? xx.get(Kx.bufferView.index) : Promise.resolve(Mx(Hx));
-           rx || (rx = Ix(Hx, this.decode).then((xx => ex(Hx, xx))), xx.set(Kx.bufferView.index, rx)), Ex.geometry = await rx
-         })))
-       }
-       parentOf(xx) {
-         var Ex;
-         return null !== (Ex = this.parents.get(xx)) && void 0 !== Ex ? Ex : null
-       }
-       meshesUnder(xx) {
-         const Ex = this.model.nodes.filter((xx => this.uses.has(xx)));
-         for (const Kx of Ex) {
-           const Ex = this.uses.get(Kx),
- ... (2 more removed lines; see GitHub link above)
+         for (const [NT, dT] of rT.current) TT.set(dT, NT);
+         const wT = new IntersectionObserver((wT => {
+           const NT = wT.filter((TT => TT.isIntersecting));
+           NT.length > 0 && oT((wT => {
+             const dT = new Set(wT);
+             for (const yT of NT) dT.add(TT.get(yT.target));
+             return dT
+           }))
+         }), {
+           root: yT.current,
+           rootMargin: "100% 0px"
+         });
+         for (const NT of TT.keys()) wT.observe(NT);
+         return () => {
+           wT.disconnect()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L576-L605` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L417) · [Before (L576-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L576-L605)

```diff
-         const Hx = Ex.find((Ex => 1 !== this.uses.get(Ex).length && Ox(Ex) === xx));
-         return Hx ? this.subtree(Hx) : null
-       }
-       subtree(xx) {
-         return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
-       }
-       worldMatrix(xx, Ex, Hx) {
-         let Kx = HE(EE(Ex ? Wx : {}), null);
-         const rx = [];
-         for (let Bx = xx.part ? xx.node : this.parentOf(xx.node); Bx; Bx = this.parentOf(Bx)) rx.unshift(Bx);
-         for (const Bx of rx) Kx = HE(EE(Bx), Kx);
-         const vx = EE(xx.part ? {} : xx.node);
-         return void 0 !== Hx && vx.scale.fill(Hx), HE(vx, Kx)
-       }
-       floats(xx) {
-         const {
- ... (14 more removed lines; see GitHub link above)
+       }), [TT]), (0, dT.useLayoutEffect)((() => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L607-L642` → after: `L419-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L419-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L419-L436) · [Before (L607-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L607-L642)

```diff
-         let {
-           texture: Kx,
-           transform: rx
-         } = xx;
-         const {
-           sampler: vx,
-           image: Bx
-         } = this.model.textures[Kx], {
-           bufferView: ox,
-           mimeType: fx,
-           name: cx
-         } = this.model.images[Bx], Tx = rx && {
-           ...rx.offset ? {
-             uOffset: rx.offset[0],
-             vOffset: rx.offset[1]
-           } : {},
- ... (20 more removed lines; see GitHub link above)
+         const yT = 0 === wT.seq ? TT[0] : TT.includes(wT.tab) ? wT.tab : null !== (dT = xT.current) && void 0 !== dT ? dT : TT[0];
+         xT.current = yT, NT(yT);
+         const YT = rT.current.get(wT.tab);
+         return 0 !== wT.seq && YT && hT(YT, 0, 30), VT
+       }), [wT]), {
+         listRef: yT,
+         listProps: {
+           onScroll: function() {
+             if (null !== YT.current) return;
+             const wT = yT.current,
+               dT = wT.getBoundingClientRect().top,
+               GT = wT.scrollTop + wT.clientHeight >= wT.scrollHeight - 2;
+             let oT = TT[0];
+             for (const NT of TT) {
+               const TT = rT.current.get(NT);
+               TT && (GT || TT.getBoundingClientRect().top <= dT + 48) && (oT = NT)
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L644-L650` → after: `L438-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L438-L445) · [Before (L644-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L644-L650)

```diff
-           sets: {
-             wrapU: sx(vx.wrapS),
-             wrapV: sx(vx.wrapT),
-             ...Tx,
-             coordinatesIndex: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.texCoord) && void 0 !== Hx ? Hx : 0,
-             hasAlpha: Ex
-           }
+           onWheel: VT,
+           onTouchStart: VT,
+           onPointerDown: VT,
+           onKeyDown: VT
+         },
+         isSectionDrawn: TT => dw || GT.has(TT),
+         sectionRef: TT => wT => {
+           wT ? rT.current.set(TT, wT) : rT.current.delete(TT)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L654-L685` → after: `L449-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L449-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L449-L481) · [Before (L654-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L654-L685)

```diff
-     async function rE(xx, Ex, Hx, Kx, rx, vx) {
-       let Bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const ox = function(xx, Ex, Hx) {
-           return "string" !== typeof Ex ? {
-             url: "",
-             rootUrl: xx,
-             name: Hx()
-           } : Ex ? Ex.startsWith("data:") ? {
-             url: Ex,
-             rootUrl: xx,
-             name: ""
-           } : xx ? {
-             url: xx + Ex,
-             rootUrl: xx,
-             name: Ex
-           } : {
- ... (16 more removed lines; see GitHub link above)
+     var rw = NT(3131),
+       xw = NT(4709),
+       Yw = NT(1734);
+ 
+     function Gw(TT) {
+       let {
+         emotes: wT,
+         equippedEmoteIds: NT,
+         ownedPacks: dT,
+         onUpdateLoadout: yT,
+         onEmoteSelected: rT,
+         onEquipPreviewSkin: xT
+       } = TT;
+       const {
+         t: YT
+       } = (0, FT.G)(), GT = new Set(NT), oT = NT.length >= hT.n;
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L687-L688` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L483) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L687-L688)

```diff
-               rootUrl: Hx,
-               name: Kx
+               fN: hT
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L690-L695` → after: `L485-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L485-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L485-L543) · [Before (L690-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L690-L695)

```diff
-             return !Hx.startsWith("file:") && Kx ? Hx : `${Hx}${Ex()}/`
-           }(ox, rx));
-         return await vx(fx), Ex.importedMeshesFiles && (Ex.loadingPluginName = "pU", Bx && Ex.importedMeshesFiles.push(ox.url)), fx
-       } finally {
-         Ex.removePendingData(fx)
-       }
+             const mT = hT,
+               WT = NT.indexOf(mT),
+               BT = -1 !== WT,
+               FT = (0, tT.t)("emote", mT, dT),
+               RT = FT || !BT && oT;
+             return (0, pT.jsxs)("div", {
+               className: VT()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
+                 SelectedCharCustomPartWrapper: BT
+               }),
+               onClick: () => {
+                 rT(mT)
+               },
+               children: [(0, pT.jsxs)("div", {
+                 className: "CharCustomPart EmoteCustomPart",
+                 children: [(0, pT.jsx)("div", {
+                   className: "EmoteCustomPartIcon",
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L697-L699` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L545) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L697-L699)

```diff
-     var vE = Hx(42952),
-       BE = Hx(42866),
-       oE = Hx(43208);
+     var ow = NT(1501);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L702-L707` → after: `L548-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L548-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L548-L591) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L702-L707)

```diff
-       if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
-       const [Ex, Hx, Kx] = xx.min, [rx, vx, Bx] = xx.max, {
-         BoundingInfo: ox,
-         bD: fx
-       } = (0, vE.c)();
-       return new ox(new fx(Ex, Hx, Kx), new fx(rx, vx, Bx))
+       var wT;
+       let {
+         uN: NT,
+         fN: dT,
+         colourGroup: yT,
+         onPickColour: rT
+       } = TT;
+       const xT = null === (wT = (0, RT.f)(dT)) || void 0 === wT ? void 0 : wT[1].toString(),
+         YT = yT.colours.map(((TT, wT) => ({
+           colour: TT,
+           index: wT
+         }))).sort(((TT, wT) => TT.colour.order - wT.colour.order));
+       return (0, pT.jsxs)(ow.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L711-L738` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L616-L617) · [Before (L711-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L711-L738)

```diff
-       (0, BE.e)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
-     }
-     class TE {
-       constructor(xx, Ex) {
-         this.xx = xx, this.decode = Ex, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(xx) {
-         let Ex = this.viewData.get(xx.index);
-         return Ex || (Ex = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Ex)), Ex
-       }
-       viewBuffer(xx) {
-         let Ex = this.viewBuffers.get(xx.index);
-         return Ex || (Ex = this.viewBytes(xx).then((xx => new((0, vE.c)().Rp)(this.xx.bS(), xx, !1))), this.viewBuffers.set(xx.index, Ex)), Ex
-       }
-       vertexBuffer(xx, Ex) {
-         const {
- ... (12 more removed lines; see GitHub link above)
+       let {
+         get: {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L740-L772` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L619) · [Before (L740-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L740-L772)

```diff
-           offset: Kx,
-           stride: rx,
-           components: vx,
-           glType: Bx,
-           isNormalized: ox
-         } = Ex;
-         const fx = this.xx.bS();
-         return new((0, vE.c)().VertexBuffer)(fx, xx, Hx, !1, void 0, rx, void 0, Kx, vx, Bx, ox, !0, void 0, !0)
-       }
-       load(xx, Ex, Hx) {
-         const Kx = (0, BE.e)(Hx),
-           rx = xx => {
-             Kx || (Hx._delayInfo = Hx._delayInfo || [], -1 === Hx._delayInfo.indexOf(xx) && Hx._delayInfo.push(xx))
-           },
-           vx = Ex.draco;
-         if (vx) {
- ... (17 more removed lines; see GitHub link above)
+           pack: NT
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L774-L795` → after: `L621-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L621-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L621-L635) · [Before (L774-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L774-L795)

```diff
-         const Bx = [],
-           ox = Mx(Ex);
-         if (Kx) return Hx.isUnIndexed = !ox.indexData, Hx.hasVertexAlpha = (0, oE.g)(Ex), Promise.resolve(ox);
-         const fx = new((0, vE.c)().MirroredGeometry)(Hx.name, this.xx),
-           {
-             indexData: cx
-           } = ox;
-         cx ? Bx.push(this.viewBytes(Ex.indices.bufferView).then((() => {
-           fx.setIndices(cx)
-         }))) : Hx.isUnIndexed = !0;
-         for (const [Tx, {
-             kind: px,
-             accessor: hx
-           }] of Ex.attributes.entries()) rx(px), Bx.push(this.vertexBuffer(hx, ox.vertexAttributes[Tx]).then((xx => {
-           if ("position" === xx.getKind()) {
-             const xx = fE(hx);
- ... (6 more removed lines; see GitHub link above)
+       } = TT;
+       const {
+         t: dT
+       } = (0, FT.G)();
+       return (0, pT.jsxs)(fT.O, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, hw.g)(NT, "triedOnGet")
+         },
+         children: [(0, pT.jsx)(LT.d, {
+           name: "store"
+         }), "characters" === wT ? dT("homePage:getPack", {
+           name: (0, mw.e)(NT)
+         }) : dT(Ww[wT])]
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L797-L803` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L637) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L797-L803)

```diff
-     var pE, hE = Hx(42805),
-       PE = Hx(41945),
-       ZE = Hx(43127),
-       jE = Hx(42729),
-       YE = Hx(42790),
-       SE = Hx(3130),
-       dE = Hx(42756);
+     var Fw = NT(4318);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L805-L809` → after: `L639-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L639-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L639-L646) · [Before (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L805-L809)

```diff
-     function GE(xx, Ex) {
-       xx.metadata = xx.metadata || {};
-       const Hx = xx._internalMetadata = xx._internalMetadata || {},
-         Kx = Hx.pU = Hx.pU || {};
-       (Kx.pointers = Kx.pointers || []).push(Ex)
+     function Rw(TT) {
+       let {
+         locked: wT,
+         children: NT
+       } = TT;
+       return wT ? (0, pT.jsx)(Sw, {
+         children: NT
+       }) : NT
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L812-L816` → after: `L649-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L649-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L649-L664) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L812-L816)

```diff
-     function uE(xx, Ex) {
-       if (Ex && Object.keys(Ex).length > 0) {
-         const Hx = xx.metadata = xx.metadata || {};
-         (Hx.pU = Hx.pU || {}).extras = Ex
-       }
+     function Sw(TT) {
+       var wT;
+       let {
+         children: NT
+       } = TT;
+       const {
+         t: dT
+       } = (0, FT.G)(), {
+         userContext: yT
+       } = (0, YT.b)(), rT = null !== (wT = yT.dailyDrop) && void 0 !== wT && wT.hidden ? dT("dailyDrop:lockedFromHidden") : dT("dailyDrop:lockedFrom");
+       return (0, pT.jsx)(Yw.e, {
+         tooltipInner: (0, pT.jsx)(pT.Fragment, {
+           children: rT
+         }),
+         children: NT
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L819-L838` → after: `L695-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L695-L700) · [Before (L819-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L819-L838)

```diff
-     function aE(xx, Ex) {
-       Ex.position = xx.translation ? PE.l.FromArray(xx.translation) : PE.l.Zero(), Ex.rotationQuaternion = xx.rotation ? PE.e.FromArray(xx.rotation) : PE.e.Identity(), Ex.mp = xx.scale ? PE.l.FromArray(xx.scale) : PE.l.One()
-     }
-     class RE {
-       constructor(xx, Ex) {
-         if (this.xx = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ex) {
-           const Ex = xx.bS(),
-             Hx = xx.h_.add((() => {
-               this.dispose()
-             })),
-             Kx = Ex.uHx.add((() => {
-               for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
-             }));
-           this.release = () => {
-             xx.h_.remove(Hx), Ex.uHx.remove(Kx)
-           }
- ... (4 more removed lines; see GitHub link above)
+       function gw() {
+         null !== lw.current && (clearTimeout(lw.current), lw.current = null);
+         const TT = bw.current;
+         null !== TT && (bw.current = null, (0, IT.b)(qT, [
+           ["emote", TT]
+         ]))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L840-L877` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L702-L703) · [Before (L840-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L840-L877)

```diff
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const xx of this.meshes) this.xx.tHx(xx);
-           for (const xx of this.materials) this.xx.addMaterial(xx);
-           for (const xx of this.geometries) this.xx.addGeometry(xx);
-           for (const xx of this.transformNodes) this.xx.addTransformNode(xx);
-           for (const xx of this.textures) this.xx.addTexture(xx)
-         }
-       }
-       dispose() {
-         var xx;
-         for (const Ex of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const xx of Ex.slice()) xx.dispose();
-           Ex.length = 0
-         }
- ... (22 more removed lines; see GitHub link above)
+ 
+       function ew(TT, wT, NT) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L879-L915` → after: `L705-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L705-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L705-L716) · [Before (L879-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L879-L915)

```diff
-         this.asset.model.json.nodes && this.createRoot();
-         const Ex = this.lite ? null : this.xx,
-           Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.blockMaterialDirtyMechanism) && void 0 !== xx && xx;
-         let Kx;
-         Ex && (Ex.blockMaterialDirtyMechanism = !0);
-         try {
-           Kx = this.loadScene()
-         } finally {
-           null === Ex || void 0 === Ex || Ex._forceBlockMaterialDirtyMechanism(Hx)
-         }
-         await Kx;
-         const {
-           root: rx,
-           tree: vx
-         } = this;
-         rx && (rx.JQ(!0), vx.meshes.push(rx), vx.rootNodes.push(rx));
- ... (21 more removed lines; see GitHub link above)
+         Ww.current = {
+           ...Ww.current,
+           [TT]: wT
+         }, sT(), NT && (0, IT.b)(qT, [
+           [TT, wT]
+         ]);
+         const yT = (0, RT.f)(wT),
+           rT = QT(TT, wT);
+         yT && null !== rT && xw((TT => ({
+           ...TT,
+           [rT]: parseInt(yT[1])
+         }))), null !== (dT = Aw.current) && void 0 !== dT && dT.isReady() && Aw.current.updateCosmetic(TT, wT)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L917-L932` → after: `L718-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L718-L722) · [Before (L917-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L917-L932)

```diff
-       loadNode(xx, Ex) {
-         const Hx = `/nodes/${xx.index}`,
-           Kx = [],
-           rx = rx => {
-             if (GE(rx, Hx), aE(xx, rx), xx.hasCamera && !this.xx.useRightHandedSystem) {
-               const {
-                 mp: xx
-               } = rx;
-               xx.set(-1, xx.y, xx.z)
-             }
-             for (const Ex of xx.children) Kx.push(this.loadNode(this.asset.model.nodes[Ex], (xx => {
-               xx.parent = rx
-             })));
-             (Hx => {
-               uE(Hx, xx.extras), Ex(Hx)
-             })(rx)
+ 
+       function Lw(TT) {
+         ww((wT => {
+           const NT = {
+             ...wT
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L934-L946` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L724) · [Before (L934-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L934-L946)

```diff
-         if (null === xx.mesh) {
-           const Ex = this.node(Ox(xx), !1);
-           this.nodeObjects.set(xx.index, Ex), rx(Ex)
-         } else {
-           const Ex = this.asset.model.meshes[xx.mesh];
-           Kx.push(this.loadMesh(`/meshes/${Ex.index}`, xx, Ex, rx))
-         }
-         return Promise.all(Kx).then((() => {
-           for (const Hx of null !== (Ex = this.nodePrimitives.get(xx.index)) && void 0 !== Ex ? Ex : []) {
-             var Ex;
-             cE(Hx)
-           }
-           return this.nodeObjects.get(xx.index)
+           return delete NT[TT], NT
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L949-L964` → after: `L727-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L727-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L727-L742) · [Before (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L949-L964)

```diff
-       loadMesh(xx, Ex, Hx, Kx) {
-         const rx = [],
-           vx = Ox(Ex);
-         if (1 === Hx.primitives.length) {
-           const Kx = Hx.primitives[0];
-           rx.push(this.loadPrimitive(`${xx}/primitives/${Kx.index}`, vx, Kx, (xx => {
-             this.nodeObjects.set(Ex.index, xx), this.nodePrimitives.set(Ex.index, [xx])
-           })))
-         } else {
-           const Kx = this.node(vx, !1);
-           this.nodeObjects.set(Ex.index, Kx);
-           const Bx = [];
-           this.nodePrimitives.set(Ex.index, Bx);
-           for (const Ex of Hx.primitives) rx.push(this.loadPrimitive(`${xx}/primitives/${Ex.index}`, `${vx}_primitive${Ex.index}`, Ex, (xx => {
-             xx.parent = Kx, Bx.push(xx)
-           })))
+ 
+       function Ew(TT) {
+         Object.keys(OT).length > 0 && ww({});
+         const wT = (0, tT.q)(TT, Ww.current, iw, jw);
+         for (const [NT, dT] of wT) ew(NT, dT, !1);
+         wT.length > 0 && (0, IT.b)(qT, wT)
+       }(0, uT.e)("cosmeticsUpdated", (TT => {
+         let wT = !1;
+         for (const {
+             local: NT,
+             uN: dT,
+             fN: yT
+           }
+           of TT) {
+           if (!NT) return;
+           wT = !0, Sw.current || ew(dT, yT, !1), sT()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L966-L983` → after: `L744-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L744-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L744-L748) · [Before (L966-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L966-L983)

```diff
-         const Bx = this.nodeObjects.get(Ex.index);
-         return Kx(Bx), Promise.all(rx).then((() => Bx))
-       }
-       loadPrimitive(xx, Ex, Hx, Kx) {
-         const rx = [],
-           vx = this.node(Ex, !0);
-         if (vx.sideOrientation = this.xx.useRightHandedSystem ? jE.b.CounterClockWiseSideOrientation : jE.b.ClockWiseSideOrientation, rx.push(this.geometryData.load(xx, Hx, vx).then((xx => {
-             if ((0, BE.e)(vx)) {
-               var Ex, Hx;
-               const Kx = xx;
-               vx.replaceModel(Kx, Int32Array.of(0, null !== (Ex = null === (Hx = Kx.indexData) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : Kx.vertexCount, 0, Kx.vertexCount))
-             } else this.create((() => (xx.applyToMesh(vx), xx)))
-           }))), this.materials) {
-           const xx = 0 === Hx.mode ? jE.b.PointListDrawMode : jE.b.TriangleFillMode,
-             Ex = null === Hx.material ? null : this.asset.model.materials[Hx.material];
-           rx.push(this.loadMaterial(Ex, xx, (xx => {
- ... (2 more removed lines; see GitHub link above)
+         wT && (Sw.current = !0)
+       })), (0, dT.useEffect)((() => {
+         if (!zT) {
+           for (const [TT, wT] of Object.entries(qT.getPlayerCosmetics())) ew(TT, wT, !1);
+           sT()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L985-L991` → after: `L750-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L750-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L750-L802) · [Before (L985-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L985-L991)

```diff
-         return GE(vx, xx), Kx(vx), Promise.all(rx).then((() => vx))
-       }
-       loadMaterial(xx, Ex, Hx) {
-         var Kx;
-         const rx = `${null!==(Kx=null===xx||void 0===xx?void 0:xx.index)&&void 0!==Kx?Kx:"default"}:${Ex}`;
-         let vx = this.materialData.get(rx);
-         return vx || (vx = this.createMaterial(xx, Ex), this.materialData.set(rx, vx)), Hx(vx.material), vx.promise
+       }), [zT]), (0, dT.useEffect)((() => () => {
+         gw()
+       }), []);
+       const iw = qT.getOwnedCosmeticPacks(),
+         Kw = (0, Fw.c)(qT.dailyDrop, iw),
+         jw = (TT, wT) => (0, Fw.g)(Kw, TT, wT),
+         Pw = (0, ET.usePurchasesAllowed)(),
+         qw = (0, dT.useMemo)((() => {
+           const TT = new Map;
+           for (const wT of oT) "characters" !== wT && TT.set(wT, Nw(wT, iw, Pw, rw));
+           return TT
+         }), [oT, iw, Pw, rw]),
+         zw = qT.getPlayerRanks(),
+         sw = qT === GT.NULL_USER_CONTEXT ? "" : qT.getPlayerName(),
+         aw = null !== (wT = null !== (NT = OT.nameColour) && void 0 !== NT ? NT : qT.getPlayerCosmetics().nameColour) && void 0 !== wT ? wT : mT.c,
+         pw = (0, dT.useMemo)((() => ({
+ ... (37 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L993-L1006` → after: `L804-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L804-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L804-L868) · [Before (L993-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L993-L1006)

```diff
-       createMaterial(xx, Ex) {
-         const Hx = xx ? xx.name || `material${xx.index}` : "__GLTFLoader._default",
-           {
-             style: Kx,
-             unlit: rx
-           } = this.materials;
-         let vx;
-         const Bx = this.create((() => {
-           const Bx = (0, dE.d)({
-             name: Hx,
-             xx: this.xx,
-             sets: {
-               ...(0, oE.c)(this.asset, xx, Kx, rx),
-               fillMode: Ex
+ 
+       function Qw(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const dT = wT === Ww.current[TT],
+           yT = OT[TT] === wT,
+           rT = (0, tT.t)(TT, wT, iw),
+           xT = !rT && (0, Fw.g)(Kw, TT, wT),
+           YT = rT || xT,
+           GT = YT || dT ? [] : function(TT, wT, NT) {
+             if ("cape" === TT) {
+               const {
+                 needsSuperRankPerks: TT,
+                 rank: dT
+               } = mT.j[wT];
+               return [...TT && !(0, WT.b)(NT) ? [WT.r.rank] : [], ...void 0 === dT || NT.includes(dT) ? [] : [dT]]
+             }
+ ... (49 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1008-L1026` → after: `L870-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L870-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L870-L885) · [Before (L1008-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1008-L1026)

```diff
-             unrendered: !0
-           });
-           return vx = Bx.model, Bx.mirror
-         }));
-         let ox = Promise.resolve();
-         if (xx) {
-           const Ex = `/materials/${xx.index}`,
-             Kx = vx.diffuseTexture;
-           if (Kx && !Kx.mirror) ox = new Promise((xx => setTimeout(xx)));
-           else if (Kx) {
-             const rx = Kx.mirror;
-             rx._parentContainer = this.container, rx.name = `${Hx} (Base Color)`, GE(rx, `${Ex}${xx.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(rx), ox = (0, YE.n)(Kx)
-           }
-           uE(Bx, xx.extras), GE(Bx, Ex)
-         }
-         return this.tree.materials.push(Bx), {
- ... (3 more removed lines; see GitHub link above)
+             children: ["profileEffect" === TT && (0, pT.jsx)(gT.d, {
+               profileEffect: wT,
+               name: qT.getPlayerName(),
+               cosmetics: qT.getPlayerCosmetics()
+             }), "profileEffect" !== TT && (0, pT.jsx)(iT.e, {
+               uN: TT,
+               fN: wT
+             }), YT && (0, pT.jsx)(LT.d, {
+               name: "lock",
+               className: "LockedCosmeticIcon"
+             }), NT && (0, pT.jsx)(LT.d, {
+               name: "palette",
+               className: "CharCustomPartColoursIcon"
+             })]
+           })
+         }, wT)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1030-L1044` → after: `L888-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L888-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L888-L949) · [Before (L1030-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1030-L1044)

```diff
-     function AE() {
-       hE.h.dracoDecodes = Rx.decodes, hE.h.dracoWorkersStarted = Rx.workersStarted, hE.h.dracoMostWorkers = Rx.mostWorkers
-     }
-     async function bE(xx, Ex, Hx, rx, vx) {
-       try {
-         return await async function(xx, Ex, Hx, rx, vx, Bx) {
-           var ox;
-           let fx;
-           const cx = null === (ox = (0, SE.e)()) || void 0 === ox ? void 0 : ox.Op,
-             Tx = null !== cx && void 0 !== cx && cx.oq && Ex === cx.r_() ? cx : null,
-             px = vx && !Tx;
-           return await rE(xx, Ex, Hx, rx, Kx.c, (xx => (fx = new RE(Ex, px), new tE(xx, Ex, fx, px, new TE(Ex, rx), Bx, Tx).load())), !vx), fx
-         }(xx, Ex, Hx, wx, rx, vx)
-       } finally {
-         AE()
+       function Hw() {
+         return (0, pT.jsxs)(pT.Fragment, {
+           children: [!1, (0, pT.jsx)(nT, {
+             wornOutfit: (0, DT.h)(Ww.current),
+             onApply: TT => {
+               Ew(TT)
+             }
+           }), (0, pT.jsx)("div", {
+             className: "CharacterPresetsGrid",
+             children: nw.map((TT => {
+               let [wT, NT] = TT;
+               const {
+                 cosmetics: dT
+               } = NT, yT = (0, ST.e)(NT), rT = (0, tT.u)(dT, iw), xT = !rT && function(TT, wT) {
+                 return Object.entries(wT).some((wT => {
+                   let [NT, dT] = wT;
+ ... (46 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1046-L1051` → after: `L951-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L951-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L951-L1002) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1046-L1051)

```diff
-     }
-     async function QE(xx, Ex, Hx, rx) {
-       try {
-         return await rE(xx, Ex, Hx, wx, Kx.c, (xx => rx(xx, new TE(Ex, wx))))
-       } finally {
-         AE()
+ 
+       function TN(TT) {
+         return (0, pT.jsxs)(pT.Fragment, {
+           children: [("cape" === TT || "nameColour" === TT) && !(0, WT.b)(zw) && (0, pT.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, pT.jsx)(kT.m, {}), PT((0, kT.w)(Date.now()).unlockWithKey), Pw && (0, pT.jsx)(fT.m, {
+               onClick: () => {
+                 CT()
+               },
+               children: PT("general:getItNow")
+             })]
+           }), "characters" === TT && Hw(), "emote" === TT && (0, pT.jsx)(Gw, {
+             emotes: qw.get("emote"),
+             equippedEmoteIds: (0, tT.r)(Ww.current.emote, iw, jw),
+             ownedPacks: iw,
+             onUpdateLoadout: TT => {
+ ... (36 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1053-L1057` → after: `L1004-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1004-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L1004-L1075) · [Before (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1053-L1057)

```diff
-     }
-     pE = ox, Sx || (Sx = {
-       scriptUrl: new URL(pE.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(pE.wasmBinaryUrl, location.href).href
-     })
+       return (0, pT.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, pT.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, pT.jsx)("div", {
+             ref: Dw,
+             className: "CharCustomisPartSelectorWrapper",
+             ...Mw,
+             children: oT.map((TT => (0, pT.jsxs)("section", {
+               ref: fw(TT),
+               className: VT()("CharCustomisationSection", {
+                 CharCustomisationSectionPending: !uw(TT)
+               }),
+               children: [(0, pT.jsxs)("h3", {
+                 className: "CharCustomisationSectionHeading SmallTextBold",
+                 children: [(0, pT.jsx)(LT.d, {
+ ... (56 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1059-L1068` → after: `L1077-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1077-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L1077-L1106) · [Before (L1059-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1059-L1068)

```diff
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
-       try {
-         try {
-           var vx;
-           try {
-             vx = new rx.Blob([xx])
-           } catch (cx) {
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+   37475: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => xT
+     });
+     var dT = NT(2496),
+       yT = NT(1876);
+     const rT = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(TT, wT) {
+         TT !== this.userContext && this.sendHeld(), this.userContext = TT;
+         for (const [dT, yT] of wT) this.pending.set(dT, yT);
+         if (null !== this.timer) return;
+         const NT = this.lastSentAt + 1100 - Date.now();
+         NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1070-L1079` → after: `L1108-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/277.js#L1108-L1111) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/277.js#L1070-L1079)

```diff
-           var Bx = rx.URL || rx.webkitURL,
-             ox = Bx.createObjectURL(vx),
-             fx = new rx[Ex](ox, Hx);
-           return Bx.revokeObjectURL(ox), fx
-         } catch (cx) {
-           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
-         }
-       } catch (cx) {
-         if (!Kx) throw Error("Inline worker is not supported");
-         return new rx[Ex](Kx, Hx)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
+           console.error("Failed to update cosmetics", TT)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   64043: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => vx
+   37614: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => yT,
+       d: () => rT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L9)

```diff
-     var Kx = Hx(39733),
-       rx = Hx.n(Kx);
+     var dT = NT(5802);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L12` → after: `L12-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L12-L27) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L12)

```diff
-       return rx()('/*! For license information please see bvbs3a.procGen.worker.f3ffd7d5.worker.js.LICENSE.txt */\n(()=>{var xx={60:xx=>{const Ex="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Hx=()=>Ex.now(),Kx=xx=>xx===1/0||(xx= … [truncated]
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const TT = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const wT = new BroadcastChannel(dT.k);
+         wT.postMessage({
+           stored: TT
+         }), wT.close()
+       } catch {
+         return null
+       }
+       return TT
+     }
+ 
+     function rT(TT) {
+       const wT = "object" === typeof TT && null !== TT ? TT.stored : null;
+       return "string" === typeof wT ? wT : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L15-L18` → after: `L30-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L30-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L30-L253) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L15-L18)

```diff
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
-       try {
+   37605: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => xT,
+       f: () => yT,
+       i: () => rT
+     });
+     var dT = NT(5802);
+     async function yT(TT, wT, NT) {
+       let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const rT = xT(await TT.getItem(dT.e, wT));
+       if (null === rT || yT()) return null;
+       const YT = await TT.getItem(dT.i, wT);
+       return yT() ? null : (await async function(TT) {
+         await Promise.all([TT.removeItem(dT.e), TT.removeItem(dT.i)])
+       }(TT).catch(NT), {
+         pack: rT,
+ ... (208 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L20` → after: `L255-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L255-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L255-L409) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L20)

```diff
-           var vx;
+           const TT = await Promise.race([wT.packKey(GT), BT.passed]);
+           if (null !== TT && this.onGamePack && this.state.gameSource === TT) return void YT();
+           if (null !== TT && TT === this.skippedKey) return void(this.kW || this.picks !== rT || this.usePlayerPack());
+           hT = null === TT ? null : await Promise.race([FT(GT, TT, wT), BT.passed])
+         } catch (AT) {
+           const TT = !this.kW && this.picks === rT && this.holdsOtherGamePack(GT);
+           this.host.warn(`the texture pack of ${GT} didn't load: ${TT?"the player's own shows":"the pack in play stays"}`, AT), TT && this.usePlayerPack(), YT(), WT = {
+             error: AT
+           }
+         } finally {
+           BT.clear()
+         }
+         if (null !== WT) return void(xT() || this.isUsingCustomGameTexturePack(GT) || !await this.retryAfterFailure(GT, WT.error) || xT() || await this.packForGame(TT, wT, void 0, yT));
+         if (xT()) return void YT();
+         null !== hT && (0, oT.g)(hT.pack) && (this.host.warn(`the texture pack of ${GT} names files on other sites: the player's own shows`, null), hT = null);
+         const RT = null !== hT && null !== this.playerPack && (0, mT.d)(hT.pack, this.playerPack),
+ ... (139 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L22` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L411) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L22)

```diff
-             vx = new rx.Blob([xx])
+             TT(this.state)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L24` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/278.js#L413) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/278.js#L24)

```diff
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+             this.host.warn("a texture pack listener threw", wT)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L65` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L65)

```diff
-   39819: (xx, Ex, Hx) => {
-     function Kx(xx, Ex, Hx) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
-       const Kx = document.createElement("canvas");
-       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
-     }
- 
-     function rx(xx, Ex) {
-       return xx.getContext("2d", Ex)
-     }
-     Hx.d(Ex, {
-       d: () => rx,
-       h: () => Kx
-     })
-   },
-   40062: (xx, Ex, Hx) => {
- ... (46 more removed lines; see GitHub link above)
+   37634: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L68-L71` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L7-L9) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L68-L71)

```diff
-       d: () => Yx,
-       f: () => Nx,
-       g: () => Dx,
-       j: () => Wx,
+       e: () => BT,
+       i: () => ST,
+       k: () => xT,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L75` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L13) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L75)

```diff
-       s: () => dx,
+       t: () => mT,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L77-L83` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L15-L16) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L77-L83)

```diff
-       x: () => wx,
-       y: () => ex,
-       z: () => Ax,
-       B: () => Ux,
-       E: () => zx,
-       F: () => Vx,
-       G: () => lx
+       v: () => GT,
+       y: () => hT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L85-L144` → after: `L18-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L18-L22) · [Before (L85-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L85-L144)

```diff
-     var Kx = Hx(7155),
-       rx = Hx(40052),
-       vx = (Hx(40059), Hx(16));
-     class Bx {
-       constructor(xx, Ex) {
-         this.memory = xx, this.access = Ex, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new vx.l(0), this.f32 = new vx.g(0), this.u8 = new vx.c(0), this.dataView = new vx.h(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, vx.L)(this.memory()), this.u32 = new vx.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new vx.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new vx.c(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, vx.L)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (44 more removed lines; see GitHub link above)
+     const dT = 1179937895,
+       yT = 1313821514;
+     class rT extends Error {
+       constructor(TT) {
+         super(`GLB refused: it ${TT}`), this.reason = TT, this.name = "GlbRefused"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L146-L177` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L24-L27) · [Before (L146-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L146-L177)

```diff
-       writeOpen(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.writeNet(Kx.ic.Open, xx, fx(Ex))
-       }
-       writeClose(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.writeNet(Kx.ic.Close, xx, fx(Ex))
-       }
-       writeNet(xx, Ex, Hx) {
-         const rx = Hx.byteLength,
-           vx = Kx.ec + (0, Kx.Ie)(rx);
-         if (rx > Kx._b) return this.dropped++, !1;
-         if (!this.room(vx)) return !1;
-         const Bx = this.cursor;
-         this.u32[Bx >>> 2] = rx, this.u32[1 + (Bx >>> 2)] = (0, Kx.Ge)(xx, Ex);
-         const ox = Bx + Kx.ec;
- ... (16 more removed lines; see GitHub link above)
+     }
+     class xT extends Error {
+       constructor(TT) {
+         super(TT), this.name = "GlbError"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L179-L180` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L29-L32) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L179-L180)

```diff
-       copyWritten(xx, Ex) {
-         return this.ensureViews(), this.u8.slice(xx, xx + Ex)
+     }
+     class YT extends xT {
+       constructor(TT, wT, NT) {
+         super(`fetching ${TT} failed: ${0===wT?NT:`${wT} ${NT}`}`), this.status = wT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L186-L189` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L37) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L186-L189)

```diff
-       if (0 === xx) return ox;
-       const Ex = new vx.c(Kx.cc);
-       for (let Hx = 0; Hx < Kx.cc; Hx++) Ex[Hx] = xx >>> 8 * Hx & 255;
-       return Ex
+       return Reflect.get(TT, "scene")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L191-L209` → after: `L39-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L39-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L39-L83) · [Before (L191-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L191-L209)

```diff
-     class cx {
-       constructor(xx, Ex) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Bx(Ex, {
-           ptr: () => xx.Jh(),
-           capacity: () => xx.rxx(),
-           reserve: Ex => xx.nxx(Ex)
-         }), this.net = new Bx(Ex, {
-           ptr: () => xx.Zxx(),
-           capacity: () => xx.Pxx(),
-           reserve: Ex => xx.wxx(Ex)
-         }), this.worker = new Bx(Ex, {
-           ptr: () => xx.KEx(),
-           capacity: () => xx.HEx(),
-           reserve: Ex => xx.Dxx(Ex)
-         }), this.cmd = new Bx(Ex, {
-           ptr: () => xx.N_(),
- ... (3 more removed lines; see GitHub link above)
+     const oT = 5130562,
+       VT = "is not a binary glTF 2.0 file";
+ 
+     function hT(TT) {
+       var wT;
+       const NT = TT instanceof Uint8Array ? TT : new Uint8Array(TT),
+         xT = function(TT) {
+           const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
+           if (TT.byteLength < 20 || wT.getUint32(0, !0) !== dT || 2 !== wT.getUint32(4, !0)) return null;
+           const NT = Math.min(wT.getUint32(8, !0), TT.byteLength),
+             rT = wT.getUint32(12, !0);
+           if (wT.getUint32(16, !0) !== yT || 20 + rT > NT) return null;
+           let xT;
+           try {
+             xT = JSON.parse((new TextDecoder).decode(TT.subarray(20, 20 + rT)))
+           } catch {
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L211-L212` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L85-L88) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L211-L212)

```diff
-       reset(xx, Ex, Hx) {
-         this.input.consume(xx), this.worker.consume(Ex), this.cmd.consume(Hx)
+       return {
+         json: YT,
+         bin: FT,
+         fileBytes: NT.byteLength
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L240-L253` → after: `L92-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L92-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L92-L99) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L240-L253)

```diff
-     function Vx(xx, Ex) {
-       xx.forEachWorkerOut(((Hx, rx, vx) => {
-         if ((0, Kx.xe)(Hx)) try {
-           var Bx;
-           null === (Bx = Ex.worldgen) || void 0 === Bx || Bx.take(Hx, vx)
-         } catch (fx) {
-           xx.crash(Ax, fx)
-         } else try {
-           var ox;
-           null === (ox = Ex.mesh) || void 0 === ox || ox.take(Hx, rx, vx)
-         } catch (fx) {
-           xx.crash(gx, fx)
-         }
-       }))
+     function mT(TT) {
+       const wT = TT.slice(TT.indexOf(",") + 1),
+         NT = Uint8Array.fromBase64;
+       if (NT) return NT(wT).buffer;
+       const dT = atob(wT),
+         yT = new Uint8Array(dT.length);
+       for (let rT = 0; rT < dT.length; rT++) yT[rT] = dT.charCodeAt(rT);
+       return yT.buffer
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L255-L263` → after: `L101-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L101-L109) · [Before (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L255-L263)

```diff
-     const Ix = 1048576;
- 
-     function lx(xx, Ex) {
-       let Hx = !1;
-       const Kx = () => {
-         Hx = !1, Ex()
-       };
-       return () => {
-         !Hx && xx.cursor >= Ix && (Hx = !0, queueMicrotask(Kx))
+     async function WT(TT) {
+       if (TT.startsWith("data:")) return mT(TT);
+       const wT = await fetch(TT);
+       if (!wT.ok) throw new YT(TT, wT.status, wT.statusText);
+       try {
+         return await wT.arrayBuffer()
+       } catch (NT) {
+         if (NT instanceof TypeError) throw new YT(TT, 0, `its download was cut off: ${NT.message}`);
+         throw NT
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L266-L277` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L112-L127) · [Before (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L266-L277)

```diff
-     const yx = new Set([Sx, dx, Ax, gx]);
- 
-     function Ux(xx) {
-       return Xx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, rx.j)(xx.error) : !yx.has(xx.site) && xx.error instanceof Error
-     }
-     const kx = "events",
-       Mx = [],
-       Jx = "debugLog",
-       ex = "terrainTextures",
-       mx = "setShaderPack",
-       Lx = "sunShadowTextures",
-       Ox = "joinWarm",
+     const BT = {
+         5120: "i8",
+         5121: "u8",
+         5122: "i16",
+         5123: "u16",
+         5125: "u32",
+         5126: "f32"
+       },
+       FT = {
+         5120: 1,
+         5121: 1,
+         5122: 2,
+         5123: 2,
+         5125: 4,
+         5126: 4
+       },
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L279-L281` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L129-L135) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L279-L281)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         SCALAR: 1,
+         VEC2: 2,
+         VEC3: 3,
+         VEC4: 4,
+         MAT2: 4,
+         MAT3: 9,
+         MAT4: 16
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L283` → after: `L137-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L137-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L137-L164) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L283)

```diff
-       ix = new TextDecoder;
+       ST = [
+         ["POSITION", "position"],
+         ["NORMAL", "normal"],
+         ["TANGENT", "tangent"],
+         ["TEXCOORD_0", "uv"],
+         ["TEXCOORD_1", "uv2"],
+         ["TEXCOORD_2", "uv3"],
+         ["TEXCOORD_3", "uv4"],
+         ["TEXCOORD_4", "uv5"],
+         ["TEXCOORD_5", "uv6"],
+         ["COLOR_0", "color"]
+       ]
+   },
+   37620: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       packDisplayName: () => FT,
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L285-L465` → after: `L166-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L166-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L166-L178) · [Before (L285-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L285-L465)

```diff
-     function zx(xx, Ex) {
-       const {
-         site: Hx,
-         error: rx,
-         header: vx
-       } = xx, Bx = vx ? (0, Kx.re)(vx.lastError) : "noFrame", ox = `CORE-${Hx===Sx?Bx:Hx}`, fx = null === rx || void 0 === rx ? "" : ` ${(0,px.j)(rx)}`, cx = {
-         site: Hx,
-         wasmBuild: Ex.wasm,
-         clientVersion: Ex.client
-       };
-       return vx && (cx.status = String(vx.status), cx.lastError = Bx, cx.lastErrorCode = String(vx.lastError), cx.lastErrorDetail = String(vx.lastErrorDetail), cx.errorCount = String(vx.errorCount), cx.frameIndex = String(vx.frameIndex), cx.tickIndex = String(vx.tickIndex)), {
-         code: ox,
-         message: `core ${Hx}, last error ${Bx};${fx}`,
-         details: cx
-       }
-     }
- ... (165 more removed lines; see GitHub link above)
+     function hT(TT) {
+       const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
+       let NT = 0;
+       const dT = () => {
+           if (NT >= TT.byteLength) throw new RangeError("past the stream");
+           return TT[NT++]
+         },
+         yT = () => {
+           if (NT + 4 > TT.byteLength) throw new RangeError("past the stream");
+           const dT = wT.getUint32(NT, !0);
+           return NT += 4, dT
+         },
+         hT = () => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L467-L730` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L180-L182) · [Before (L467-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L467-L730)

```diff
-           for (const {
-               aux: Kx,
-               payload: Bx
-             }
-             of this.unsentOptions) {
-             if (!xx.writeOptions(Kx, Bx)) {
-               if (xx.cursor > 0) break;
-               this.optionsDropped++
-             }
-             vx++
-           }
-           vx > 0 && this.unsentOptions.splice(0, vx)
-         } catch (Ex) {
-           return this.crash(Gx, Ex), !1
-         }
-         return !0
- ... (248 more removed lines; see GitHub link above)
+           for (let wT = 0; wT < 35; wT += 7) {
+             const NT = dT();
+             if (TT += (127 & NT) * 2 ** wT, 0 === (128 & NT)) return TT
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L732-L738` → after: `L184-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L184-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L184-L210) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L732-L738)

```diff
-           Tx = xx + (0, Kx.Ie)(fx)
-         }
-         return vx
-       }
-       takeSends(xx) {
-         this.atSendsStop = !0;
-         try {
+           throw new RangeError("varint too long")
+         };
+       try {
+         for (let TT = 0; TT < rT.length; TT++)
+           if (dT() !== rT.charCodeAt(TT)) return null;
+         const wT = dT(),
+           mT = dT(),
+           WT = dT(),
+           BT = dT(),
+           FT = dT() | dT() << 8;
+         if (2 !== wT) return null;
+         0 !== (FT & VT) && function(TT, wT, NT) {
+           const dT = () => {
+               wT(NT())
+             },
+             yT = () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L740-L783` → after: `L212-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L212-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L212-L228) · [Before (L740-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L740-L783)

```diff
-         } catch (Ex) {
-           this.crashOn(Fx, Ex)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(xx) {
-         this.forEachOut(Rx, "net-out", Kx.qb.NetOutPtr, Kx.qb.NetOutLen, Kx.ec, 0, ((Ex, Hx, rx, vx) => {
-           const Bx = (0, Kx.Ee)(Hx);
-           Bx === Kx.ic.Frame ? xx((0, Kx.Be)(Hx), rx) : this.crash(Rx, `net-out record at ${vx} is kind ${Bx}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(xx) {
-         this.forEachOut(tx, "worker-out", Kx.qb.WorkerOutPtr, Kx.qb.WorkerOutLen, Kx.Ud, 4, ((Ex, Hx, rx, vx) => {
-           const Bx = 255 & Ex,
- ... (28 more removed lines; see GitHub link above)
+         }(hT, (wT => {
+           if (NT + wT > TT.byteLength) throw new RangeError("past the stream");
+           NT += wT
+         }), dT);
+         const RT = mT < 2 ? yT : hT;
+         if (WT === xT) return {
+           faces: 0,
+           vertices: yT(),
+           minor: mT
+         };
+         if (WT !== YT) return null;
+         if (BT === GT) {
+           return {
+             faces: RT(),
+             vertices: RT(),
+             minor: mT
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L785-L801` → after: `L230-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L230-L236) · [Before (L785-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L785-L801)

```diff
-       }
-       forEachEvent(xx) {
-         if (this.stopped || null === this.lastHeader) return;
-         const Ex = this.headerView(),
-           Hx = Ex[Kx.qb.EventsPtr],
-           rx = Ex[Kx.qb.EventsLen];
-         if (0 === rx) return;
-         const vx = this.memory().buffer;
-         if (Hx % 4 !== 0 || Hx + rx > vx.byteLength) return void this.crash(kx, `events of ${rx} bytes at ${Hx} outside ${vx.byteLength} bytes of memory`);
-         const Bx = new DataView(vx, Hx, rx);
-         let ox = 0;
-         for (; ox < rx;) {
-           const Ex = ox + Kx.Z,
-             Hx = Ex <= rx ? Bx.getUint32(ox, !0) : -1,
-             vx = Hx >>> 16;
-           if (Hx < 0 || vx > rx - Ex) return void this.crash(kx, `event record at ${ox} overruns its ${rx} bytes`);
- ... (1 more removed lines; see GitHub link above)
+         if (BT !== oT) return null;
+         dT(), mT < 2 && hT();
+         const ST = hT();
+         return {
+           faces: hT(),
+           vertices: ST,
+           minor: mT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L803-L845` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L238-L239) · [Before (L803-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L803-L845)

```diff
-       }
-       crashOn(xx, Ex) {
-         Ex instanceof rx.c ? this.crash(kx, Ex.message) : this.crash(xx, Ex)
-       }
-       retire() {
-         this.stopped = !0
-       }
-       crash(xx, Ex) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: xx,
-           error: Ex,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(xx) {
-         return this.headerReadable() ? this.headerView()[xx] : 0
- ... (27 more removed lines; see GitHub link above)
+       } catch {
+         return null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L857-L864` → after: `L243-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L243-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L243-L262) · [Before (L857-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L857-L864)

```diff
-     function vx(xx) {
-       rx = {
-         scanned: !1
-       };
-       try {
-         return xx()
-       } finally {
-         rx = null
+     function mT(TT, wT, NT) {
+       var dT, yT;
+       if (null === (dT = null === (yT = TT.extensionsUsed) || void 0 === yT ? void 0 : yT.includes("KHR_draco_mesh_compression")) || void 0 === dT || !dT) return null;
+       for (const FT of null !== (rT = TT.meshes) && void 0 !== rT ? rT : []) {
+         var rT;
+         for (const dT of FT.primitives) {
+           var xT, YT, GT, oT, VT, mT;
+           const yT = null === (xT = dT.extensions) || void 0 === xT ? void 0 : xT.KHR_draco_mesh_compression;
+           if ("object" !== typeof yT || null === yT) continue;
+           const rT = null === (YT = TT.bufferViews) || void 0 === YT ? void 0 : YT[yT.bufferView];
+           if (null === wT || void 0 === rT) return WT;
+           const FT = null !== (GT = rT.byteOffset) && void 0 !== GT ? GT : 0,
+             RT = hT(wT.subarray(FT, FT + rT.byteLength));
+           if (null === RT && !NT) continue;
+           const ST = null !== (oT = TT.accessors) && void 0 !== oT ? oT : [],
+             AT = null === (VT = ST[dT.attributes.POSITION]) || void 0 === VT ? void 0 : VT.count,
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L867-L892` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L266-L267) · [Before (L867-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L867-L892)

```diff
- 
-     function Bx() {
-       const xx = rx;
-       if (null === xx) return (0, Kx.c)();
-       const Ex = (0, Kx.c)(!xx.scanned);
-       return xx.scanned = !0, Ex
-     }
-   },
-   40166: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx
-     });
-     const Kx = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
- ... (10 more removed lines; see GitHub link above)
+     const WT = "has a Draco stream whose counts don't match its accessors",
+       BT = "has a Draco stream too old to decode: export it again";
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L895` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L270-L271) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L895)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
+       var wT;
+       return null !== (wT = TT.name) && void 0 !== wT ? wT : TT.fromFolderName || TT.id
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L912-L915` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L274-L275) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L912-L915)

```diff
-     function vx(xx) {
-       if (xx instanceof WebAssembly.RuntimeError) return !0;
-       const Ex = xx instanceof Error ? xx.stack : void 0;
-       return "string" === typeof Ex && rx.test(Ex)
+     function RT(TT, wT, NT) {
+       return `Texture pack "${TT}": model "${wT}" was not loaded because it ${NT}. The default model is used instead.`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L919-L927` → after: `L278-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L278-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L278-L297) · [Before (L919-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L919-L927)

```diff
-     function ox(xx) {
-       var Ex;
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(xx instanceof Error) || !Bx.test(xx.message)) return {};
-       if (!("detached" in Hx)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+     function ST(TT, wT, NT) {
+       let {
+         strictDraco: rT = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const xT = {};
+       for (const [YT, GT] of Object.entries(wT)) {
+         let wT;
+         if (GT.startsWith("data:")) try {
+           const TT = new Uint8Array((0, yT.t)(GT));
+           if (wT = (0, dT.b)(TT), null === wT) {
+             const {
+               json: NT,
+               bin: dT
+             } = (0, yT.y)(TT);
+             wT = mT(NT, dT, rT)
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L932-L943` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/279.js#L302-L307) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/279.js#L932-L943)

```diff
-     function cx(xx) {
-       let Ex = "[object Object]";
-       try {
-         Ex = String(xx)
-       } catch {}
-       if ("[object Object]" !== Ex) return Ex;
-       try {
-         var Hx, Kx;
-         return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
-       } catch {
-         return Ex
-       }
+     function AT(TT, wT) {
+       const NT = Object.keys(wT);
+       if (0 === NT.length) return null;
+       if (1 === NT.length) return RT(TT, NT[0], wT[NT[0]]);
+       const dT = NT.map((TT => `"${TT}" ${wT[TT]}`)).join("; ");
+       return `Texture pack "${TT}": ${NT.length} models were not loaded (${dT}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L10)

```diff
-   39761: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       ITEM_FILES_WITHOUT_SPRITE: () => ox,
-       ITEM_SPRITES: () => vx,
-       ITEM_SPRITES_WITHOUT_FILE: () => Bx,
-       ITEM_SPRITE_RUNS: () => rx,
-       MAX_SPRITE_ITEM_ID: () => Kx
+   37625: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => ET,
+       e: () => LT,
+       g: () => eT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L12-L16` → after: `L10-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/280.js#L10-L396) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/280.js#L12-L16)

```diff
-     const Kx = 10217,
-       rx = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       vx = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Bx = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       ox = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var dT = NT(37634);
+     const yT = {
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
+       rT = {
+         items: 1024,
+         perFile: 1024,
+ ... (371 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L56` → after: `L5-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L5-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L5-L41) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L56)

```diff
-   39798: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rasterNametag: () => Bx
-     });
-     var Kx = Hx(39806),
-       rx = Hx(39810),
-       vx = Hx(39893);
-     async function Bx(xx) {
-       var Ex;
-       await vx.j.load();
-       const Hx = {
-           name: xx.name,
-           info: null,
-           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
-           ranks: xx.ranks,
-           effects: [],
- ... (37 more removed lines; see GitHub link above)
+   40792: (TT, wT, NT) => {
+     function dT() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function yT(TT) {
+       return TT instanceof Uint8Array && (!dT() || !Buffer.isBuffer(TT))
+     }
+ 
+     function rT(TT) {
+       return TT instanceof ArrayBuffer
+     }
+ 
+     function xT(TT) {
+       return !!dT() && Buffer.isBuffer(TT)
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L59-L89` → after: `L44-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L44-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L44-L61) · [Before (L59-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L59-L89)

```diff
-       let {
-         canvas: Hx,
-         x: Kx,
-         width: rx
-       } = xx;
-       if (0 === rx || 0 === Hx.height) return null;
-       if (Px ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Px) return null;
-       const vx = Px.canvas;
-       vx.height = Math.min(Hx.height, Ex), vx.width = Math.max(1, Math.round(rx * vx.height / Hx.height));
-       const Bx = Px;
-       return Bx.imageSmoothingQuality = "high", Bx.drawImage(Hx, Kx, 0, rx, Hx.height, 0, 0, vx.width, vx.height), {
-         cols: vx.width,
-         rows: vx.height,
-         pixels: Bx.getImageData(0, 0, vx.width, vx.height).data
- ... (15 more removed lines; see GitHub link above)
+       return 506832829 * TT >>> wT
+     }
+ 
+     function yT(TT, wT) {
+       return TT[wT] + (TT[wT + 1] << 8) + (TT[wT + 2] << 16) + (TT[wT + 3] << 24)
+     }
+ 
+     function rT(TT, wT, NT) {
+       return TT[wT] === TT[NT] && TT[wT + 1] === TT[NT + 1] && TT[wT + 2] === TT[NT + 2] && TT[wT + 3] === TT[NT + 3]
+     }
+ 
+     function xT(TT, wT, NT, dT, yT) {
+       return NT <= 60 ? (dT[yT] = NT - 1 << 2, yT += 1) : NT < 256 ? (dT[yT] = 240, dT[yT + 1] = NT - 1, yT += 2) : (dT[yT] = 244, dT[yT + 1] = NT - 1 & 255, dT[yT + 2] = NT - 1 >>> 8, yT += 3),
+         function(TT, wT, NT, dT, yT) {
+           var rT;
+           for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L92-L128` → after: `L64-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L64-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L64-L182) · [Before (L92-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L92-L128)

```diff
-       const Px = rx.k.openCharacter(xx, "player");
-       let Gx = !1,
-         ux = !1,
-         ax = null,
-         Ax = {
-           alpha: Kx.c.player.yaw,
-           beta: Kx.c.player.pitch
-         };
-       let bx = null,
-         Qx = null;
-       const nx = async () => {
-         const xx = Px.dev.canvas(),
-           Ex = await (Kx = () => xx.isConnected && function(xx) {
-             const Ex = Zx((0, cx.b)(xx), px);
-             return null !== Ex && (0, Tx.e)(Ex.pixels)
-           }(xx), rx = vx.d, Bx = () => !Gx && Px.isReady(), ox = Rx, new Promise((xx => {
- ... (21 more removed lines; see GitHub link above)
+       return dT < 12 && NT < 2048 ? (TT[wT] = 1 + (dT - 4 << 2) + (NT >>> 8 << 5), TT[wT + 1] = 255 & NT, wT + 2) : (TT[wT] = 2 + (dT - 1 << 2), TT[wT + 1] = 255 & NT, TT[wT + 2] = NT >>> 8, wT + 3)
+     }
+ 
+     function GT(TT, wT, NT, dT) {
+       for (; dT >= 68;) wT = YT(TT, wT, NT, 64), dT -= 64;
+       return dT > 64 && (wT = YT(TT, wT, NT, 60), dT -= 60), YT(TT, wT, NT, dT)
+     }
+ 
+     function oT(TT, wT, YT, oT, VT) {
+       for (var hT = 1; 1 << hT <= YT && hT <= 14;) hT += 1;
+       var mT = 32 - (hT -= 1);
+       "undefined" === typeof NT[hT] && (NT[hT] = new Uint16Array(1 << hT));
+       var WT, BT = NT[hT];
+       for (WT = 0; WT < BT.length; WT++) BT[WT] = 0;
+       var FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT = wT + YT,
+         lT = wT,
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L130-L157` → after: `L184-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L184-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L184-L585) · [Before (L130-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L130-L157)

```diff
-           xx.setCosmetic(Bx, null !== (Kx = Ex.cosmetics[Bx]) && void 0 !== Kx ? Kx : (0, Yx.d)(Bx))
-         }
-         const rx = Promise.all(jx.p.map((Ex => xx.untilDrawn(Ex)))).then((() => !0)),
-           vx = new Promise((xx => {
-             setTimeout((() => {
-               Hx((() => {
-                 xx(!1)
-               }))
-             }), dx)
-           }));
-         return Promise.race([rx, vx])
-       }(Px, Ex, vx.d))).then((async xx => {
-         if (!Gx && Px.isReady() && await nx() && xx) return (0, cx.c)(Px.dev.canvas(), (() => !Gx && Px.isReady()), fx, Sx)
-       })).catch((xx => {
-         console.warn("[loading-character] a figure couldn't draw", xx)
-       })), {
- ... (12 more removed lines; see GitHub link above)
+           try {
+             rT = new yT.Blob([TT])
+           } catch (oT) {
+             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+           }
+           var xT = yT.URL || yT.webkitURL,
+             YT = xT.createObjectURL(rT),
+             GT = new yT[wT](YT, NT);
+           return xT.revokeObjectURL(YT), GT
+         } catch (oT) {
+           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
+         }
+       } catch (oT) {
+         if (!dT) throw Error("Inline worker is not supported");
+         return new yT[wT](dT, NT)
+       }
+ ... (386 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L159-L178` → after: `L587-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L587-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L587-L674) · [Before (L159-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L159-L178)

```diff
-         readHitMask: () => {
-           var xx;
-           null === (xx = Qx) || void 0 === xx || xx();
-           const Ex = xx => {
-             Qx = (0, vx.d)((() => {
-               Qx = null;
-               const Hx = Px.dev.canvas(),
-                 Kx = !Gx && Px.isReady() && Hx.isConnected ? function(xx) {
-                   const Ex = Zx({
-                     canvas: xx,
-                     x: 0,
-                     width: xx.width
-                   }, hx);
-                   if (null === Ex || !(0, Tx.e)(Ex.pixels)) return null;
-                   const Hx = new Uint8Array(Ex.cols * Ex.rows);
-                   for (let Kx = 0; Kx < Hx.length; Kx++) Hx[Kx] = 0 !== Ex.pixels[4 * Kx + 3] ? 1 : 0;
- ... (4 more removed lines; see GitHub link above)
+         2: {
+           num: 12,
+           den: 11
+         },
+         3: {
+           num: 10,
+           den: 11
+         },
+         4: {
+           num: 16,
+           den: 11
+         },
+         5: {
+           num: 40,
+           den: 33
+         },
+ ... (72 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L180-L182` → after: `L676-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L676-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L676-L1011) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L180-L182)

```diff
-                 }(Hx) : null;
-               null !== Kx ? bx = Kx : xx > 1 && !Gx && Ex(xx - 1)
-             }))
+                 }
+               }
+           }(0, yT.Jc)(NT);
+           const WT = (0, yT.Jc)(NT);
+           if (0 === WT)(0, yT.Jc)(NT);
+           else if (1 === WT) {
+             NT.skipBits(1), (0, yT.Mc)(NT), (0, yT.Mc)(NT);
+             const TT = (0, yT.Jc)(NT);
+             for (let wT = 0; wT < TT; wT++)(0, yT.Mc)(NT)
+           }(0, yT.Jc)(NT), NT.skipBits(1);
+           const BT = (0, yT.Jc)(NT),
+             RT = (0, yT.Jc)(NT),
+             ST = 16 * (BT + 1),
+             AT = 16 * (RT + 1);
+           let DT = ST,
+             MT = AT;
+ ... (320 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L184` → after: `L1013-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1013-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L1013-L1142) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L184)

```diff
-           Ex(Sx)
+         if (TT.readBits(1)) {
+           const wT = TT.readBits(8);
+           if (255 === wT) GT = {
+             num: TT.readBits(16),
+             den: TT.readBits(16)
+           };
+           else {
+             const TT = fT[wT];
+             TT && (GT = TT)
+           }
+         }
+         return TT.readBits(1) && TT.readBits(1), TT.readBits(1) && (TT.readBits(3), xT = TT.readBits(1), TT.readBits(1) && (NT = TT.readBits(8), dT = TT.readBits(8), rT = TT.readBits(8))), TT.readBits(1) && ((0, yT.Jc)(TT), (0, yT.Jc)(TT)), TT.readBits(1), TT.readBits(1), TT.read … [truncated]
+           pixelAspectRatio: GT,
+           colourPrimaries: NT,
+           transferCharacteristics: dT,
+           matrixCoefficients: rT,
+ ... (114 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L186-L189` → after: `L1144-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1144-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L1144-L1718) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L186-L189)

```diff
-         hitMask: () => bx,
-         close: () => {
-           var xx;
-           Gx = !0, null === (xx = Qx) || void 0 === xx || xx(), Px.close()
+         2: {
+           colourPrimaries: 1,
+           transferCharacteristics: 1,
+           matrixCoefficients: 1
+         },
+         3: {
+           colourPrimaries: 6,
+           transferCharacteristics: 6,
+           matrixCoefficients: 6
+         },
+         4: {
+           colourPrimaries: 7,
+           transferCharacteristics: 7,
+           matrixCoefficients: 7
+         },
+         5: {
+ ... (559 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L192-L201` → after: `L1780-L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1780-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L1780-L2371) · [Before (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L192-L201)

```diff
-     }
- 
-     function bx(xx, Ex) {
-       return new Promise((Hx => {
-         const Kx = rx => {
-           (0, vx.d)((() => {
-             if (!Ex()) return void Hx(null);
-             const vx = xx.isConnected ? (0, cx.e)((0, cx.b)(xx)) : null;
-             null !== vx || rx <= 1 || !xx.isConnected ? Hx(vx) : Kx(rx - 1)
-           }))
+   },
+   40979: (TT, wT, NT) => {
+     NT.d(wT, {
+       A: () => kT,
+       C: () => DT,
+       F: () => fT,
+       J: () => uT,
+       N: () => MT,
+       R: () => eT,
+       U: () => gT,
+       W: () => bT,
+       X: () => lT,
+       Y: () => qT,
+       Z: () => zT,
+       _: () => jT,
+       e: () => GT,
+ ... (576 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L203-L205` → after: `L2373-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2373-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L2373-L2492) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L203-L205)

```diff
-         Kx(Sx)
-       }))
-     }
+         if ("alaw" === TT) return {
+           dataType: "alaw",
+           sampleSize: 1,
+           littleEndian: !0,
+           silentValue: 213
+         };
+         const wT = UT.exec(TT);
+         let NT;
+         (0, yT.P)(wT), NT = "u" === wT[1] ? "unsigned" : "s" === wT[1] ? "signed" : "float";
+         return {
+           dataType: NT,
+           sampleSize: Number(wT[2]) / 8,
+           littleEndian: "be" !== wT[3],
+           silentValue: "pcm-u8" === TT ? 128 : 0
+         }
+       },
+ ... (104 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L207` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L2494) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L207)

```diff
-   39775: (xx, Ex, Hx) => {
+   41030: (TT, wT, NT) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L209-L210` → after: `L2496-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2496-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L2496-L2502) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L209-L210)

```diff
-       b: () => Kx,
-       f: () => vx
+       c: () => mT,
+       e: () => hT,
+       g: () => ST,
+       h: () => GT,
+       k: () => AT,
+       m: () => oT,
+       o: () => xT
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L212-L218` → after: `L2504-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2504-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/281.js#L2504-L8303) · [Before (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/281.js#L212-L218)

```diff
-     const Kx = 4e5,
-       rx = 2;
- 
-     function vx(xx, Ex, Hx) {
-       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
-       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
-       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
+     var dT = NT(40979),
+       yT = NT(40946),
+       rT = NT(41032);
+     new Map, new Map;
+     const xT = TT => {
+         if (!TT || "object" !== typeof TT) throw new TypeError("Encoding config must be an object.");
+         if (!dT.u.includes(TT.codec)) throw new TypeError(`Invalid video codec '${TT.codec}'. Must be one of: ${dT.u.join(", ")}.`);
+         const wT = TT.bitrate;
+         if (void 0 === TT.quality && void 0 === wT) throw new TypeError("config.quality must be provided.");
+         if (void 0 !== TT.quality && void 0 !== wT) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
+         if (void 0 !== TT.quality && !(TT.quality instanceof mT)) throw new TypeError("config.quality, when provided, must be a Quality.");
+         if (void 0 !== wT && !(wT instanceof mT) && (!Number.isInteger(wT) || wT <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
+         if (void 0 !== TT.keyFrameInterval && (!Number.isFinite(TT.keyFrameInterval) || TT.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
+         if (void 0 !== TT.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(TT.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
+         if (void 0 !== TT.transform) {
+           if ("object" !== typeof TT.transform || !TT.transform) throw new TypeError("config.transform, when provided, must be an object.");
+ ... (5784 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   42365: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx,
-       d: () => vx
+   43354: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       default: () => rT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L10)

```diff
-     var Kx = Hx(2801),
-       rx = Hx(742);
+     var dT = NT(39531),
+       yT = NT.n(dT);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L19` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L11-L12) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L19)

```diff
-     function vx(xx, Ex) {
-       return null !== xx.gameSource && (0, Kx.i)(Ex, xx.gameSource)
-     }
- 
-     function Bx(xx, Ex) {
-       if (null === xx.gameSource || "" === xx.gameSource || null === Ex) return !0;
-       const Hx = (0, rx.l)(Ex) ? (0, rx.p)(Ex) : null;
-       return null !== Hx && vx(xx, Hx)
+     function rT() {
+       return yT()('/*! For license information please see replayMoments.worker.d169d22d.worker.js.LICENSE.txt */\n(()=>{var TT={14:(TT,wT,NT)=>{var dT=NT(18),yT=NT(28);TT.exports={Protocol:dT.Service,assemble:dT.assembleProtocol},yT.copyOwnProperties(dT,TT.exports)},18:(TT,wT,NT) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L22-L36` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L15-L17) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L22-L36)

```diff
-   42315: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ox
-     });
-     var Kx = Hx(730),
-       rx = Hx(42323),
-       vx = Hx(40150);
-     async function Bx(xx) {
-       const Ex = await (0, rx.i)({
-         Helmet: Hx(42326),
-         Chestplate: Hx(42335),
-         Gauntlets: Hx(42343),
-         Leggings: Hx(42345),
-         Boots: Hx(42350)
-       } [Kx.b[xx]]);
+   39531: TT => {
+     TT.exports = function(TT, wT, NT, dT) {
+       var yT = self || window;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L68-L290` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L20) · [Before (L68-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L68-L290)

```diff
-           fx = await createImageBitmap(ox, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (cx) {
-           throw new rx.b("decode", `grayscale armour ${Kx.b[xx]}`, {
-             cause: cx
-           })
-         }
-         return {
-           id: this.register(fx),
-           width: Hx,
-           height: vx
-         }
-       }
-       part(xx) {
- ... (207 more removed lines; see GitHub link above)
+           var rT;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L292` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L22) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L292)

```diff
-             Hx = Ax(await this.fetchFile(Kx))
+             rT = new yT.Blob([TT])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L294-L296` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L24) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L294-L296)

```diff
-             throw new Bx.b("fetch", Kx, {
-               cause: rx
-             })
+             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L298-L524` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L26-L29) · [Before (L298-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L298-L524)

```diff
-           this.glbTakenCount.get(xx.word) === Ex && this.glbImages.set(xx.word, Hx)
-         }
-         const Kx = null === (Ex = Hx) || void 0 === Ex ? void 0 : Ex[xx.index];
-         if (!Kx) throw new Bx.b("decode", `image ${xx.index} of file ${2147483647&xx.word}`, {
-           cause: null
-         });
-         return Kx
-       }
-     }
- 
-     function dx(xx) {
-       let {
-         kind: Ex,
-         index: Hx,
-         word: Kx
-       } = xx;
- ... (211 more removed lines; see GitHub link above)
+           var xT = yT.URL || yT.webkitURL,
+             YT = xT.createObjectURL(rT),
+             GT = new yT[wT](YT, NT);
+           return xT.revokeObjectURL(YT), GT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L526` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L31) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L526)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Kx), window.onbeforeunload = null
+           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L803-L805` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/282.js#L34-L35) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/282.js#L803-L805)

```diff
-         throw new cx("decode", null !== Ex && void 0 !== Ex ? Ex : `${xx.byteLength} bytes`, {
-           cause: ox
-         })
+         if (!dT) throw Error("Inline worker is not supported");
+         return new yT[wT](dT, NT)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   39798: (xx, Ex, Hx) => {
+   63974: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       rasterNametag: () => Bx
+       loadGlbAsset: () => lw,
+       loadGlbTree: () => Uw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L33` → after: `L9-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L9-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L135) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L33)

```diff
-     var Kx = Hx(39806),
-       rx = Hx(39810),
-       vx = Hx(39893);
-     async function Bx(xx) {
-       var Ex;
-       await vx.j.load();
-       const Hx = {
-           name: xx.name,
-           info: null,
-           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
-           ranks: xx.ranks,
-           effects: [],
-           health: null,
-           aB: null,
-           hideNameSeed: null,
-           player: !xx.isYou && void 0 === xx.relation
- ... (10 more removed lines; see GitHub link above)
+     var dT = NT(41328),
+       yT = NT(792),
+       rT = NT(1432);
+ 
+     function xT(TT) {
+       return (0, yT.isThroughDiscordProxy)() ? `https://${rT.e.discordDomain}/${TT.href}` : TT.href
+     }
+     const YT = {
+       scriptUrl: xT(new NT.U(NT(63980))),
+       wasmBinaryUrl: xT(new NT.U(NT(63986)))
+     };
+     var GT = NT(3213),
+       oT = NT(39531),
+       VT = NT.n(oT);
+ 
+     function hT() {
+ ... (111 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L36-L37` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L138) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L36-L37)

```diff
-   },
-   39819: (xx, Ex, Hx) => {
+ 
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L39-L41` → after: `L140-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L140-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L140-L339) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L39-L41)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
-       const Kx = document.createElement("canvas");
-       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
+       return new Promise(((dT, yT) => {
+         bT({
+           data: new Int8Array(TT.buffer, TT.byteOffset, TT.byteLength).slice(),
+           attributeIds: wT,
+           expected: NT,
+           resolve: dT,
+           reject: yT
+         })
+       }))
+     }
+     var eT = NT(42658),
+       LT = NT(42668),
+       ET = NT(37634),
+       iT = NT(37625);
+     const cT = {
+       index: -1,
+ ... (184 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L45` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L366-L368) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L45)

```diff
-       return xx.getContext("2d", Ex)
+       var NT;
+       const dT = null !== (NT = PT.get(TT)) && void 0 !== NT ? NT : wT(TT);
+       return PT.set(TT, dT), dT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L47-L54` → after: `L370-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L370-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L370-L376) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L47-L54)

```diff
-     Hx.d(Ex, {
-       d: () => rx,
-       h: () => Kx
-     })
-   },
-   39904: (xx, Ex, Hx) => {
-     function Kx() {
-       return Hx(39909)
+ 
+     function zT(TT) {
+       const wT = TT.bufferView,
+         NT = 5125 === TT.componentType ? Uint32Array : Uint16Array,
+         dT = wT.bytes.buffer,
+         yT = wT.bytes.byteOffset + (TT.byteOffset || 0);
+       return yT % NT.BYTES_PER_ELEMENT !== 0 ? new NT(dT.slice(yT, yT + TT.count * NT.BYTES_PER_ELEMENT), 0) : new NT(dT, yT, TT.count)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L57-L58` → after: `L379-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L379-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L379-L695) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L57-L58)

```diff
-     function rx() {
-       return Hx(39915)
+     function sT(TT, wT) {
+       if (TT.min && TT.max) return [new Float64Array(TT.min), new Float64Array(TT.max)];
+       const NT = wT.find((TT => {
+           let {
+             kind: wT
+           } = TT;
+           return "position" === wT
+         })),
+         dT = NT ? (0, LT.i)(NT, TT.count) : new Float32Array(0);
+       return (0, LT.p)(dT.length / 3, ((TT, wT) => dT[3 * TT + wT]))
+     }
+ 
+     function aT(TT) {
+       const wT = TT.attributes.map((TT => {
+           var wT, NT;
+           let {
+ ... (301 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L62` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L702-L707) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L62)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
+       if (null === TT || void 0 === TT || !TT.min || !TT.max) return null;
+       const [wT, NT, dT] = TT.min, [yT, rT, xT] = TT.max, {
+         BoundingInfo: YT,
+         sE: GT
+       } = (0, rw.c)();
+       return new YT(new GT(wT, NT, dT), new GT(yT, rT, xT))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L64-L67` → after: `L709-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L709-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L709-L1056) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L64-L67)

```diff
-     Hx.d(Ex, {
-       c: () => vx,
-       e: () => Kx,
-       g: () => rx
+ 
+     function ow(TT) {
+       (0, xw.f)(TT) || (TT.geometry && TT.geometry.useBoundingInfoFromGeometry ? TT._updateBoundingInfo() : TT.refreshBoundingInfo(!0, !0))
+     }
+     class Vw {
+       constructor(TT, wT) {
+         this.AN = TT, this.decode = wT, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(TT) {
+         let wT = this.viewData.get(TT.index);
+         return wT || (wT = this.bufferData.then((() => TT.bytes)), this.viewData.set(TT.index, wT)), wT
+       }
+       viewBuffer(TT) {
+         let wT = this.viewBuffers.get(TT.index);
+         return wT || (wT = this.viewBytes(TT).then((TT => new((0, rw.c)().Uh)(this.AN.bS(), TT, !1))), this.viewBuffers.set(TT.index, wT)), wT
+       }
+ ... (332 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L70-L71` → after: `L1059-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1059-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L1059-L1084) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L70-L71)

```diff
-   39909: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   39531: TT => {
+     TT.exports = function(TT, wT, NT, dT) {
+       var yT = self || window;
+       try {
+         try {
+           var rT;
+           try {
+             rT = new yT.Blob([TT])
+           } catch (oT) {
+             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+           }
+           var xT = yT.URL || yT.webkitURL,
+             YT = xT.createObjectURL(rT),
+             GT = new yT[wT](YT, NT);
+           return xT.revokeObjectURL(YT), GT
+         } catch (oT) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L73-L74` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/283.js#L1086-L1087) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/283.js#L73-L74)

```diff
-   39915: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   63980: (TT, wT, NT) => {
+     TT.exports = NT.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   42630: (xx, Ex, Hx) => {
+   63992: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L8)

```diff
-       openMobLineupPreview: () => mx,
-       openMobPreview: () => ex,
-       openPetPreview: () => Lx
+       default: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10-L65` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L9) · [Before (L10-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L10-L65)

```diff
-     var Kx = Hx(41346),
-       rx = Hx(41626),
-       vx = Hx(42637),
-       Bx = Hx(41937),
-       ox = Hx(41945),
-       fx = Hx(41821),
-       cx = Hx(42647),
-       Tx = Hx(43533),
-       px = Hx(43541),
-       hx = Hx(40411),
-       Px = Hx(42656),
-       Zx = Hx(42670),
-       jx = Hx(42688),
-       Yx = Hx(42694),
-       Sx = Hx(42829),
-       dx = Hx(42711),
- ... (40 more removed lines; see GitHub link above)
+     var dT = NT(39531),
+       yT = NT.n(dT);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L68-L93` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L12) · [Before (L68-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L68-L93)

```diff
-       if (null !== qx) return qx;
-       const xx = document.createElement("canvas");
-       xx.classList.add("MobPreviewCanvas");
-       const Ex = new Kx.d(xx, !0, {
-         preserveDrawingBuffer: !0
-       });
-       Ex.uC = (0, Gx.e)().Op.engine.uC;
-       const Hx = new rx.c(Ex);
-       Hx.clearColor = new Bx.h(0, 0, 0, 0), Hx.ambientColor = new Bx.e(1, 1, 1);
-       const cx = new vx.e("sh", Math.PI / 2, Math.PI / 2, 1, ox.l.Zero(), Hx),
-         Tx = new fx.b("light", new ox.l(-.1, 1, -.3), Hx);
-       return Tx.diffuse = new Bx.e(1, 1, 1), Tx.specular = new Bx.e(1, 1, 1), Tx.groundColor = new Bx.e(.5, .5, .5), Hx.onBeforeCameraRenderObservable.add((() => {
-         const xx = (0, Gx.e)();
-         xx.Wp && xx.Op.YC.flushWithoutCulling()
-       })), qx = {
-         engine: Ex,
- ... (10 more removed lines; see GitHub link above)
+       return yT()('/*! For license information please see li2brt.procGen.worker.77cf93ed.worker.js.LICENSE.txt */\n(()=>{var TT={60:TT=>{const wT="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,NT=()=>wT.now(),dT=TT=>TT===1/0||(TT= … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L95-L156` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L14-L19) · [Before (L95-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L95-L156)

```diff
- 
-     function yx(xx) {
-       let Ex = Vx.get(xx);
-       return Ex || (Ex = nx.v[xx].loadModel(Ix().xx, !1).then((xx => (xx.JQ(!1), xx)), (Ex => {
-         throw Vx.delete(xx), Ex
-       })), Vx.set(xx, Ex)), Ex
-     }
- 
-     function Ux(xx) {
-       var Ex, Hx, Kx;
-       let {
-         mobType: rx,
-         variation: vx,
-         animation: Bx
-       } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ax = arguments.length > 3 ? arguments[3] : void 0;
-       const Rx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== Ex ? Ex : 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   39531: TT => {
+     TT.exports = function(TT, wT, NT, dT) {
+       var yT = self || window;
+       try {
+         try {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L158-L259` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L21-L24) · [Before (L158-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L158-L259)

```diff
-           const vx = nx.v[xx],
-             Bx = (0, Zx.m)();
-           (0, Zx.h)(vx, null === (rx = (0, bx.e)(Hx).meshMetadata.heldItemPositionParams) || void 0 === rx ? void 0 : rx.itemOffset, Bx);
-           const fx = wx.d * Bx.mp.y,
-             Tx = Bx.usesQuaternion ? Bx.quaternion : ox.e.FromEulerVector(Bx.rotation),
-             px = new cx.e(`${Ex.name}Hand`, Ix().xx);
-           px.position.bC((0, jx.c)(Bx.position, Tx, fx, vx.heldModelOffsetY())), px.rotationQuaternion = Tx, px.mp.set(Bx.mp.x, fx, Bx.mp.z), Ex.clone(`${Ex.name}Held`, px).JQ(!0);
-           const hx = (0, Gx.e)().Op.YC;
-           hx.attachTransformNode(px, Kx, hx.getNamedNode(Kx, "ArmRightMesh"))
-         }(Xx, yx, rx, gx), kx.set(gx, "aOpacity", 1);
-         const ex = null !== (Hx = (0, bx.e)(rx).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Hx ? Hx : rx;
-         Vx = new Px.b, Vx.thinInstMgr = kx, Vx.ZC = gx, Vx.nC = kx.HJ(gx, 0), Vx.modelLifeformType = ex, Vx.nodeNameAliases = null !== (Kx = null === (tx = (0, px.d)(ex)) || void 0 === tx ? void 0 : tx.nodeNameAliases) && void 0 !== Kx ? Kx : null, Vx.startAnimation(Bx, hx.e.Move … [truncated]
-       })).catch((xx => {
-         console.error(`Mob preview: could not load ${rx}`, xx)
-       })), () => {
-         qx = !0, kx.onBeforeRenderObservable.remove(Mx), null !== gx && (0, Gx.e)().Op.YC.delete(gx)
- ... (86 more removed lines; see GitHub link above)
+           try {
+             rT = new yT.Blob([TT])
+           } catch (oT) {
+             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L261-L301` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/284.js#L26-L35) · [Before (L261-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/284.js#L261-L301)

```diff
-           of xx) null !== Hx && yx(Hx).catch(Ex), tx(Ix().xx, Kx).catch(Ex)
-       }
-       place() {
-         const {
-           figures: xx,
-           shown: Ex
-         } = this.view, Hx = xx.map(((Hx, Kx) => {
-           var rx;
-           const vx = null !== (rx = this.placed[Kx]) && void 0 !== rx ? rx : null;
-           if (!Ex[Kx]) return null === vx || void 0 === vx || vx.remove(), null;
-           const Bx = (ox = (Kx + .5) / xx.length, fx = this.aspect, (.5 - ox) * Ax.f * fx);
-           var ox, fx;
-           if (null !== vx && vx.figure === Hx && vx.x === Bx) return vx;
-           null === vx || void 0 === vx || vx.remove();
-           const cx = {
-             figure: Hx,
- ... (25 more removed lines; see GitHub link above)
+           var xT = yT.URL || yT.webkitURL,
+             YT = xT.createObjectURL(rT),
+             GT = new yT[wT](YT, NT);
+           return xT.revokeObjectURL(YT), GT
+         } catch (oT) {
+           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
+         }
+       } catch (oT) {
+         if (!dT) throw Error("Inline worker is not supported");
+         return new yT[wT](dT, NT)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L14` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L12) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L14)

```diff
-   42139: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx,
-       f: () => rx
-     });
-     const Kx = "The world isn't loaded, so no blocks can be seen.",
-       rx = "The world isn't loaded, so nothing in it can be seen."
-   },
-   42146: (xx, Ex, Hx) => {
-     function Kx(xx) {
-       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
+   39625: (TT, wT, NT) => {
+     function dT(TT, wT, NT) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
+       const dT = document.createElement("canvas");
+       return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
+     }
+ 
+     function yT(TT, wT) {
+       return TT.getContext("2d", wT)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L17` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L15-L16) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L17)

```diff
-       e: () => Kx
+       b: () => yT,
+       c: () => dT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L20` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L19) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L20)

```diff
-   42086: (xx, Ex, Hx) => {
+   39877: (TT, wT, NT) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L22-L25` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L21) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L22-L25)

```diff
-       d: () => jx,
-       f: () => Gx,
-       g: () => dx,
-       j: () => Yx
+       b: () => YT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L27-L33` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L23-L26) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L27-L33)

```diff
-     var Kx = Hx(30),
-       rx = Hx(42092),
-       vx = Hx(40091),
-       Bx = Hx(42100),
-       ox = Hx(42079),
-       fx = Hx(42103),
-       cx = Hx(42115);
+     const dT = 1 << 20,
+       yT = 1 << 21,
+       rT = 1024,
+       xT = 2048;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L35-L38` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L28-L32) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L35-L38)

```diff
-     function Tx(xx) {
-       var Ex, Hx;
-       const Kx = (0, vx.i)();
-       return Kx ? null === (Ex = (0, rx.d)(Kx.api, xx[0], xx[1], xx[2])) || void 0 === Ex || null === (Hx = Ex.persisted) || void 0 === Hx ? void 0 : Hx.shared : void 0
+     function YT(TT, wT, NT) {
+       const YT = TT + dT,
+         GT = wT + rT,
+         oT = NT + dT;
+       return YT < 0 || YT >= yT || oT < 0 || oT >= yT || GT < 0 || GT >= xT ? -1 : (YT * yT + oT) * xT + GT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L41-L46` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L49) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L41-L46)

```diff
-     function px(xx) {
-       return `${xx[0]},${xx[1]},${xx[2]}`
-     }
-     const hx = new Map;
-     let Px = null,
-       Zx = 0;
+     function dT(TT) {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L48-L49` → after: `L51-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L51-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L51-L181) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L48-L49)

```diff
-     function jx() {
-       return Zx
+     function yT(TT) {}
+ 
+     function rT(TT) {}
+ 
+     function xT(TT) {}
+ 
+     function YT(TT) {}
+ 
+     function GT(TT, wT, NT) {}
+ 
+     function oT(TT) {}
+ 
+     function VT(TT) {}
+   },
+   39858: (TT, wT, NT) => {
+     NT.d(wT, {
+ ... (115 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L53-L64` → after: `L186-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L186-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L186-L209) · [Before (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L53-L64)

```diff
-       const Ex = null !== Px && Px.key === px(xx.pos) ? Px.type : null;
-       if (null === Ex) return xx;
-       let Hx = null;
-       if ("Iron" === Ex) {
-         const {
-           cachedPasskey: Ex,
-           ...Kx
-         } = Sx(xx.pos);
-         Hx = {
-           hT: null !== Ex && void 0 !== Ex ? Ex : [0, 0, 0, 0],
-           ...Kx
-         }
+       if (0 === TT) return YT;
+       const wT = new rT.c(dT.$b);
+       for (let NT = 0; NT < dT.$b; NT++) wT[NT] = TT >>> 8 * NT & 255;
+       return wT
+     }
+     class oT {
+       constructor(TT, wT) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xT(wT, {
+           ptr: () => TT.Zm(),
+           capacity: () => TT.tTT(),
+           reserve: wT => TT.uwT(wT)
+         }), this.net = new xT(wT, {
+           ptr: () => TT.GwT(),
+           capacity: () => TT.YwT(),
+           reserve: wT => TT.fwT(wT)
+         }), this.worker = new xT(wT, {
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L66-L69` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L211-L212) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L66-L69)

```diff
-       return {
-         ...xx,
-         type: Ex,
-         ironChest: Hx
+       reset(TT, wT, NT) {
+         this.input.consume(TT), this.worker.consume(wT), this.cmd.consume(NT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L73-L148` → after: `L240-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L240-L242) · [Before (L73-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L73-L148)

```diff
-     function Sx(xx) {
-       const Ex = Tx(xx),
-         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.ownerDbId,
-         Kx = function(xx) {
-           var Ex;
-           let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx(xx);
-           const Kx = px(xx),
-             rx = hx.get(Kx);
-           return rx ? rx.lastOpened < (null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.passkeyLastUpdated) && void 0 !== Ex ? Ex : 0) ? (hx.delete(Kx), null) : [...rx.hT] : null
-         }(xx, Ex);
-       return void 0 === Hx ? {
-         cachedPasskey: Kx
-       } : {
-         ownerDbId: Hx,
-         cachedPasskey: Kx
-       }
- ... (60 more removed lines; see GitHub link above)
+     function KT(TT, wT) {
+       TT.forEachWorkerOut(((NT, yT, rT) => {
+         if ((0, dT.ve)(NT)) try {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L150-L161` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L244-L247) · [Before (L150-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L150-L161)

```diff
-           let {
-             pages: Hx,
-             title: Kx,
-             published: rx
-           } = xx;
-           null === (Ex = (0, vx.i)()) || void 0 === Ex || Ex.send(ox.d.UpdateBook, (0, ox.hb)({
-             WB: Hx,
-             iB: Kx,
-             zB: rx
-           }))
-         },
-         writeNameTag(xx) {
+           null === (xT = wT.worldgen) || void 0 === xT || xT.take(NT, rT)
+         } catch (GT) {
+           TT.crash(XT, GT)
+         } else try {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L163-L175` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L249-L251) · [Before (L163-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L163-L175)

```diff
-           null === (Ex = (0, vx.i)()) || void 0 === Ex || Ex.send(ox.d.UpdateNameTag, xx)
-         },
-         setCustomLobbyBlock(xx) {
-           let {
-             pos: Ex,
-             blockName: Hx
-           } = xx;
-           const Kx = (0, vx.p)(),
-             rx = (0, vx.i)();
-           Kx && rx && rx.send(ox.d.SetCustomLobbyBlock, (0, ox.T)({
-             fT: Kx.blockIdOf(Hx),
-             oT: Ex
-           }))
+           null === (YT = wT.mesh) || void 0 === YT || YT.take(NT, yT, rT)
+         } catch (GT) {
+           TT.crash(cT, GT)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L177-L192` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L253) · [Before (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L177-L192)

```diff
-       }
-   },
-   42129: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => fx,
-       g: () => Bx,
-       k: () => ox
-     });
-     var Kx = Hx(42067),
-       rx = Hx(7143),
-       vx = Hx(40091);
- 
-     function Bx() {
-       var xx;
-       const Ex = null === (xx = (0, vx.i)()) || void 0 === xx ? void 0 : xx.api.localId;
-       return void 0 === Ex || Ex === Kx.Vc ? null : String(Ex)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L195-L202` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L257-L261) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L195-L202)

```diff
-     function ox(xx) {
-       const Ex = (0, vx.i)();
-       if (null !== Ex) return xx(Ex);
-       let Hx = null;
-       const Kx = (0, rx.x)((() => {
-         const Ex = (0, vx.i)();
-         null !== Ex && null === Hx && (Kx(), Hx = xx(Ex))
-       }));
+     function PT(TT, wT) {
+       let NT = !1;
+       const dT = () => {
+         NT = !1, wT()
+       };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L204-L205` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L263) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L204-L205)

```diff
-         var xx;
-         Kx(), null === (xx = Hx) || void 0 === xx || xx()
+         !NT && TT.cursor >= jT && (NT = !0, queueMicrotask(dT))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L209-L220` → after: `L268-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L268-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L268-L374) · [Before (L209-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L209-L220)

```diff
-     function fx(xx, Ex, Hx) {
-       return {
-         current: () => {
-           const Hx = (0, vx.i)();
-           return null === Hx ? Ex : xx(Hx)()
-         },
-         watch: Ex => ox((Kx => {
-           const rx = xx(Kx);
-           let vx = rx();
-           return Ex(vx), Hx((() => {
-             const xx = rx();
-             xx !== vx && (vx = xx, Ex(xx))
+     function zT(TT) {
+       return ET.has(TT.site) ? TT.error instanceof WebAssembly.RuntimeError || (0, yT.l)(TT.error) : !qT.has(TT.site) && TT.error instanceof Error
+     }
+     const sT = "events",
+       aT = [],
+       pT = "debugLog",
+       nT = "terrainTextures",
+       vT = "setShaderPack",
+       JT = "sunShadowTextures",
+       OT = "joinWarm",
+       CT = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       ZT = new TextDecoder;
+ ... (91 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L224-L244` → after: `L520-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L520-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L520-L535) · [Before (L224-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L224-L244)

```diff
-     }
-   },
-   42121: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => cx
-     });
-     var Kx = Hx(40091),
-       rx = Hx(42129),
-       vx = Hx(42136);
- 
-     function Bx() {
-       var xx, Ex;
-       return null !== (xx = null === (Ex = (0, Kx.i)()) || void 0 === Ex ? void 0 : Ex.itemBridgeSources) && void 0 !== xx ? xx : vx.c
-     }
- 
-     function ox(xx) {
- ... (5 more removed lines; see GitHub link above)
+       addDistanceInUse() {
+         const TT = this.callCore("addDistanceInUse", null, (TT => TT.UTT()));
+         return 0 === TT ? null : TT
+       }
+       setChunkAddDistance(TT, wT) {
+         return this.callCore("setChunkAddDistance", !1, (NT => NT.EwT(TT, wT)))
+       }
+       setGameHost(TT) {
+         return this.callCore("setGameHost", !1, (wT => (wT.CTT(TT), this.gameHost = TT, !0)))
+       }
+       setAntiCheatProbes(TT) {
+         return this.callCore("setAntiCheatProbes", !1, (wT => wT.ewT(TT)))
+       }
+       setAmbientOcclusion(TT) {
+         this.callCore("setAmbientOcclusion", void 0, (wT => {
+           wT.gwT(TT)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L247-L251` → after: `L538-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L538-L541) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L247-L251)

```diff
-     }
- 
-     function fx(xx) {
-       return {
-         watch: Ex => (0, rx.k)((Hx => Hx.itemBridgeSources.events[xx].watch(Ex)))
+       setPoseLod(TT) {
+         this.callCore("setPoseLod", void 0, (wT => {
+           wT.PwT(TT)
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L253-L284` → after: `L543-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L543-L546) · [Before (L253-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L253-L284)

```diff
-     }
-     const cx = {
-       states: {
-         inventory: ox("inventory"),
-         hotbar: ox("hotbar"),
-         crafting: ox("crafting"),
-         heldItemAim: ox("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: fx("hotbarSlotRequested"),
-         hotbarScrolled: fx("hotbarScrolled"),
-         numberKeyPressed: fx("numberKeyPressed"),
-         inventoryDropRequested: fx("inventoryDropRequested"),
-         chestToggled: fx("chestToggled"),
-         chestRefreshed: fx("chestRefreshed"),
-         inventorySynced: fx("inventorySynced"),
- ... (16 more removed lines; see GitHub link above)
+       setReleaseHiddenDayNight(TT) {
+         this.callCore("setReleaseHiddenDayNight", void 0, (wT => {
+           wT.F_(TT)
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L286-L298` → after: `L548-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L548-L551) · [Before (L286-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L286-L298)

```diff
-     }
-   },
-   42136: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => fx
-     });
-     var Kx = Hx(42139),
-       rx = Hx(40803);
- 
-     function vx(xx) {
-       return {
-         current: () => xx,
-         watch: () => () => {}
+       setDebugLog(TT, wT) {
+         this.callCore(pT, void 0, (NT => {
+           NT.dW(TT, wT)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L300-L432` → after: `L553-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L553-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L553-L736) · [Before (L300-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L300-L432)

```diff
-     }
- 
-     function Bx() {}
-     const ox = Object.freeze([0, 0, 0]),
-       fx = {
-         states: {
-           health: vx({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: vx({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
- ... (117 more removed lines; see GitHub link above)
+       takeDebugLog(TT) {
+         return this.callCore(pT, [], (wT => wT.yW(TT)))
+       }
+       setTextureLayers(TT) {
+         return this.callCore("setTextureLayers", !1, (wT => wT.swT(TT)))
+       }
+       setBlockColours(TT) {
+         let {
+           blocks: wT,
+           counts: NT,
+           values: dT
+         } = TT;
+         return this.callCore("setBlockColours", !1, (TT => TT.h_(wT, NT, dT)))
+       }
+       terrainTextureNames() {
+         return this.callCore(nT, [], (TT => TT.CwT()))
+ ... (168 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L434-L532` → after: `L738-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L738-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L738-L807) · [Before (L434-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L434-L532)

```diff
-         },
-         commands: {
-           selectHotbarSlot: Bx,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: Bx,
-           setInventoryOpen: Bx,
-           changeIronChestPasskey: Bx,
-           dragReplayCamera: Bx,
-           applyTemporaryThirdPerson: Bx,
-           holdEmoteWheel: Bx,
-           recordFlyingMiddleText: Bx,
-           focusCrafting: Bx,
-           craftRecipe: () => ({
- ... (83 more removed lines; see GitHub link above)
+           VT = TT + (0, dT.He)(GT)
+         }
+         return rT
+       }
+       takeSends(TT) {
+         this.atSendsStop = !0;
+         try {
+           TT()
+         } catch (wT) {
+           this.crashOn(LT, wT)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(TT) {
+ ... (54 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L536` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L855) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L536)

```diff
-   42071: (xx, Ex, Hx) => {
+   39884: (TT, wT, NT) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L540-L542` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L858) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L540-L542)

```diff
-       g: () => Qx,
-       j: () => tx,
-       k: () => ax
+       h: () => rT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L544-L556` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L860) · [Before (L544-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L544-L556)

```diff
-     var Kx = Hx(42141),
-       rx = Hx(444),
-       vx = Hx(2460),
-       Bx = Hx(2472),
-       ox = Hx(5728),
-       fx = Hx(40808),
-       cx = Hx(1646),
-       Tx = Hx(40091),
-       px = Hx(7166),
-       hx = Hx(3998),
-       Px = Hx(42079),
-       Zx = Hx(42086),
-       jx = Hx(42121);
+     var dT = NT(7086);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L560-L574` → after: `L864-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L864-L871) · [Before (L560-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L560-L574)

```diff
-       const Ex = new Map,
-         Hx = Hx => {
-           if ("string" !== typeof Hx) return;
-           let Kx = Ex.get(Hx);
-           return void 0 === Kx && (Kx = xx(Hx), void 0 !== Kx && Ex.set(Hx, Kx)), Kx
-         };
-       return new Proxy({}, {
-         get: (xx, Ex) => Hx(Ex),
-         has: (xx, Ex) => void 0 !== Hx(Ex)
-       })
-     }
- 
-     function dx(xx) {
-       const Ex = (0, ox.b)(xx);
-       return void 0 !== Ex && (0, ox.c)(Ex) === xx
+       yT = {
+         scanned: !1
+       };
+       try {
+         return TT()
+       } finally {
+         yT = null
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L598` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L875-L878) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L598)

```diff
-       return Boolean(vx.d.get("useInventory") && vx.d.get("useFullInventory"))
+       const TT = yT;
+       if (null === TT) return (0, dT.e)();
+       const wT = (0, dT.e)(!TT.scanned);
+       return TT.scanned = !0, wT
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L600` → after: `L880-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L880-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L880-L884) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L600)

```diff
-     let Rx = null;
+   },
+   39995: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => dT
+     });
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L602-L717` → after: `L886-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L886-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L886-L889) · [Before (L602-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L602-L717)

```diff
-         inventory: function() {
-           const xx = jx.c.states.inventory;
-           let Ex = null;
-           const Hx = xx => {
-             var Hx;
-             return null === xx.chest ? xx : ((null === (Hx = Ex) || void 0 === Hx ? void 0 : Hx.from) === xx && Ex.chestVersion === (0, Zx.d)() || (Ex = {
-               from: xx,
-               chestVersion: (0, Zx.d)(),
-               view: {
-                 ...xx,
-                 chest: (0, Zx.j)(xx.chest)
-               }
-             }), Ex.view)
-           };
-           return {
-             current: () => Hx(xx.current()),
- ... (100 more removed lines; see GitHub link above)
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L719` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L891) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L719)

```diff
-   40052: (xx, Ex, Hx) => {
+   39940: (TT, wT, NT) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L722-L726` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L895) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L722-L726)

```diff
-       g: () => Tx,
-       i: () => Bx,
-       j: () => rx,
-       k: () => ox,
-       o: () => cx
+       d: () => xT
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L728-L742` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L897-L898) · [Before (L728-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L728-L742)

```diff
-     class Kx extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function rx(xx) {
-       return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
-     }
-     const vx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Bx(xx) {
-       var Ex;
-       return xx instanceof WebAssembly.RuntimeError || xx instanceof Kx || rx(xx) && vx.test(null !== (Ex = xx.stack) && void 0 !== Ex ? Ex : "")
-     }
+     var dT = NT(5391),
+       yT = NT(5383);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L745-L750` → after: `L901-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L901-L914) · [Before (L745-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L745-L750)

```diff
-       if (Bx(xx)) throw xx;
-       console.error(Ex, xx)
-     }
- 
-     function fx(xx, Ex, Hx, rx, vx) {
-       if (Ex % rx !== 0 || Ex + Hx > xx.byteLength) throw new Kx(`${vx}: ${Hx} bytes at ${Ex}, ${rx}-aligned, outside ${xx.byteLength} bytes of memory`)
+       if (void 0 === TT.builtIn) return function(TT, wT) {
+         const NT = TT.filter((TT => (0, dT.l)([TT], wT))),
+           yT = TT => NT.some((wT => wT[TT]));
+         return {
+           sceneDepth: yT("sceneDepth"),
+           sunShadow: yT("sunShadow"),
+           airShadow: yT("airShadow")
+         }
+       }(TT.variants, wT);
+       return {
+         sceneDepth: (0, yT.h)(wT) && yT.b[TT.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L753-L754` → after: `L917-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L917-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L917-L920) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L753-L754)

```diff
-     function cx(xx, Ex, Hx, Kx, rx) {
-       return 0 === Hx ? null : (fx(Ex, Hx, Kx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, rx), new xx(Ex, Hx, Kx))
+     function xT(TT, wT) {
+       return wT && function(TT) {
+         return YT.test(TT)
+       }(TT) ? `${TT}_spot` : TT
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L757-L758` → after: `L924-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L924-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L924-L928) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L757-L758)

```diff
-     function Tx(xx, Ex, Hx, Kx, rx) {
-       return 0 === Ex ? null : (fx(xx, Ex, Hx, Kx, rx), new DataView(xx, Ex, Hx))
+     function GT(TT) {
+       if (void 0 === TT.builtIn) return "compiled";
+       const wT = TT.plantless ? "builtin_plantless" : "builtin",
+         NT = (0, yT.f)(TT.builtIn);
+       return 0 === NT ? wT : `${wT}_levers${NT}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L761` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L931) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L761)

```diff
-   40091: (xx, Ex, Hx) => {
+   39548: (TT, wT, NT) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L763-L771` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L933-L935) · [Before (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L763-L771)

```diff
-       e: () => Kx,
-       g: () => Sx,
-       i: () => jx,
-       j: () => Yx,
-       l: () => hx,
-       m: () => Px,
-       p: () => Tx,
-       r: () => px,
-       v: () => Zx
+       b: () => YT,
+       c: () => rT,
+       f: () => oT
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L773-L796` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L937-L938) · [Before (L773-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L773-L796)

```diff
-     class Kx extends Error {
-       constructor(xx) {
-         super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
-           cause: xx
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
-       }
-     }
-     let rx = null,
-       vx = null,
-       Bx = null;
-     const ox = [];
-     let fx = null;
- 
-     function cx(xx, Ex) {
-       try {
-         xx(Ex)
- ... (8 more removed lines; see GitHub link above)
+     var dT = NT(13);
+     const yT = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L799` → after: `L941-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L941-L943) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L799)

```diff
-       null === fx ? ox.push(xx) : cx(xx, fx)
+       if (TT instanceof WebAssembly.RuntimeError) return !0;
+       const wT = TT instanceof Error ? TT.stack : void 0;
+       return "string" === typeof wT && yT.test(wT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L803-L816` → after: `L948-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L948-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L948-L955) · [Before (L803-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L803-L816)

```diff
-       return rx ??= Promise.all([Hx.e(97), Hx.e(132), Hx.e(196), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(279), Hx.e(313), Hx.e(125), Hx.e(314), Hx.e(118), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(122), Hx.e(204), Hx.e(296), Hx.e(153), Hx.e(315), Hx.e(79)]).then((() => Hx(443 … [truncated]
-         Ex.loadAudio(xx), fx = Ex;
-         for (const xx of ox.splice(0)) cx(xx, Ex);
-         return Ex
-       })).catch((xx => {
-         throw rx = null, xx
-       })), rx
-     }
-     async function Px(xx, Ex) {
-       try {
-         const Hx = await hx(xx);
-         await Hx.loadClientGame(Ex)
-       } catch (Hx) {
-         throw new Kx(Hx)
+       var wT;
+       let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(TT instanceof Error) || !xT.test(TT.message)) return {};
+       if (!("detached" in NT)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, dT.S)(null === (wT = (0, dT.I)(NT, "detached")) || void 0 === wT ? void 0 : wT.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L820-L823` → after: `L960-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L960-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/285.js#L960-L970) · [Before (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/285.js#L820-L823)

```diff
-     function Zx(xx, Ex) {
-       vx = {
-         running: xx,
-         shell: Ex
+     function oT(TT) {
+       let wT = "[object Object]";
+       try {
+         wT = String(TT)
+       } catch {}
+       if ("[object Object]" !== wT) return wT;
+       try {
+         var NT, dT;
+         return null !== (NT = null === (dT = JSON.stringify(TT)) || void 0 === dT ? void 0 : dT.slice(0, GT)) && void 0 !== NT ? NT : wT
+       } catch {
+         return wT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   40192: (xx, Ex, Hx) => {
+   39569: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/286.js#L6)

```diff
-       default: () => nx
+       ITEM_FILES_WITHOUT_SPRITE: () => YT,
+       ITEM_SPRITES: () => rT,
+       ITEM_SPRITES_WITHOUT_FILE: () => xT,
+       ITEM_SPRITE_RUNS: () => yT,
+       MAX_SPRITE_ITEM_ID: () => dT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L520` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L16) · [Before (L8-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L520)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(76),
-       Bx = Hx(1857),
-       ox = Hx(1293),
-       fx = Hx(139),
-       cx = Hx(1391),
-       Tx = Hx(2457),
-       px = Hx(1772),
-       hx = Hx(1845),
-       Px = Hx(6036),
-       Zx = Hx(1700),
-       jx = Hx(5980),
-       Yx = Hx(1482);
-     const Sx = 2;
- 
- ... (497 more removed lines; see GitHub link above)
+     const dT = 10397,
+       yT = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       rT = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       xT = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       YT = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L207) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   40215: (xx, Ex, Hx) => {
+   39615: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       rasterNametag: () => xT
+     });
+     var dT = NT(39617),
+       yT = NT(39620),
+       rT = NT(39695);
+     async function xT(TT) {
+       var wT;
+       await rT.i.load();
+       const NT = {
+           name: TT.name,
+           info: null,
+           colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
+           ranks: TT.ranks,
+           effects: [],
+ ... (188 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/287.js#L209-L210) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/287.js#L6)

```diff
-       e: () => Sx
+       c: () => dT,
+       f: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L176` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/287.js#L212-L213) · [Before (L8-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L176)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40217),
-       ox = Hx(4199),
-       fx = Hx(4202);
-     const cx = new Map([
-       [fx.eb, () => Hx.e(325).then((() => Hx(53031))).then((xx => xx.default))]
-     ]);
-     var Tx = Hx(1700),
-       px = Hx(1482);
-     const hx = new Map;
- 
-     function Px(xx) {
-       var Ex;
-       const [Hx, rx] = (0, Kx.useState)(null);
- ... (153 more removed lines; see GitHub link above)
+     const dT = 4e5,
+       yT = 2;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L179-L453` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/287.js#L216-L218) · [Before (L179-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/287.js#L179-L453)

```diff
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const vx = xx(ox[Ex], {
-         game: Bx(xx, Hx),
-         minutes: Kx.m
-       });
-       return null === rx ? vx : xx("achievements:countsInWithMaxPerMinute", {
-         where: vx,
-         max: rx
-       })
-     }
- 
-     function cx(xx, Ex, Hx, vx) {
-       const ox = vx.filter((xx => {
-         var Ex;
-         return (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === Hx
-       })).length;
- ... (259 more removed lines; see GitHub link above)
+       let [rT, xT] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [TT, wT], YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT, GT = Math.min(Number.isFinite(NT) && NT > 0 ? NT : 1, yT);
+       const oT = Math.max(0, rT, TT) * Math.max(0, xT, wT) * GT * GT;
+       return oT > YT && (GT *= Math.sqrt(YT / oT)), [Math.max(1, Math.floor(Math.max(0, TT) * GT)), Math.max(1, Math.floor(Math.max(0, wT) * GT))]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   40221: (xx, Ex, Hx) => {
+   42130: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L6-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L97) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L6)

```diff
-       b: () => Tx,
+       d: () => xT,
+       h: () => rT
+     });
+     var dT = NT(2859),
+       yT = NT(741);
+ 
+     function rT(TT, wT) {
+       return null !== TT.gameSource && (0, dT.j)(wT, TT.gameSource)
+     }
+ 
+     function xT(TT, wT) {
+       if (null === TT.gameSource || "" === TT.gameSource || null === wT) return !0;
+       const NT = (0, yT.l)(wT) ? (0, yT.s)(wT) : null;
+       return null !== NT && rT(TT, NT)
+     }
+   },
+ ... (76 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L99-L101) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L8)

```diff
-       g: () => px
+       h: () => hT,
+       l: () => mT,
+       m: () => RT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10` → after: `L103-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L103-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L103-L128) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L10)

```diff
-     var Kx = Hx(4202);
+     var dT = NT(39954),
+       yT = NT(39950),
+       rT = NT(42076),
+       xT = NT(42081);
+     const YT = 396,
+       GT = 1,
+       oT = 2,
+       VT = 3,
+       hT = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13` → after: `L131-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L131-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L131-L146) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L13)

```diff
-       return Number.isInteger(xx) && xx > 0 && xx <= Kx.q
+       const wT = (0, dT.q)();
+       wT.catch((() => {}));
+       let yT = null;
+       return {
+         glbUrl: TT,
+         lifeformAtlasUrl: async TT => (await wT).lifeformAtlasUrl(TT),
+         armourAtlasUrl: async () => (await NT.e(10).then((() => NT(37636)))).armourAtlasUrl,
+         capeUrl: async TT => (await wT).capeUrl(TT),
+         attachmentImageUrl: async TT => (await wT).attachmentImageUrl(TT),
+         blockImageUrl: async TT => (await wT).blockImageUrl(TT),
+         groupAtlasUrl: async TT => (await wT).groupAtlasUrl(TT),
+         particleTextureUrl: async TT => (await wT).particleTextureUrl(TT),
+         particleItemUrl: async TT => (yT ??= NT.e(50).then((() => NT(54453))).catch((TT => {
+           throw yT = null, TT
+         })), (await yT).particleItemUrl(TT))
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15-L18` → after: `L148-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L148-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L148-L305) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L15-L18)

```diff
- 
-     function vx(xx, Ex, Hx, vx) {
-       const fx = (0, Kx.ob)(Ex);
-       return void 0 === Ex.reward || vx && rx(Ex.reward) || fx.push(`reward must be an integer 1-${Kx.q}, in a set with a reward`), (0, Kx.jb)(xx) || fx.push(`id must match ${Kx.h} and not be a prototype key`), Ex.progress && (Object.hasOwn(Hx, Ex.progress.counter) || fx.push(`pr … [truncated]
+     class ST {
+       constructor(TT, wT) {
+         var NT, YT, GT, oT, VT;
+         let hT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = TT, this.onFailure = wT, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+         const mT = null !== (NT = hT.pace) && void 0 !== NT ? NT : yT.g,
+           WT = null !== (YT = hT.load) && void 0 !== YT ? YT : (TT, wT, NT) => (0, xT.f)(this, TT, hT.fetchImage, wT, NT);
+         this.load = (TT, wT, NT) => mT((() => WT(TT, wT, NT))), this.release = null !== (GT = hT.release) && void 0 !== GT ? GT : TT => {
+           (0, xT.o)(this, TT)
+         }, this.fetchFile = null !== (oT = hT.fetchFile) && void 0 !== oT ? oT : TT => (0, dT.k)(TT), this.greyscaleArmour = null !== (VT = hT.greyscaleArmour) && void 0 !== VT ? VT : rT.e
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+ ... (142 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L23` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L309-L314) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L23)

```diff
-       return void 0 === xx || /(Z|[+-]\d\d:\d\d)$/.test(xx) && !Number.isNaN(Date.parse(xx))
+       let {
+         kind: wT,
+         index: NT,
+         word: dT
+       } = TT;
+       return `${wT}:${NT}:${dT}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L27-L29` → after: `L318-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L318-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L318-L342) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L27-L29)

```diff
-       return void 0 === Ex || void 0 !== xx.retiresAt && Date.parse(xx.retiresAt) <= Date.parse(Ex) ? xx : {
-         ...xx,
-         retiresAt: Ex
+       if (null === TT) throw new xT.b("fetch", `no URL for image ${AT(wT)}`, {
+         cause: null
+       });
+       return TT
+     }
+ 
+     function MT(TT, wT, NT) {
+       var dT, yT, rT;
+       const xT = new Uint8Array(16),
+         YT = new DataView(xT.buffer);
+       return YT.setUint8(0, TT.kind), YT.setUint8(1, TT.index), YT.setUint8(2, wT), YT.setUint32(4, TT.word, !0), YT.setUint32(8, null !== (dT = null === NT || void 0 === NT ? void 0 : NT.id) && void 0 !== dT ? dT : 0, !0), YT.setUint16(12, Math.min(null !== (yT = null === NT ||  … [truncated]
+     }
+     const uT = 1179937895,
+       fT = 1313821514,
+       kT = 5130562;
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L32-L70` → after: `L357-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L357-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L357-L391) · [Before (L32-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L32-L70)

```diff
-     const cx = function(xx) {
-         var Ex, Hx, cx, Tx, px;
-         const hx = null !== (Ex = xx.counters) && void 0 !== Ex ? Ex : {},
-           Px = function(xx) {
-             const Ex = [],
-               Hx = xx.scope === Kx.eb;
-             (0, Kx.jb)(xx.scope) || Ex.push(`scope must match ${Kx.h} and not be a prototype key`), Hx !== (xx.games === Kx.w) ? Ex.push(`games is "${Kx.w}" exactly for the ${Kx.eb} set`) : 0 === xx.games.length && Ex.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: rx = null
-             } = xx;
-             null === rx || Number.isInteger(rx) && rx > 0 || Ex.push("seedVersion must be a positive integer");
-             for (const vx in xx.counters) {
-               (0, Kx.jb)(vx) || Ex.push(`counter ${vx} must match ${Kx.h} and not be a prototype key`);
-               const {
-                 kind: rx = "sum",
-                 mirrorsStat: Bx,
- ... (23 more removed lines; see GitHub link above)
+   },
+   42119: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => VT,
+       f: () => rT,
+       g: () => hT,
+       i: () => xT
+     });
+     var dT = NT(42070),
+       yT = NT(39954);
+     const rT = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L72-L74` → after: `L393-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L393-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L393-L404) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L72-L74)

```diff
-         if (Px.length > 0) {
-           const Ex = `Invalid achievement set "${xx.scope}":\n${Px.join("\n")}`;
-           0, console.error(Ex)
+       }
+       setFollower(TT) {
+         this.follower = TT, this.startFollower()
+       }
+       wanted() {
+         this.isWanted = !0;
+         for (const TT of [...this.wantedListeners]) TT();
+         this.startFollower()
+       }
+       onWanted(TT) {
+         return this.wantedListeners.add(TT), () => {
+           this.wantedListeners.delete(TT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L76-L85` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L406-L409) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L76-L85)

```diff
-         return {
-           scope: xx.scope,
-           games: xx.games,
-           earnIn: null !== (cx = xx.earnIn) && void 0 !== cx ? cx : "publicLobbies",
-           seedVersion: null !== (Tx = xx.seedVersion) && void 0 !== Tx ? Tx : null,
-           killsPerVictim: null !== (px = xx.killsPerVictim) && void 0 !== px ? px : 3,
-           reward: jx,
-           launchedAt: xx.launchedAt,
-           counters: hx,
-           achievements: Sx
+       }
+       onChange(TT) {
+         return this.listeners.add(TT), () => {
+           this.listeners.delete(TT)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L87-L151` → after: `L411-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L411-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L411-L430) · [Before (L87-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L87-L151)

```diff
-       }({
-         scope: Kx.eb,
-         games: Kx.w,
-         launchedAt: "2026-11-12",
-         seedVersion: 3,
-         counters: {
-           games_played: {
-             maxPerMinute: 5,
-             publicOnly: !0
-           },
-           wins: {
-             maxPerMinute: 5,
-             counts: "matchResults"
-           },
-           losses: {
-             maxPerMinute: 5,
- ... (49 more removed lines; see GitHub link above)
+       }
+       startFollower() {
+         const TT = this.follower;
+         this.isWanted && null !== TT && (this.follower = null, TT((() => {
+           this.follower = TT
+         })))
+       }
+       change(TT) {
+         const wT = this.current;
+         if (TT(), this.current !== wT)
+           for (const NT of this.listeners) NT()
+       }
+     };
+ 
+     function xT(TT, wT) {
+       return {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L153-L683` → after: `L432-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L432-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L432-L477) · [Before (L153-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L153-L683)

```diff
-         achievements: {
-           welcome: {
-             title: "Welcome to Bloxd",
-             description: "Join your first game",
-             category: "general"
-           },
-           games_10: {
-             title: "Regular",
-             description: "Play 10 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 10
-             }
-           },
-           games_25: {
- ... (515 more removed lines; see GitHub link above)
+         lifeformAtlasUrl: NT => GT(wT(), (TT => TT.LIFEFORM_ATLAS_PATHS[NT]), (() => TT.lifeformAtlasUrl(NT))),
+         groupAtlasUrl: NT => GT(wT(), (TT => TT.GROUP_ATLAS_PATHS[NT]), (() => TT.groupAtlasUrl(NT))),
+         particleItemUrl: dT => oT(wT(), (async () => {
+           const TT = await NT.e(50).then((() => NT(54453))).catch((() => null));
+           return (null === TT || void 0 === TT ? void 0 : TT.particleItemSprite(dT)) || null
+         }), (() => TT.particleItemUrl(dT))),
+         blockImageUrl: NT => oT(wT(), (async () => {
+           var TT, wT;
+           return null !== (TT = null === (wT = await YT()) || void 0 === wT ? void 0 : wT.blockImageName(NT)) && void 0 !== TT ? TT : null
+         }), (() => TT.blockImageUrl(NT)))
+       }
+     }
+ 
+     function YT() {
+       return (0, yT.q)().catch((() => null))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L685-L689` → after: `L479-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L479-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L479-L508) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L685-L689)

```diff
-       }),
-       Tx = [{
-         set: cx
-       }],
-       px = Tx.map((xx => {
+       }))
+     }
+   },
+   42016: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => dT,
+       e: () => YT,
+       h: () => yT,
+       i: () => rT
+     });
+     const dT = 1e3;
+ 
+     function yT() {
+       GT((() => {
+         window.location.reload()
+       }))
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L691` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L510) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L691)

```diff
-           set: Ex
+           currentUrl: NT
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L693-L694` → after: `L512-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L512-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L512-L516) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L693-L694)

```diff
-         return Ex.scope
-       }));
+         xT((() => NT.mergeSearchParamsInto(TT)))
+       }), (() => {
+         xT((() => TT))
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L696-L700` → after: `L518-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L518-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L518-L531) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L696-L700)

```diff
-     function hx(xx, Ex) {
-       var Hx;
-       let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const rx = null === (Hx = Tx.find((Ex => Ex.set.scope === xx))) || void 0 === Hx ? void 0 : Hx.set;
-       return void 0 !== rx && Object.hasOwn("achievement" === Kx ? rx.achievements : rx.counters, Ex)
+     function GT(TT) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => NT(2230))).then((wT => {
+         let {
+           prepareForUnloadWithoutConfirmation: NT
+         } = wT;
+         try {
+           NT()
+         } catch (dT) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", dT), window.onbeforeunload = null
+         }
+         TT()
+       }), (() => {
+         window.onbeforeunload = null, TT()
+       })) : TT()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L703` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L534) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L703)

```diff
-   40244: (xx, Ex, Hx) => {
+   39583: (TT, wT, NT) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L707` → after: `L538-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L538-L544) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L707)

```diff
-       i: () => px
+       g: () => RT,
+       j: () => BT,
+       l: () => WT,
+       p: () => MT,
+       s: () => ST,
+       u: () => AT,
+       y: () => FT
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L709-L720` → after: `L546-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L546-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L546-L574) · [Before (L709-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L709-L720)

```diff
-     var Kx = Hx(37593);
-     const rx = !1,
-       vx = 12e3,
-       Bx = 101,
-       ox = Kx.c,
-       fx = (() => {
-         const xx = (vx / 1e3) ** (1 / (Bx - 2)),
-           Ex = 1e3 / ox,
-           Hx = [0, 0];
-         for (let Kx = 2; Kx <= Bx; Kx++) Hx.push(Hx[Kx - 1] + Math.round(Ex * xx ** (Kx - 2)) * ox);
-         return Hx
-       })();
+     var dT = NT(6667);
+     const yT = 30,
+       rT = 4;
+     let xT = 0,
+       YT = [],
+       GT = !1,
+       oT = !1,
+       VT = Number.NEGATIVE_INFINITY,
+       hT = [];
+ 
+     function mT() {
+       0 === xT && (GT = !1, oT = !1), xT++;
+       let TT = !1;
+       return () => {
+         TT || (TT = !0, xT--)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L723` → after: `L577-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L577-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L577-L581) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L723)

```diff
-       return xx < Bx ? fx[xx + 1] - fx[xx] : vx
+       TT && (oT = !0)
+     }
+ 
+     function FT() {
+       return oT
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L727` → after: `L585-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L585-L589) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L727)

```diff
-       return xx <= Bx ? fx[Math.max(xx, 1)] : fx[Bx] + (xx - Bx) * vx
+       GT = TT
+     }
+ 
+     function ST() {
+       return xT > 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L731-L760` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L593-L594) · [Before (L731-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L731-L760)

```diff
-       let Ex;
-       if (xx >= fx[Bx]) Ex = Bx + Math.floor((xx - fx[Bx]) / vx);
-       else
-         for (Ex = 1; fx[Ex + 1] <= xx;) Ex++;
-       return {
-         level: Ex,
-         xpIntoLevel: xx - Tx(Ex),
-         xpForNextLevel: cx(Ex)
-       }
-     }
-     const hx = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return (0, dT.c)(TT), !(xT + YT.length > 0 && (GT || TT - VT < 1e3 / Math.min(xT > 0 ? yT : 1 / 0, ...YT.map((TT => TT.fps))) - rT)) && (VT = TT, !0)
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L763-L769` → after: `L597-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L597-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L597-L610) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L763-L769)

```diff
-       return Px[function(xx) {
-         var Ex;
-         return (null !== (Ex = hx.findLast((Ex => {
-           let [, Hx] = Ex;
-           return xx >= Hx
-         }))) && void 0 !== Ex ? Ex : hx[0])[0]
-       }(xx)]
+       return hT.push(TT), () => {
+         hT = hT.filter((wT => wT !== TT))
+       }
+     }
+ 
+     function MT() {
+       if (0 === hT.length) return;
+       const TT = hT;
+       hT = [];
+       for (const NT of TT) try {
+         NT()
+       } catch (wT) {
+         console.warn("[bloxd-previews] an after-draw callback threw", wT)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L772` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L613) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L772)

```diff
-   40228: (xx, Ex, Hx) => {
+   42025: (TT, wT, NT) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L774` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L615-L616) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L774)

```diff
-       e: () => fx,
+       b: () => fT,
+       d: () => mT,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L778` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L620) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L778)

```diff
-       p: () => Px
+       n: () => kT
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L780-L789` → after: `L622-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L622-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L622-L630) · [Before (L780-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L780-L789)

```diff
-     var Kx = Hx(142),
-       rx = Hx(4199),
-       vx = Hx(4202),
-       Bx = Hx(4196);
-     const ox = 3,
-       fx = 64,
-       cx = 20,
-       Tx = 64,
-       px = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+     var dT = NT(854),
+       yT = NT(26),
+       rT = NT(32),
+       xT = NT(5499),
+       YT = NT(1553),
+       GT = NT(37266),
+       oT = NT(955),
+       VT = NT(120),
+       hT = NT(846);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L792-L804` → after: `L633-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L633-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L633-L656) · [Before (L792-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L792-L804)

```diff
-       return {
-         unlocks: (0, Kx.f)(),
-         claims: (0, Kx.f)(),
-         counters: (0, Kx.f)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, Kx.f)(),
-         companions: (0, Kx.f)(),
-         announcedOutOfGame: [],
-         schema: px,
-         unknownFields: (0, Kx.f)()
+       var TT;
+       const wT = (0, xT.E)(),
+         NT = function(TT, wT) {
+           return {
+             sampleCount: TT.antiAliasing ? 4 : 1,
+             n: (0, xT.t)(TT.pixelScale, wT),
+             pixelated: (0, xT.r)(TT.pixelSmoothing)
+           }
+         }(yT.b.get("clientEscMenuOptions"), wT);
+       return NT.sampleCount > 1 && (0, GT.b)() && (NT.sampleCount = 1), NT.n = null !== (TT = (0, GT.p)()) && void 0 !== TT ? TT : NT.n, dT.i.includes((0, VT.getSoftwareRenderer)()) && (NT.sampleCount = 1, NT.n = Math.max(NT.n, (0, xT.t)(hT.p.pixelScale, wT))), NT
+     }
+     let WT = null,
+       BT = null;
+     const FT = new Set;
+     let RT = null;
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L809-L814` → after: `L662-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L662-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L662-L692) · [Before (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L809-L814)

```diff
-       const Ex = new Set(xx.filter((xx => {
-           var Ex;
-           return "string" === typeof xx && (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === vx.eb
-         }))),
-         Hx = Bx.c.filter((xx => Ex.has(xx)));
-       return [...new Set([...Hx, ...Ex])].slice(0, Tx)
+       const wT = (0, xT.k)(),
+         [NT, dT] = AT().size(wT);
+       return (0, xT.i)(NT, dT, wT, TT.n)
+     }
+ 
+     function MT(TT) {
+       var wT, NT, dT, yT;
+       const rT = (0, xT.k)(),
+         [GT, oT] = AT().size(rT);
+       if (GT <= 0 || oT <= 0) return null;
+       const VT = (0, xT.i)(GT, oT, rT, mT().n);
+       return (0, xT.h)(TT, VT), TT.style.left = `${null!==(wT=null===(NT=RT)||void 0===NT?void 0:NT.rect.left)&&void 0!==wT?wT:0}px`, TT.style.top = `${null!==(dT=null===(yT=RT)||void 0===yT?void 0:yT.rect.top)&&void 0!==dT?dT:0}px`, (0, YT.lb)(TT.style, RT), VT
+     }
+ 
+     function uT(TT) {
+       RT = TT, AT(), (0, YT.db)(BT.style, TT, ""), ST()
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L817` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L695) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L817)

```diff
-   40217: (xx, Ex, Hx) => {
+   42128: (TT, wT, NT) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L819-L820` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L697) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L819-L820)

```diff
-       b: () => Bx,
-       c: () => ox
+       e: () => rT
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L822-L825` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L699-L701) · [Before (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L822-L825)

```diff
-     var Kx = Hx(4199),
-       rx = Hx(4202),
-       vx = Hx(40221);
-     class Bx {
+     var dT = NT(42130),
+       yT = NT(42119);
+     const rT = new class {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L827-L841` → after: `L703-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L703-L705) · [Before (L827-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L827-L841)

```diff
-         this.sets = xx, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const Ex = xx.filter((xx => xx.games === rx.w));
-         if (1 !== Ex.length) throw new Error(`Expected one global achievement set, got ${Ex.length}`);
-         this.globalSet = Ex[0];
-         for (const Hx of xx) this.add(Hx);
-         for (const Hx of this.setsByGame.values()) Hx.sort(((xx, Ex) => xx.games.length - Ex.games.length))
-       }
-       add(xx) {
-         if (this.setByScope.has(xx.scope) || (0, Kx.g)(xx.scope)) throw new Error(`Achievement set scope ${xx.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(xx.scope, xx), xx.games !== rx.w)
-           for (const Hx of xx.games) {
-             var Ex;
-             const Kx = null !== (Ex = this.setsByGame.get(Hx)) && void 0 !== Ex ? Ex : [];
-             Kx.push(xx), this.setsByGame.set(Hx, Kx)
-           }
+         this.pack = TT, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, TT.onWanted((() => {
+           this.release()
+         }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L843-L845` → after: `L707-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L707-L712) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L843-L845)

```diff
-       getAchievementSet(xx) {
-         var Ex;
-         return null !== (Ex = this.setByScope.get(xx)) && void 0 !== Ex ? Ex : null
+       setGame(TT) {
+         if (void 0 === TT && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const wT = this.inGame();
+         if (this.game = TT, this.update(), this.inGame() !== wT)
+           for (const NT of this.gameListeners) NT()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L847-L849` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L714-L715) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L847-L849)

```diff
-       getAchievementSetsForGame(xx) {
-         var Ex;
-         return null !== (Ex = this.setsByGame.get(xx)) && void 0 !== Ex ? Ex : []
+       inGame() {
+         return void 0 !== this.game
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L851-L853` → after: `L717-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L717-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L717-L720) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L851-L853)

```diff
-       getModeKey(xx) {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = this.getAchievementSetsForGame(xx)[0]) || void 0 === Hx ? void 0 : Hx.scope) && void 0 !== Ex ? Ex : xx
+       onGameChange(TT) {
+         return this.gameListeners.add(TT), () => {
+           this.gameListeners.delete(TT)
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L855-L858` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L722-L725) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L855-L858)

```diff
-       getDefinition(xx) {
-         const Ex = (0, Kx.i)(xx),
-           Hx = Ex && this.getAchievementSet(Ex.scope);
-         return Hx && Object.hasOwn(Hx.achievements, Ex.name) ? Hx.achievements[Ex.name] : null
+       unwantedLeave(TT) {
+         TT && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L860-L863` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L727-L728) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L860-L863)

```diff
-       getReward(xx) {
-         const Ex = (0, Kx.i)(xx),
-           Hx = Ex && this.getAchievementSet(Ex.scope);
-         return Hx ? (0, rx.V)(Hx, Ex.name) : null
+       rejoinHold() {
+         return this.hold
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L865-L869` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L730-L731) · [Before (L865-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L865-L869)

```diff
-       isClaimableIn(xx, Ex) {
-         var Hx;
-         if (null === this.getReward(xx)) return !0;
-         const rx = null === (Hx = (0, Kx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
-         return void 0 !== rx && Ex.includes(rx)
+       releaseHold(TT) {
+         null !== TT && TT === this.hold && this.release()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L871-L872` → after: `L733-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L733-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L733-L767) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L871-L872)

```diff
-       getKnownKeys(xx) {
-         return xx.filter((xx => null !== this.getDefinition(xx)))
+       release() {
+         if (null === this.hold) return;
+         const TT = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, TT && this.setGame(void 0)
+       }
+       setSettled(TT) {
+         this.settle = TT, this.update()
+       }
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, dT.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       }
+     }(yT.f)
+   },
+   42081: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => oT,
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L875-L878` → after: `L770-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L770-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L770-L821) · [Before (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L875-L878)

```diff
-     const ox = new Bx(vx.b.map((xx => {
-       let {
-         set: Ex
-       } = xx;
+     async function VT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.L,
+         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return BT(await hT(TT, wT), "string" === typeof TT ? TT : null, NT)
+     }
+     async function hT(TT, wT) {
+       if ("string" !== typeof TT) return TT;
+       try {
+         return await wT(TT)
+       } catch (NT) {
+         throw new oT("fetch", TT, {
+           cause: NT
+         })
+       }
+     }
+     let mT = null;
+ ... (36 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L880` → after: `L823-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L823-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/288.js#L823-L952) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/288.js#L880)

```diff
-     })).sort(((xx, Ex) => Number(Ex.games === rx.w) - Number(xx.games === rx.w) || (xx.scope < Ex.scope ? -1 : xx.scope > Ex.scope ? 1 : 0))))
+     }
+     let FT = null;
+     const RT = new Map;
+     let ST = 1;
+     const AT = new Map,
+       DT = new Map,
+       MT = new Map;
+     let uT = null;
+ 
+     function fT(TT) {
+       var wT;
+       if (FT = TT, null !== TT) {
+         null === (wT = TT.BTT) || void 0 === wT || wT.call(TT, UT);
+         for (const [wT, NT] of RT) kT(TT, wT, NT);
+         RT.clear()
+       }
+ ... (114 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L10)

```diff
-   40270: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Tx,
-       e: () => ox,
-       g: () => cx,
-       i: () => fx,
-       k: () => Gx
+   39615: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       rasterNametag: () => xT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L12-L179` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L33) · [Before (L12-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/289.js#L12-L179)

```diff
-     var Kx = Hx(738),
-       rx = Hx(2199),
-       vx = Hx(7158);
-     class Bx {
-       constructor(xx, Ex) {
-         this.width = xx, this.capacity = Ex, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Ex)
-       }
-       push(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Hx = this.data,
-           Kx = this.next * this.width;
-         for (let rx = 0; rx < this.width; rx++) Hx[Kx + rx] = xx[Ex + rx];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (152 more removed lines; see GitHub link above)
+     var dT = NT(39617),
+       yT = NT(39620),
+       rT = NT(39695);
+     async function xT(TT) {
+       var wT;
+       await rT.i.load();
+       const NT = {
+           name: TT.name,
+           info: null,
+           colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
+           ranks: TT.ranks,
+           effects: [],
+           health: null,
+           gx: null,
+           hideNameSeed: null,
+           player: !TT.isYou && void 0 === TT.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L183-L200` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/289.js#L37-L41) · [Before (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/289.js#L183-L200)

```diff
-   40262: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       LOOK_DEBUG_HEADER: () => Tx,
-       endLookDebugTake: () => Sx,
-       noteLookDroppedCopy: () => dx,
-       saveLookCapture: () => Gx,
-       startLookDebug: () => Yx
-     });
-     var Kx = Hx(7158),
-       rx = Hx(2888),
-       vx = Hx(2391);
-     const Bx = new Map(Object.entries(Kx.j).map((xx => {
-       let [Ex, Hx] = xx;
-       return [Hx, Ex]
-     })));
- 
- ... (2 more removed lines; see GitHub link above)
+   39625: (TT, wT, NT) => {
+     function dT(TT, wT, NT) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
+       const dT = document.createElement("canvas");
+       return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L204` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/289.js#L45) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/289.js#L204)

```diff
-       return `camera set by ${Bx.get(xx[Ex+1])}: heading ${`${ox(xx[Ex+2])} -> ${ox(xx[Ex+4])}`} deg, pitch ${`${ox(xx[Ex+3])} -> ${ox(xx[Ex+5])}`} deg, at ${xx[Ex].toFixed(1)} ms`
+       return TT.getContext("2d", wT)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L206-L383` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/289.js#L47-L50) · [Before (L206-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/289.js#L206-L383)

```diff
-     var cx = Hx(40270);
-     const Tx = 2;
- 
-     function px(xx) {
-       return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
-     }
- 
-     function hx(xx) {
-       return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
-     }
-     class Px {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.bEx = 0, this.pastLimit = 0, this.lockSkips = 0, this.vP = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.bEx > 0 || this.dropped > 0 || this.cameraSets > 0
- ... (162 more removed lines; see GitHub link above)
+     NT.d(wT, {
+       b: () => yT,
+       c: () => dT
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L13)

```diff
-   40280: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       showInterestPopup: () => fx
-     });
-     Hx(6532);
-     var Kx = Hx(76),
-       rx = Hx(1662),
-       vx = Hx(6537),
-       Bx = Hx(6191),
-       ox = Hx(1482);
+   39708: (TT, wT, NT) => {
+     function dT() {
+       return NT(39711)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L16-L32` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/290.js#L10) · [Before (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/290.js#L16-L32)

```diff
-       const xx = {
-         saved: !1
-       };
-       return rx.NotificationProvider.showCustomPopup({
-         body: Ex => (0, ox.jsx)(cx, {
-           onSave: Hx => {
-             xx.saved = !0, (0, Bx.j)(Hx), Ex()
-           },
-           onSkip: Ex
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           xx.saved || (0, Bx.k)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       return NT(39719)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L36-L46` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/290.js#L14) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/290.js#L36-L46)

```diff
-       let {
-         onSave: Ex,
-         onSkip: Hx
-       } = xx;
-       return (0, Kx.useEffect)((() => {
-         (0, Bx.i)()
-       }), []), (0, ox.jsx)(vx.e, {
-         onSave: Ex,
-         onSkip: Hx,
-         padDefaultFocus: !0
-       })
+       return ["pl", "ru", "tr", "uk", "vi"].includes(TT)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   40387: (xx, Ex, Hx) => {
+   42392: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/291.js#L6)

```diff
-       PartyStripFigures: () => ux
+       openMobLineupPreview: () => vT,
+       openMobPreview: () => nT,
+       openPetPreview: () => JT
```
