# Changed — Bundle Modifications Report (Part 028 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `28 / 106` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 35. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L933-L964` → after: `L353-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L353-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L353-L380) · [Before (L933-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L933-L964)

```diff
-       (0, ew.e)(Nw), (0, dT.useEffect)((() => {
-         var TT;
-         if (nT) return;
-         if (!qT) return void HT({
-           status: "notFound",
-           playerKey: zT
-         });
-         const wT = "urlId" in qT && (null === (TT = OT.current) || void 0 === TT ? void 0 : TT.urlId) === qT.urlId && CT.current === pT;
-         if (wT && ZT.current) return;
-         const NT = wT ? null : UT.e.peek(pT, qT);
-         let dT = !1;
-         const yT = TT => "loaded" === TT.status && (TT.playerKey === zT || "urlId" in qT && TT.profile.urlId === qT.urlId);
-         return NT ? (CT.current = pT, ZT.current = !1, HT({
-           status: "loaded",
-           profile: NT,
-           playerKey: zT
- ... (16 more removed lines; see GitHub link above)
+       (0, qp.e)(sp);
+       const Jp = (0, Fp.A)();
+       (0, Zp.useEffect)((() => {
+         Jp && op((0, zp.i)({
+           name: Up.getPlayerName()
+         }), {
+           replace: !0
+         })
+       }), [Jp, op, Up]);
+       const [Mp, Xp] = (0, Zp.useState)(null);
+       (0, Zp.useEffect)((() => {
+         Xp(null)
+       }), [Up]), (0, Zp.useEffect)((() => {
+         if (null === Vp || null !== Mp) return;
+         const pp = Vp.items.filter((pp => pp.isNew));
+         Xp(pp.length < Vp.items.length ? new Set(pp.map((pp => pp.id))) : np), (0, Fp.k)(Up, !0)
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L966-L989` → after: `L382-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L382-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L382-L390) · [Before (L966-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L966-L989)

```diff
-           }
-         }(pT, qT).then((TT => {
-           dT || ("loaded" === TT.status && (CT.current = pT, ZT.current = !0), HT((wT => "failed" === TT.status && yT(wT) ? wT : {
-             ...TT,
-             playerKey: zT
-           })))
-         })), () => {
-           dT = !0
-         }
-       }), [nT, zT, pT, Tw]);
-       const yw = "loading" === QT.status || QT.playerKey === zT || "loaded" === QT.status && !!qT && "urlId" in qT && QT.profile.urlId === qT.urlId ? QT : {
-           status: "loading"
-         },
-         rw = "loaded" === yw.status ? yw.profile : null,
-         xw = "loading" === yw.status ? null : function(TT) {
-           if ("loaded" === TT.status) {
- ... (8 more removed lines; see GitHub link above)
+           } else {
+             const op = await (0, Fp.c)(Up, pp.id);
+             Bp.i.showMessage("claimed" === op ? {
+               translationKey: `metaInventory:goldClaimed_${pp.currency}`,
+               params: {
+                 amount: String(pp.amount)
+               }
+             } : {
+               translationKey: `metaInventory:claimError_${op}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L992-L1057` → after: `L393-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L393-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L393-L413) · [Before (L992-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L992-L1057)

```diff
-           return "notFound" === TT.status ? (0, oT.X)() : null
-         }(yw),
-         Yw = null !== rw && void 0 !== rw && rw.urlId ? (0, xT.h)({
-           urlId: rw.urlId,
-           name: rw.player.name
-         }) : null;
-       (0, BT.f)(Yw);
-       const Gw = null !== rw && void 0 !== rw && rw.player.cosmetics.profileEffect ? bT.e[rw.player.cosmetics.profileEffect] : void 0,
-         ow = null !== rw && !nT && pT.getPlayerName().toLowerCase() === rw.player.name.toLowerCase(),
-         Vw = (0, lw.d)(null === rw || void 0 === rw ? void 0 : rw.player.name),
-         hw = ow && pT.playerHasRank("youtuber");
-       OT.current = rw;
-       const mw = (0, dT.useCallback)((() => {
-           if (!qT) return Promise.resolve(!1);
-           UT.e.invalidate(qT);
-           const TT = UT.e.get(pT, qT).then((wT => {
- ... (50 more removed lines; see GitHub link above)
+           Rp(!1)
+         } else ! function(pp) {
+           dp.NotificationProvider.showCustomPopup({
+             body: op => (0, Ap.jsx)(yp, {
+               item: pp,
+               close: op
+             })
+           })
+         }(pp)
+       }, Gp = pp => {
+         cp(pp)
+       }, wp = null === Vp ? [] : (0, kp.c)(Vp.items), Pp = function() {
+         for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
+         return wp.filter((pp => op.includes(pp.items[0].kind)))
+       }, Hp = null === Vp && (!vp || rp), Yp = null !== Mp && void 0 !== Mp ? Mp : np;
+       return (0, Ap.jsxs)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1059` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L415) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1059)

```diff
-               backgroundImage: `url(${tT.current})`
+               backgroundImage: `url(${Dp})`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1061-L1064` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L417-L420) · [Before (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1061-L1064)

```diff
-           })]
-         }), (0, iT.jsxs)("div", {
-           className: "PlayerProfileHeader",
-           children: [(0, iT.jsx)(fT.e, {
+           })
+         }), (0, Ap.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, Ap.jsx)(jp.b, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1067-L1103` → after: `L423-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L423-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L423-L435) · [Before (L1067-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1067-L1103)

```diff
-           }), rw && !nT && !ow && gw.featureFlags.useSocialFeatures && (0, iT.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, iT.jsx)(bw.c, {
-               playerName: rw.player.name,
-               className: "SmallTextLight"
-             })
-           })]
-         }), "loading" === yw.status && (0, iT.jsx)("div", {
-           className: "PlayerProfileCentredMessage",
-           children: (0, iT.jsx)(uT.b, {})
-         }), ("notFound" === yw.status || "failed" === yw.status) && (0, iT.jsxs)("div", {
-           className: "PlayerProfileCentredMessage PlayerProfileError",
-           children: [(0, iT.jsx)(LT.d, {
-             name: "face-dizzy"
-           }), (0, iT.jsx)("div", {
-             className: "PlayerProfileErrorText",
- ... (21 more removed lines; see GitHub link above)
+           })
+         }), (0, Ap.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, Ap.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, Ap.jsx)(ip.e, {}), pp("metaInventory:title")]
+           }), Hp && (0, Ap.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, Ap.jsx)(lp.d, {})
+           }), null === Vp && !Hp && (0, Ap.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, Ap.jsx)(Ip.e, {
+               name: "face-dizzy"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1105-L1119` → after: `L437-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L437-L443) · [Before (L1105-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1105-L1119)

```diff
-               className: eT()("PlayerProfileModel", {
-                 PlayerProfileModelWide: "back_none" !== (null !== (wT = rw.player.cosmetics.back) && void 0 !== wT ? wT : "back_none")
-               }),
-               children: (0, iT.jsx)(dT.Suspense, {
-                 fallback: (0, iT.jsx)("div", {
-                   className: "PlayerProfileModelLoading",
-                   children: (0, iT.jsx)(uT.b, {})
-                 }),
-                 children: (0, iT.jsx)(XT.d, {
-                   ref: vT,
-                   onReady: () => {
-                     Aw()
-                   }
-                 })
-               })
+               className: "MetaInventoryPageMessageText",
+               children: pp("metaInventory:loadFailed")
+             }), (0, Ap.jsx)(jp.d, {
+               onClick: () => {
+                 (0, Fp.s)(Up)
+               },
+               children: pp("general:tryAgain")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1121-L1122` → after: `L445-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L445-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L445-L457) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1121-L1122)

```diff
-           }), (0, iT.jsxs)("div", {
-             className: "PlayerProfileRight",
+           }), null !== Vp && 0 === wp.length && (0, Ap.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, Ap.jsx)(ip.e, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, Ap.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: pp("metaInventory:empty")
+             }), (0, Ap.jsx)("div", {
+               className: "MetaInventoryPageMessageNote",
+               children: pp("metaInventory:emptyDetail")
+             })]
+           }), null !== Vp && (0, Ap.jsxs)("div", {
+             className: "MetaInventorySections",
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1124-L1142` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L459-L465) · [Before (L1124-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1124-L1142)

```diff
-               profile: rw
-             }), (0, iT.jsx)(dw, {
-               profileTags: rw.profileTags
-             }), ow && (0, iT.jsx)(Mw, {}), void 0 !== rw.playDays && (0, iT.jsx)(JT, {
-               playDays: rw.playDays,
-               hidden: !0 === rw.playDaysHidden,
-               extraPlayedDay: ow && void 0 !== rw.playDaysVisibility ? (0, fw.g)(rw.player.name) : null,
-               visibility: null !== (NT = null === Fw || void 0 === Fw ? void 0 : Fw.playDays) && void 0 !== NT ? NT : null,
-               onVisibilityChange: Sw,
-               userContext: pT,
-               ownStreak: ow ? rw : null,
-               streakSaveWaitMs: ow && null !== (DT = rw.streakSaveWaitMs) && void 0 !== DT ? DT : 0,
-               lastInGameDays: ow ? (0, fw.c)(rw.player.name) : null,
-               onStreakSaved: mw
-             }, rw.player.name), Ew && (0, iT.jsx)(dT.Suspense, {
-               fallback: null,
- ... (3 more removed lines; see GitHub link above)
+               title: pp("metaInventory:boosts"),
+               stacks: Pp("xpBoost"),
+               busy: Sp,
+               newIds: Yp,
+               onAct: Gp,
+               note: null !== Vp.runningBoost && (0, Ap.jsx)(mp, {
+                 boost: Vp.runningBoost
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1144-L1172` → after: `L467-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L467-L478) · [Before (L1144-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1144-L1172)

```diff
-             }), (rw.socialLinks.length > 0 || hw) && (0, iT.jsx)(KT.d, {
-               socialLinks: rw.socialLinks,
-               editable: hw,
-               userContext: pT,
-               onLinksUpdated: mw
-             }), (0, iT.jsxs)("div", {
-               className: "PlayerProfileGames",
-               children: [(0, iT.jsx)("div", {
-                 className: "PlayerProfileGamesTitle SmallTextBold",
-                 children: lT("homePage:profileReleasedGames")
-               }), 0 === rw.releasedGames.length && (0, iT.jsx)("div", {
-                 className: "PlayerProfileNoGames",
-                 children: lT("homePage:profileNoReleasedGames")
-               }), rw.releasedGames.length > 0 && (0, iT.jsx)("div", {
-                 className: "PlayerProfileGamesGrid",
-                 children: rw.releasedGames.map((TT => (0, iT.jsx)(MT.g, {
- ... (13 more removed lines; see GitHub link above)
+             }), (0, Ap.jsx)(Wp, {
+               title: pp("metaInventory:toGift"),
+               stacks: Pp("giftVoucher"),
+               busy: Sp,
+               newIds: Yp,
+               onAct: Gp
+             }), (0, Ap.jsx)(Wp, {
+               title: pp("metaInventory:gold"),
+               stacks: Pp("gameGold"),
+               busy: Sp,
+               newIds: Yp,
+               onAct: Gp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1179` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L485) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1179)

```diff
-   37209: (TT, wT, NT) => {
+   9181: (pp, op, gp) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1181` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L487-L488) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1181)

```diff
-       d: () => ST
+       e: () => Ip,
+       g: () => Bp
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1183-L1238` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L490-L495) · [Before (L1183-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1183-L1238)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(6593),
-       xT = NT(1414),
-       YT = NT(1763),
-       GT = NT(1828),
-       oT = NT(1876),
-       VT = NT(1720),
-       hT = NT(4228),
-       mT = NT(1501),
-       WT = NT(1513);
-     const BT = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
- ... (40 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(432),
+       zp = gp(1401),
+       Op = gp(1415),
+       Dp = gp(1840),
+       ap = gp(5173);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1240-L1358` → after: `L497-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L497-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L497-L511) · [Before (L1240-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1240-L1358)

```diff
-     function RT(TT) {
-       let {
-         platform: wT,
-         link: NT,
-         editable: dT,
-         userContext: yT,
-         onLinksUpdated: hT
-       } = TT;
-       const {
-         t: RT
-       } = (0, xT.G)(), ST = BT[wT];
-       if (!NT && !dT) return null;
- 
-       function AT() {
-         var TT;
-         if (!yT || !hT) return;
- ... (103 more removed lines; see GitHub link above)
+     function Bp() {
+       const pp = (0, zp.h)();
+       if (function() {
+           const [pp, op] = (0, Zp.useState)((() => Dp.NotificationProvider.hasPopup()));
+           return (0, Zp.useEffect)((() => {
+             const pp = () => {
+               op(Dp.NotificationProvider.hasPopup())
+             };
+             return pp(), Dp.NotificationProvider.subscribePopupChanges(pp)
+           }), []), pp
+         }()) return "other";
+       if (0 === pp.length) return null;
+       if ((0, Op.o)(pp)) return "hub";
+       const op = (0, Op.t)(pp);
+       return op === Tp.t.SETTINGS ? "settings" : op === Tp.t.SEASON_PASS && (0, ap.J)() ? "blockPass" : "other"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1361-L1382` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L514-L516) · [Before (L1361-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1361-L1382)

```diff
-     function ST(TT) {
-       let {
-         socialLinks: wT,
-         editable: NT = !1,
-         userContext: dT,
-         onLinksUpdated: yT
-       } = TT;
-       if (!NT && 0 === wT.length) return null;
-       const xT = new Map(wT.map((TT => [TT.platform, TT]))),
-         YT = NT ? rT.s : wT.map((TT => TT.platform));
-       return (0, WT.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, WT.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: YT.map((TT => (0, WT.jsx)(RT, {
-             platform: TT,
- ... (6 more removed lines; see GitHub link above)
+     function Ip() {
+       zp.b.close({
+         gameState: "landingPage"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1386-L1413` → after: `L520-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L520-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L520-L528) · [Before (L1386-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1386-L1413)

```diff
-   40089: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => yT,
-       h: () => rT
-     });
-     var dT = NT(78);
-     class yT {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(TT) {
-         if (TT !== this.value) {
-           this.value = TT;
-           for (const TT of this.listeners) TT()
-         }
-       }
- ... (12 more removed lines; see GitHub link above)
+   9190: (pp, op, gp) => {
+     function Zp(pp) {
+       switch (pp.kind) {
+         case "giftVoucher":
+           return `voucher:${pp.pack}`;
+         case "xpBoost":
+           return `boost:${pp.multiplier}:${pp.minutes}`;
+         case "gameGold":
+           return `gold:${pp.currency}:${pp.amount}`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1418-L1421` → after: `L533-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L533-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L533-L548) · [Before (L1418-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1418-L1421)

```diff
-       const [wT, NT] = (0, dT.useState)((() => TT.get()));
-       return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
-         NT(TT.get())
-       })))), [TT]), wT
+       const op = new Map;
+       for (const Tp of pp) {
+         var gp;
+         const pp = Zp(Tp);
+         op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
+       }
+       return [...op.entries()].map((pp => {
+         let [op, gp] = pp;
+         return {
+           key: op,
+           items: [...gp].sort(((pp, op) => {
+             var gp, Zp;
+             return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
+           }))
+         }
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L1424-L1425` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/161.js#L554-L555) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/161.js#L1424-L1425)

```diff
-   8915: () => {},
-   8918: TT => {
+   9166: () => {},
+   9170: pp => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L6)

```diff
-   37174: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       MetaInventoryTutorial: () => lT
+   9174: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Dp,
+       d: () => ap
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L34` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L12) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L34)

```diff
-     NT(8915);
-     var dT = NT(78),
-       yT = NT(93),
-       rT = NT(1901),
-       xT = NT(26),
-       YT = NT(11402),
-       GT = NT(1414),
-       oT = NT(1828),
-       VT = NT(1734),
-       hT = NT(37178),
-       mT = NT(1337),
-       WT = NT(6188),
-       BT = NT(8928),
-       FT = NT(7056),
-       RT = NT(4991),
-       ST = NT(1513);
- ... (11 more removed lines; see GitHub link above)
+     var Zp = gp(4861),
+       Tp = gp(4031),
+       zp = gp(5030),
+       Op = gp(1620);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L37-L45` → after: `L15-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L15-L25) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L37-L45)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const NT of document.querySelectorAll(TT)) {
-         const TT = NT.getBoundingClientRect(),
-           dT = TT.width > 0 && TT.height > 0 && (wT || TT.bottom > 0 && TT.right > 0 && TT.top < window.innerHeight && TT.left < window.innerWidth),
-           yT = "function" !== typeof NT.checkVisibility || NT.checkVisibility({
-             opacityProperty: !0,
-             visibilityProperty: !0
-           });
-         if (dT && yT) return NT
+       let {
+         item: op
+       } = pp;
+       if ("giftVoucher" === op.kind) {
+         const pp = (0, Zp.e)(op.pack);
+         return null === pp ? null : (0, Op.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: pp,
+           alt: "",
+           draggable: !1
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L47-L92` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L27-L31) · [Before (L47-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L47-L92)

```diff
-       return null
-     }
- 
-     function lT() {
-       var TT;
-       const {
-         t: wT
-       } = (0, GT.G)(), {
-         userContext: NT
-       } = (0, mT.b)(), lT = (0, RT.x)(NT), {
-         pathname: bT
-       } = (0, rT.z)(), {
-         gameState: gT
-       } = (0, xT.i)(["gameState"]), {
-         settingsOpen: eT,
-         blockPassOpen: LT,
- ... (30 more removed lines; see GitHub link above)
+       const gp = function(pp) {
+         switch (pp.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: pp.multiplier
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L94-L105` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L33-L38) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L94-L105)

```diff
-             const dT = UT(DT);
-             return dT && {
-               element: dT,
-               step: "opener"
-             }
-           }(eT, LT);
-           cT((TT => null !== TT && null !== wT && TT.element === wT.element && TT.step === wT.step ? TT : wT)), TT++, null === wT && TT >= 6 && jT(!0)
-         };
-         wT();
-         const NT = setInterval(wT, 500);
-         return () => {
-           clearInterval(NT)
+           case "gameGold":
+             return {
+               kind: "gameCurrency", currency: pp.currency, amount: pp.amount
+             };
+           default:
+             return null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L107-L155` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L40-L42) · [Before (L107-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L107-L155)

```diff
-       }), [aT, eT, LT, bT]);
-       const pT = aT && null !== sT && (null !== iT || null === iT && KT && !eT && !LT),
-         nT = null === iT || "row" === iT.step,
-         vT = nT ? () => {
-           (0, RT.o)(NT, !0)
-         } : () => {
-           XT = !0, zT(!0)
-         },
-         JT = null !== iT && "settingsTab" === iT.step ? iT.element : null,
-         OT = null !== JT;
-       if ((0, YT.o)("popup", PT, vT, pT && !OT), (0, dT.useEffect)((() => {
-           null === JT || void 0 === JT || JT.scrollIntoView({
-             block: "nearest",
-             inline: "nearest"
-           })
-         }), [JT]), !pT) return null;
- ... (33 more removed lines; see GitHub link above)
+       }(op);
+       return null === gp ? null : (0, Op.jsx)(zp.c, {
+         reward: gp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L170-L177` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L46-L50) · [Before (L170-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L170-L177)

```diff
-     function GT() {
-       const {
-         openEverythingMenuName: TT
-       } = (0, rT.i)(["openEverythingMenuName"]), wT = function() {
-         const [TT, wT] = (0, dT.useState)((() => xT.NotificationProvider.hasPopup()));
-         return (0, dT.useEffect)((() => {
-           const TT = () => {
-             wT(xT.NotificationProvider.hasPopup())
+     function ap(pp, op) {
+       switch (pp.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L179-L185` → after: `L52-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L52-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L52-L77) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L179-L185)

```diff
-           return TT(), xT.NotificationProvider.subscribePopupChanges(TT)
-         }), []), TT
-       }(), NT = TT === yT.i.SETTINGS, GT = TT === yT.i.SEASON_PASS && (0, YT.y)();
-       return {
-         settingsOpen: NT,
-         blockPassOpen: GT,
-         otherMenuOpen: null !== TT && !NT && !GT || wT
+         case "xpBoost":
+           return {
+             title: op("metaInventory:xpBoostTitle", {
+               multiplier: pp.multiplier
+             }), detail: op("metaInventory:xpBoostDetail", {
+               minutes: pp.minutes
+             })
+           };
+         case "gameGold":
+           return {
+             title: op(`metaInventory:goldTitle_${pp.currency}`, {
+               amount: pp.amount
+             }), detail: op(`metaInventory:goldArrives_${pp.currency}`)
+           }
+       }
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L189-L194` → after: `L81-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L81-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L81-L97) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L189-L194)

```diff
-     function oT() {
-       rT.b.set({
-         gameState: "landingPage",
-         openEverythingMenuName: null,
-         openInGameMenuName: null
-       })
+     function Tp(pp) {
+       const op = new Map;
+       for (const Tp of pp) {
+         var gp;
+         const pp = Zp(Tp);
+         op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
+       }
+       return [...op.entries()].map((pp => {
+         let [op, gp] = pp;
+         return {
+           key: op,
+           items: [...gp].sort(((pp, op) => {
+             var gp, Zp;
+             return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
+           }))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L199-L202` → after: `L100-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L100-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L100-L105) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L199-L202)

```diff
-       b: () => XT,
-       e: () => fT,
-       f: () => kT,
-       i: () => BT
+       c: () => Tp
+     })
+   },
+   41107: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Go
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L204` → after: `L107-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L107-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L107-L135) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L204)

```diff
-     var dT = NT(1318),
+     var Zp = gp(64),
+       Tp = gp(2030),
+       zp = gp(441),
+       Op = gp(804),
+       Dp = gp(2126),
+       ap = gp(1597),
+       Bp = gp(2056),
+       Ip = gp(2011),
+       lp = gp(5352);
+     const bp = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var jp = gp(1432),
+       qp = gp(2123),
+       Cp = gp(1437),
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L206-L214` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L137-L139) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L206-L214)

```diff
-       rT = NT(78),
-       xT = NT(93),
-       YT = NT(1741),
-       GT = NT(1828),
-       oT = NT(1734),
-       VT = NT(1520),
-       hT = NT(1414),
-       mT = NT(37185),
-       WT = NT(1513);
+       kp = gp(1875),
+       Mp = gp(1607),
+       np = gp(1620);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L217-L220` → after: `L142-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L142-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L142-L164) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L217-L220)

```diff
-       const [wT, NT] = (0, rT.useState)((() => (0, mT.m)(TT)));
-       return (0, rT.useEffect)((() => (NT((0, mT.m)(TT)), (0, mT.F)((() => {
-         NT((0, mT.m)(TT))
-       })))), [TT]), wT
+       let {
+         icon: op,
+         label: gp,
+         value: Zp,
+         tone: Tp
+       } = pp;
+       return (0, np.jsxs)(Mp.b, {
+         level: 3,
+         className: `PlayerProfileStat PlayerProfileStat--${Tp}`,
+         children: [(0, np.jsx)(kp.e, {
+           name: op,
+           className: "PlayerProfileStatIcon"
+         }), (0, np.jsxs)("div", {
+           className: "PlayerProfileStatText",
+           children: [(0, np.jsx)("div", {
+             className: "PlayerProfileStatLabel SmallTextLight",
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L223-L224` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L174-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L174-L187) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L223-L224)

```diff
-     function FT(TT, wT) {
-       "function" === typeof TT ? TT(wT) : TT && (TT.current = wT)
+     function Yp(pp, op, gp) {
+       const Zp = [];
+       for (let Tp = gp - (0, Wp.s)(gp); Tp + Wp.c > op; Tp -= Wp.c) {
+         const zp = [];
+         for (let Zp = Tp; Zp < Tp + Wp.c; Zp++) zp.push(Zp < op || Zp > gp ? null : {
+           day: Zp,
+           played: pp.has(Zp)
+         });
+         Zp.push({
+           start: Tp,
+           days: zp
+         })
+       }
+       return Zp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L228-L234` → after: `L196-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L196-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L196-L477) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L228-L234)

```diff
-       let {
-         tutorial: wT,
-         step: NT,
-         enabled: dT = !0
-       } = TT;
-       const yT = BT(wT);
-       return dT && yT === NT
+       return pp instanceof HTMLElement && void 0 !== pp.dataset.day ? {
+         element: pp,
+         day: Number(pp.dataset.day)
+       } : null
+     }
+     const Ep = (0, Zp.memo)((function(pp) {
+         var op, gp, Tp, Op;
+         let {
+           playDays: Dp,
+           hidden: ap,
+           extraPlayedDay: Bp,
+           visibility: Ip,
+           onVisibilityChange: lp,
+           userContext: bp,
+           ownStreak: jp,
+           streakSaveWaitMs: qp,
+ ... (266 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L237-L240` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L480-L481) · [Before (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L237-L240)

```diff
-     function ST(TT, wT) {
-       const NT = (0, mT.o)(TT),
-         dT = NT.indexOf(wT);
-       return !NT.slice(dT + 1).some((wT => (0, mT.w)(TT, wT)))
+     function fp(pp) {
+       return null !== ep(pp)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L243` → after: `L484-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L484-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L484-L520) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L243)

```diff
-     function AT(TT, wT, NT, dT) {
+     function Kp(pp) {
+       return hp[ep(pp).family]
+     }
+ 
+     function Np(pp) {
+       const [op, gp] = pp.split("-").map(Number);
+       return Date.UTC(op, gp - 1, 1)
+     }
+     var po = gp(1840),
+       oo = gp(4838);
+     const go = {
+       rare: "PlayerProfileTagRare",
+       epic: "PlayerProfileTagEpic",
+       legendary: "PlayerProfileTagLegendary"
+     };
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L245-L248` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L522) · [Before (L245-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L245-L248)

```diff
-         tutorial: yT,
-         step: rT,
-         waitForClick: xT = !1,
-         onPrevious: YT
+         profileTags: gp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L250-L258` → after: `L524-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L524-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L524-L554) · [Before (L250-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L250-L258)

```diff
-       const GT = wT && (0, mT.s)(yT, rT),
-         oT = wT && !ST(yT, rT),
-         hT = xT ? dT : NT;
-       let WT = null;
-       GT ? WT = () => {
-         null === YT || void 0 === YT || YT(), (0, mT.r)(yT, rT)
-       } : oT && (WT = () => {
-         (0, mT.k)(yT)
-       }), (0, VT.m)("popup", null !== hT && void 0 !== hT ? hT : NT, WT, wT && null !== hT, null, GT ? void 0 : "controller:menusSkipTutorial")
+       const {
+         t: Zp
+       } = (0, Up.D)(), Tp = Zo(), zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.tags.filter(fp)) && void 0 !== op ? op : [];
+       return gp && 0 !== zp.length ? (0, np.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, np.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: Zp("homePage:profileTagsTitle")
+         }), (0, np.jsx)("div", {
+           className: "PlayerProfileTagsList",
+           children: zp.map((pp => {
+             const op = Tp(pp);
+             return (0, np.jsx)("button", {
+               type: "button",
+               className: Lp()("PlayerProfileTag", go[Kp(pp).rarity]),
+               onClick: () => {
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L263-L267` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L571-L573) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L263-L267)

```diff
-         tutorial: wT,
-         step: NT,
-         text: dT,
-         waitForClick: yT = !1,
-         onPrevious: rT
+         tag: op,
+         holders: gp,
+         detail: Zp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L271-L274` → after: `L577-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L577-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L577-L610) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L271-L274)

```diff
-       } = (0, hT.G)(), YT = ST(wT, NT);
-       return (0, WT.jsxs)(WT.Fragment, {
-         children: [(0, WT.jsx)("div", {
-           className: "TutorialStepText",
+       } = (0, Up.D)(), zp = Zo(), {
+         rarity: Op,
+         descriptionKey: Dp
+       } = Kp(op), ap = function(pp) {
+         const {
+           t: op
+         } = (0, Up.D)();
+         if (!pp) return null;
+         const gp = [];
+         void 0 !== pp.place && gp.push(op("homePage:profileTagDetailPlace", {
+           place: pp.place
+         }));
+         const Zp = void 0 !== pp.team ? zo[pp.team] : void 0;
+         return Zp && (gp.push(op(Zp.team)), void 0 !== pp.teamWon && gp.push(op(pp.teamWon ? Zp.won : Zp.lost))), gp.length > 0 ? gp.join(" \xb7 ") : null
+       }(Zp);
+       let Bp = null;
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L301` → after: `L615-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L615-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L615-L624) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L301)

```diff
-     const MT = 6;
+     const Do = ["playDays", "timePlayed", "matchesPlayed"],
+       ao = Wp.x;
+     var Bo = gp(41109),
+       Io = gp(4904),
+       bo = gp(1655);
+     const jo = {
+       playDays: "homePage:profileDaysPlayed",
+       timePlayed: "homePage:profileTimePlayed",
+       matchesPlayed: "homePage:profileMatchesPlayed"
+     };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L305-L306` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L628-L629) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L305-L306)

```diff
-         rect: wT,
-         margin: NT
+         privacy: op,
+         setVisibility: gp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L308-L336` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L631-L640) · [Before (L308-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L308-L336)

```diff
-       const dT = Math.max(0, wT.top - NT),
-         yT = wT.bottom + NT,
-         rT = Math.max(0, wT.left - NT),
-         xT = wT.right + NT;
-       return (0, WT.jsxs)(WT.Fragment, {
-         children: [(0, WT.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: dT
-           }
-         }), (0, WT.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (13 more removed lines; see GitHub link above)
+       const {
+         t: Tp
+       } = (0, Up.D)(), zp = (0, Bo.e)(op), Op = (0, Zp.useMemo)((() => ao.map((pp => ({
+         value: pp,
+         label: Tp(xp[pp])
+       })))), [Tp]);
+       return (0, np.jsxs)("div", {
+         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
+         children: [(0, np.jsx)(bo.b, {
+           children: Tp("homePage:profilePrivacy")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L338-L344` → after: `L642-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L642-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L642-L659) · [Before (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L338-L344)

```diff
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: dT,
-             left: xT,
-             right: 0,
-             height: yT - dT
-           }
+           className: "PlayerProfilePrivacySections",
+           children: Do.map((pp => {
+             var op;
+             return (0, np.jsxs)("div", {
+               className: "PlayerProfilePrivacySection",
+               children: [(0, np.jsx)("div", {
+                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+                 children: Tp(jo[pp])
+               }), (0, np.jsx)(Io.d, {
+                 options: Op,
+                 value: null !== (op = null === zp || void 0 === zp ? void 0 : zp[pp]) && void 0 !== op ? op : null,
+                 onChange: op => {
+                   gp(pp, op)
+                 },
+                 ariaLabel: Tp(jo[pp])
+               })]
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L351-L357` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L666-L667) · [Before (L351-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L351-L357)

```diff
-         target: wT,
-         placement: NT,
-         boxRef: dT,
-         className: GT,
-         spotlight: VT = !0,
-         spotlightMargin: hT = MT,
-         children: mT
+         privacy: op,
+         setVisibility: gp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L360-L390` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L670-L671) · [Before (L360-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L360-L390)

```diff
-         getArrowProps: BT,
-         getTooltipProps: FT,
-         setTooltipRef: RT,
-         setTriggerRef: ST,
-         update: AT
-       } = (0, YT.c)({
-         placement: NT,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, hT]
-       });
-       (0, rT.useLayoutEffect)((() => {
-         ST(wT)
-       }), [wT, ST]);
- ... (15 more removed lines; see GitHub link above)
+         t: Tp
+       } = (0, Up.D)(), zp = (0, Zp.useMemo)((() => new Bo.d), []);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L392-L405` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L673) · [Before (L392-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L392-L405)

```diff
-         null === AT || void 0 === AT || AT()
-       }), [DT, AT]), (0, rT.useEffect)((() => {
-         if (VT || !wT || !AT) return;
-         const TT = new ResizeObserver((() => {
-           AT()
-         }));
-         return TT.observe(wT), wT.parentElement && TT.observe(wT.parentElement), () => {
-           TT.disconnect()
-         }
-       }), [wT, VT, AT]), (0, rT.useEffect)((() => {
-         VT && (null === wT || void 0 === wT || wT.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
+         zp.set(op)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L407-L421` → after: `L675-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L675-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L675-L694) · [Before (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L407-L421)

```diff
-       const fT = (0, rT.useCallback)((TT => {
-         RT(TT), dT && (dT.current = TT)
-       }), [RT, dT]);
-       return (0, xT.createPortal)((0, WT.jsxs)(WT.Fragment, {
-         children: [DT && (0, WT.jsx)(uT, {
-           rect: DT,
-           margin: hT
-         }), (0, WT.jsxs)("div", {
-           ref: fT,
-           ...FT({
-             className: yT()("tooltip-container SmallTextLight TutorialStep", GT)
-           }),
-           children: [mT, (0, WT.jsx)("div", {
-             ...BT({
-               className: "tooltip-arrow"
+       const Op = (0, Zp.useRef)(gp);
+       Op.current = gp;
+       const Dp = (0, Zp.useRef)(null);
+       return (0, Zp.useEffect)((() => () => {
+         var pp;
+         null === (pp = Dp.current) || void 0 === pp || pp.tearDownNotification()
+       }), []), (0, np.jsxs)(Mp.b, {
+         as: "button",
+         level: 3,
+         surface: "control",
+         type: "button",
+         className: "PlayerProfilePrivacyRow",
+         onClick: () => {
+           var pp;
+           null === (pp = Dp.current) || void 0 === pp || pp.tearDownNotification(), Dp.current = po.NotificationProvider.showCustomPopup({
+             body: (0, np.jsx)(qo, {
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L425` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L716) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L425)

```diff
-       }), (0, oT.i)())
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L427-L449` → after: `L718-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L718-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L718-L766) · [Before (L427-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L427-L449)

```diff
-     const kT = (0, rT.forwardRef)((function(TT, wT) {
-       let {
-         placement: NT = "right",
-         children: dT,
-         ...yT
-       } = TT;
-       const xT = RT(yT),
-         YT = (0, rT.useRef)(null),
-         GT = (0, rT.useRef)(null);
-       AT(yT, xT, YT, GT);
-       const [oT, VT] = (0, rT.useState)(null), hT = dT.ref, mT = (0, rT.useCallback)((TT => {
-         GT.current = TT, VT(TT), FT(wT, TT), FT(hT, TT)
-       }), [wT, hT]);
-       return (0, WT.jsxs)(WT.Fragment, {
-         children: [(0, rT.cloneElement)(dT, {
-           ref: mT
- ... (7 more removed lines; see GitHub link above)
+     gp(9166);
+     var io = gp(6398),
+       Uo = gp(9174),
+       ro = gp(9190),
+       Vo = gp(7213),
+       vo = gp(5173);
+     const So = 6;
+ 
+     function Ro() {
+       const {
+         t: pp
+       } = (0, Up.D)(), {
+         userContext: op
+       } = (0, Cp.d)(), gp = (0, vo.F)(op);
+       if (null === gp || 0 === gp.items.length) return null;
+       const Zp = (0, ro.c)(gp.items),
+ ... (33 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L452` → after: `L769-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L769-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L769-L848) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L452)

```diff
-     }));
+     }
+ 
+     function Fo(pp, op, gp, Tp) {
+       const [zp, Op] = (0, Zp.useState)(null), [Dp, ap] = (0, Zp.useState)(op);
+       Dp !== op && (ap(op), Op(null));
+       const Bp = (0, Zp.useRef)({}),
+         lp = (0, Zp.useRef)(0),
+         bp = (0, Zp.useRef)(null),
+         jp = (0, Zp.useRef)({}),
+         qp = (0, Zp.useRef)(!0);
+       (0, Zp.useEffect)((() => (qp.current = !0, () => {
+         qp.current = !1
+       })), []);
+       const Cp = (0, Zp.useCallback)(((pp, op, gp) => {
+           Op((Zp => {
+             const Tp = (null === Zp || void 0 === Zp ? void 0 : Zp.userContext) === pp ? Zp.bySection : {};
+ ... (64 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L455-L464` → after: `L851-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L851-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L851-L863) · [Before (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L455-L464)

```diff
-       const wT = RT(TT),
-         NT = (0, rT.useRef)(null);
-       return AT(TT, wT, NT, null), wT ? (0, xT.createPortal)((0, WT.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, WT.jsx)("div", {
-           ref: NT,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, WT.jsx)(DT, {
-             ...TT
-           })
+       var op;
+       let {
+         profile: gp
+       } = pp;
+       const {
+         t: Zp,
+         selectedLanguage: Tp
+       } = (0, Up.D)();
+       let Op = Zp("homePage:profileUnknown");
+       if (gp.lastOnline) {
+         const pp = (0, Up.o)(Tp.code, "homePage:profileTimeAgo");
+         Op = Zp("homePage:profileTimeAgo", {
+           time: (0, zp.bb)(pp, gp.lastOnline, Date.now())
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L466` → after: `L865-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L865-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L865-L896) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L466)

```diff
-       }), (0, oT.i)()) : null
+       }
+       let Dp = Zp("homePage:profileUnknown");
+       gp.accountCreatedAt && (Dp = new Date(gp.accountCreatedAt).toLocaleDateString(void 0, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       }));
+       const ap = null !== (op = gp.matchesPlayed) && void 0 !== op ? op : 0;
+       return (0, np.jsxs)("div", {
+         className: "PlayerProfileStats",
+         children: [!0 !== gp.timePlayedHidden && (0, np.jsx)(Xp, {
+           tone: "indigo",
+           icon: "hourglass",
+           label: Zp("homePage:profileTimePlayed"),
+           value: (0, Jo.c)(gp.totalPlayMinutes)
+         }), (0, np.jsx)(Xp, {
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L468-L485` → after: `L898-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L898-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L898-L918) · [Before (L468-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L468-L485)

```diff
-   },
-   11402: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => WT,
-       h: () => mT,
-       j: () => yT.j,
-       l: () => yT.k,
-       m: () => yT.l,
-       o: () => yT.m
-     });
-     var dT = NT(2993),
-       yT = NT(1520);
-     const rT = TT => {
-         const wT = [];
-         let NT = TT;
-         for (; NT && NT !== document.body;) {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Go() {
+       var pp, op, gp, dp;
+       const {
+         t: yp
+       } = (0, Up.D)(), Jp = (0, Rp.useNavigatePreserveSearch)(), Mp = (0, jp.i)(), {
+         playerName: Xp,
+         playerUrlName: Wp
+       } = (0, Tp.x)(), cp = (0, Tp.r)(), Gp = (0, Op.f)(cp.pathname), wp = Gp && ("urlId" in Gp ? `urlId:${Gp.urlId}` : `name:${Gp.lowerCaseName}`), Pp = (0, Zp.useRef)(wp);
+       Pp.current = wp;
+       const {
+         userContext: Yp,
+         isUserContextUpdating: xp
+       } = (0, Cp.d)(), Qp = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(null), tp = (0, Zp.useRef)(null), ep = (0, Zp.useRef)(!1), fp = (0, Zp.useRef)(null), Kp = (0, Zp.useRef)((0, zp.ec)(mo)), [Np, po] = (0, Zp.useState)((() => {
+         const pp = Gp && Ap.b.peek(Yp, Gp);
+         return pp ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L487-L513` → after: `L920-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L920-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L920-L932) · [Before (L487-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L487-L513)

```diff
-         return wT.reverse()
-       },
-       xT = (TT, wT) => {
-         const NT = ((TT, wT) => {
-           const NT = Math.max(TT.length, wT.length);
-           for (let rT = 0; rT < NT; rT++) {
-             var dT, yT;
-             const NT = (null !== (dT = TT[rT]) && void 0 !== dT ? dT : 0) - (null !== (yT = wT[rT]) && void 0 !== yT ? yT : 0);
-             if (0 !== NT) return NT
-           }
-           return 0
-         })(rT(TT), rT(wT));
-         if (0 !== NT) return NT > 0;
-         if (TT.contains(wT)) return !1;
-         if (wT.contains(TT)) return !0;
-         const dT = TT.compareDocumentPosition(wT);
- ... (11 more removed lines; see GitHub link above)
+       })), [oo, go] = (0, Zp.useState)(0);
+       (0, Zp.useEffect)(Fp.d, []), (0, Zp.useEffect)((() => {
+         so.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), yo.b.close({
+           gameState: "landingPage"
+         })
+       }), [cp.key]);
+       const Zo = () => {
+         const pp = (0, Rp.getPreviousLocation)();
+         null === pp || pp.startsWith("/play") ? (0, Rp.navigateToHomePage)() : Jp(-1)
+       };
+       (0, no.e)(Zo), (0, Zp.useEffect)((() => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L515-L528` → after: `L934-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L934-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L934-L952) · [Before (L515-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L515-L528)

```diff
-         const wT = null === (TT = document.timeline) || void 0 === TT ? void 0 : TT.currentTime,
-           NT = "number" === typeof wT ? wT : null;
-         if (null !== NT && NT === VT && hT === (0, yT.c)()) return oT;
-         let rT = null;
-         const xT = [],
-           mT = [...document.querySelectorAll("[data-pad-covers]")].filter(dT.q);
-         for (const oT of (0, yT.e)()) {
-           const TT = oT.getRoot(),
-             wT = !!TT && (0, dT.q)(TT) && !GT(TT, mT);
-           if (oT.shown && !wT && xT.push(oT), oT.shown = wT, !TT || !wT) continue;
-           const NT = {
-             layer: oT,
-             root: TT,
-             order: oT.order
+         if (xp) return;
+         if (!Gp) return void po({
+           status: "notFound",
+           playerKey: wp
+         });
+         const op = "urlId" in Gp && (null === (pp = hp.current) || void 0 === pp ? void 0 : pp.urlId) === Gp.urlId && tp.current === Yp;
+         if (op && ep.current) return;
+         const gp = op ? null : Ap.b.peek(Yp, Gp);
+         let Zp = !1;
+         const Tp = pp => "loaded" === pp.status && (pp.playerKey === wp || "urlId" in Gp && pp.profile.urlId === Gp.urlId);
+         return gp ? (tp.current = Yp, ep.current = !1, po({
+           status: "loaded",
+           profile: gp,
+           playerKey: wp
+         }), Ap.b.invalidate(Gp)) : po((pp => Tp(pp) ? pp : {
+           status: "loading"
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L530` → after: `L954-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L954-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L954-L972) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L530)

```diff
-           rT && !YT(NT, rT) || (rT = NT)
+           try {
+             return {
+               status: "loaded",
+               profile: await Ip.d.getPlayerProfile(pp, op, bp)
+             }
+           } catch (gp) {
+             return (0, lp.d)(gp) ? {
+               status: "notFound"
+             } : (console.error("Failed to load user profile", gp), {
+               status: "failed"
+             })
+           }
+         }(Yp, Gp).then((pp => {
+           Zp || ("loaded" === pp.status && (tp.current = Yp, ep.current = !0), po((op => "failed" === pp.status && Tp(op) ? op : {
+             ...pp,
+             playerKey: wp
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L532-L539` → after: `L974-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L974-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L974-L1176) · [Before (L532-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L532-L539)

```diff
-         oT = rT, VT = NT, hT = (0, yT.c)();
-         for (const dT of xT)(0, yT.i)(dT);
-         return oT
-       },
-       WT = () => {
-         const TT = mT();
-         return !(null === TT || void 0 === TT || !TT.layer.close) && (TT.layer.close(), VT = null, !0)
-       }
+       }), [xp, wp, Yp, oo]);
+       const zo = "loading" === Np.status || Np.playerKey === wp || "loaded" === Np.status && !!Gp && "urlId" in Gp && Np.profile.urlId === Gp.urlId ? Np : {
+           status: "loading"
+         },
+         Oo = "loaded" === zo.status ? zo.profile : null,
+         Do = "loading" === zo.status ? null : function(pp) {
+           if ("loaded" === pp.status) {
+             const {
+               profile: op
+             } = pp;
+             return (0, Bp.U)({
+               urlId: op.urlId,
+               name: op.player.name,
+               ranks: op.player.ranks,
+               socialLinks: op.socialLinks
+             })
+ ... (187 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L541` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1178) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L541)

```diff
-   37185: (TT, wT, NT) => {
+   37959: (pp, op, gp) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L543-L556` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1180) · [Before (L543-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L543-L556)

```diff
-       A: () => PT,
-       E: () => cT,
-       F: () => qT,
-       d: () => GT,
-       f: () => gT,
-       j: () => YT,
-       k: () => iT,
-       m: () => lT,
-       o: () => fT,
-       r: () => ET,
-       s: () => LT,
-       w: () => UT,
-       x: () => KT,
-       z: () => jT
+       e: () => Up
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L558` → after: `L1182-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1182-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1182-L1192) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L558)

```diff
-     var dT = NT(46);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(6760),
+       Op = gp(1521),
+       Dp = gp(1875),
+       ap = gp(1954),
+       Bp = gp(2011),
+       Ip = gp(1840),
+       lp = gp(4374),
+       bp = gp(1607),
+       jp = gp(1620);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L560-L561` → after: `L1194-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1194-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1194-L1197) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L560-L561)

```diff
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L563-L570` → after: `L1199-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1199-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1199-L1202) · [Before (L563-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L563-L570)

```diff
-       rT = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       xT = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       YT = rT.filter((TT => "docsButton" !== TT)),
-       GT = xT.filter((TT => "aiHelperButton" !== TT)),
-       oT = "codeEditorTutorials",
-       VT = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
+       tiktok: {
+         icon: "tiktok",
+         color: "#0F0F0F",
+         name: "TikTok"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L572-L601` → after: `L1204-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1204-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1204-L1217) · [Before (L572-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L572-L601)

```diff
-       hT = {
-         welcome: "welcomeComplete",
-         docsOverview: "docsOverviewComplete",
-         aiHelperOverview: "aiHelperOverviewComplete"
-       };
-     let mT = null,
-       WT = null;
-     const BT = new Set,
-       FT = new Set;
-     let RT = null;
-     const ST = new Set,
-       AT = new Set;
- 
-     function DT() {
-       AT.forEach((TT => {
-         TT()
- ... (14 more removed lines; see GitHub link above)
+       instagram: {
+         icon: "instagram",
+         color: "#E1306C",
+         name: "Instagram"
+       },
+       twitter: {
+         icon: "x-twitter",
+         color: "#0F0F0F",
+         name: "X"
+       },
+       twitch: {
+         icon: "twitch",
+         color: "#9146FF",
+         name: "Twitch"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L603-L604` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1219) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L603-L604)

```diff
-       return mT
-     }
+     };
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L607-L643` → after: `L1222-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1222-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1222-L1236) · [Before (L607-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L607-L643)

```diff
-       const wT = MT();
-       wT[TT] || (mT = {
-         ...wT,
-         [TT]: !0
-       }, dT.i.setItem(oT, mT))
-     }
- 
-     function fT(TT) {
-       return "docsOverview" === TT ? rT : "aiHelperOverview" === TT ? xT : WT ? yT[WT] : []
-     }
- 
-     function kT(TT) {
-       return ("worldCodeButton" !== TT || !MT().worldCodeIntroShown) && !ST.has(TT)
-     }
- 
-     function XT(TT) {
- ... (21 more removed lines; see GitHub link above)
+       let {
+         platform: op
+       } = pp;
+       const gp = "youtube" === op;
+       return (0, jp.jsxs)("span", {
+         className: Tp()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: gp
+         }),
+         children: [gp && (0, jp.jsx)(lp.b, {
+           variant: "white"
+         }), !gp && (0, jp.jsx)(Dp.e, {
+           name: qp[op].icon,
+           kit: "brands"
+         })]
+       })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L647-L669` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1240-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1240-L1250) · [Before (L647-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L647-L669)

```diff
-       const wT = (RT ? [RT.name] : ["welcome", "docsOverview"]).find((wT => lT(wT) === TT));
-       if (!wT) return;
-       XT(wT).add(TT);
-       const NT = VT[TT];
-       NT && (uT(NT), RT || FT.add(TT)), null === lT(wT) && bT(wT), DT()
-     }
- 
-     function eT(TT, wT) {
-       const NT = fT(TT),
-         dT = XT(TT);
-       for (let yT = NT.indexOf(wT) - 1; yT >= 0; yT--)
-         if (dT.has(NT[yT]) && kT(NT[yT])) return NT[yT];
-       return null
-     }
- 
-     function LT(TT, wT) {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         platform: op,
+         link: gp,
+         editable: Zp,
+         userContext: Tp,
+         onLinksUpdated: lp
+       } = pp;
+       const {
+         t: ip
+       } = (0, Op.D)(), Up = qp[op];
+       if (!gp && !Zp) return null;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L671-L675` → after: `L1252-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1252-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1252-L1357) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L671-L675)

```diff
-     function iT(TT) {
-       bT(TT), "welcome" === TT && fT("welcome").forEach((TT => {
-         const wT = VT[TT];
-         wT && uT(wT)
-       })), DT()
+       function rp() {
+         var pp;
+         if (!Tp || !lp) return;
+         Ip.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: Up.name
+             }
+           },
+           prefixText: zp.n[op],
+           placeholderText: "playBloxd",
+           initialValue: null !== (pp = null === gp || void 0 === gp ? void 0 : gp.handle) && void 0 !== pp ? pp : "",
+           maxLength: 30,
+           submitText: "general:save",
+           secondaryButtonText: gp ? "general:remove" : void 0
+ ... (90 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L679-L691` → after: `L1361-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1361-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1361-L1382) · [Before (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L679-L691)

```diff
-       RT = {
-         name: TT,
-         stepsDone: new Set
-       }, DT()
-     }
- 
-     function KT() {
-       (RT || 0 !== BT.size || 0 !== FT.size) && (RT = null, BT.clear(), FT.clear(), DT())
-     }
- 
-     function jT(TT, wT) {
-       const NT = wT ? TT : WT === TT ? null : WT;
-       NT !== WT && (WT = NT, DT())
+       let {
+         socialLinks: op,
+         editable: gp = !1,
+         userContext: Zp,
+         onLinksUpdated: Tp
+       } = pp;
+       if (!gp && 0 === op.length) return null;
+       const Op = new Map(op.map((pp => [pp.platform, pp]))),
+         Dp = gp ? zp.k : op.map((pp => pp.platform));
+       return (0, jp.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, jp.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: Dp.map((pp => (0, jp.jsx)(ip, {
+             platform: pp,
+             link: Op.get(pp),
+ ... (6 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L693-L695` → after: `L1384-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1384-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1384-L1413) · [Before (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L693-L695)

```diff
- 
-     function PT(TT, wT) {
-       ST.has(TT) === wT && (wT ? ST.delete(TT) : ST.add(TT), DT())
+   },
+   41109: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       e: () => zp
+     });
+     var Zp = gp(64);
+     class Tp {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L699-L701` → after: `L1417-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1417-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1417-L1420) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L699-L701)

```diff
-       return AT.add(TT), () => {
-         AT.delete(TT)
-       }
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L704` → after: `L1423-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L1423-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/162.js#L1423-L1426) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/162.js#L704)

```diff
-   8915: () => {}
+   9166: () => {},
+   9170: pp => {
+     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 164];
+ export const ids = [163];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   8957: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => yT
+   37779: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       MetaInventoryTutorial: () => Lp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L37) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L8)

```diff
-     var dT = NT(1513);
+     gp(9166);
+     var Zp = gp(64),
+       Tp = gp(79),
+       zp = gp(2030),
+       Op = gp(18),
+       Dp = gp(11666),
+       ap = gp(1521),
+       Bp = gp(1954),
+       Ip = gp(1847),
+       lp = gp(37784),
+       bp = gp(1437),
+       jp = gp(6398),
+       qp = gp(9181),
+       Cp = gp(7213),
+       ip = gp(5173),
+       Up = gp(1407),
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L11-L24` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L40-L50) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L11-L24)

```diff
-       let {
-         href: wT,
-         children: NT
-       } = TT;
-       return (0, dT.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: wT,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [NT, " ", (0, dT.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       for (const gp of document.querySelectorAll(pp)) {
+         const pp = gp.getBoundingClientRect(),
+           Zp = pp.width > 0 && pp.height > 0 && (op || pp.bottom > 0 && pp.right > 0 && pp.top < window.innerHeight && pp.left < window.innerWidth),
+           Tp = "function" !== typeof gp.checkVisibility || gp.checkVisibility({
+             opacityProperty: !0,
+             visibilityProperty: !0
+           });
+         if (Zp && Tp) return gp
+       }
+       return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L50-L57` → after: `L57-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L57-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L57-L146) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L57)

```diff
-       } = (0, dT.G)();
-       return (0, rT.jsxs)(rT.Fragment, {
-         children: [TT("aiHelperSafetyCheck:notice"), " ", (0, rT.jsx)(yT.b, {
-           href: oT,
-           children: TT("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, rT.jsx)(yT.b, {
-           href: VT,
-           children: TT("aiHelperSafetyCheck:privacyPolicy")
+       } = (0, ap.D)(), {
+         userContext: gp
+       } = (0, bp.d)(), Lp = (0, ip.F)(gp), {
+         pathname: kp
+       } = (0, zp.r)(), {
+         gameState: Mp
+       } = (0, Op.m)(["gameState"]), np = (0, qp.g)(), [Xp, mp] = (0, Zp.useState)(null), [Wp, cp] = (0, Zp.useState)(!1), Gp = (0, Zp.useRef)(null), [wp, Pp] = (0, Zp.useState)(sp), Hp = null !== (pp = null === Lp || void 0 === Lp ? void 0 : Lp.items[Lp.items.length - 1]) && void … [truncated]
+       (0, Zp.useEffect)((() => {
+         if (mp(null), cp(!1), !Yp) return;
+         let pp = 0;
+         const op = () => {
+           const op = function(pp) {
+             if ("blockPass" === pp) {
+               const pp = Jp(Sp, !0);
+               return pp && {
+                 element: pp,
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L63-L71` → after: `L180-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L180-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L180-L193) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L63-L71)

```diff
-       const {
-         t: TT
-       } = (0, dT.G)();
-       return (0, rT.jsxs)(rT.Fragment, {
-         children: [TT("superBotXd:deepSeekNotice"), " ", (0, rT.jsx)(yT.b, {
-           href: xT,
-           children: TT("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       const pp = (0, zp.h)();
+       if (function() {
+           const [pp, op] = (0, Zp.useState)((() => Dp.NotificationProvider.hasPopup()));
+           return (0, Zp.useEffect)((() => {
+             const pp = () => {
+               op(Dp.NotificationProvider.hasPopup())
+             };
+             return pp(), Dp.NotificationProvider.subscribePopupChanges(pp)
+           }), []), pp
+         }()) return "other";
+       if (0 === pp.length) return null;
+       if ((0, Op.o)(pp)) return "hub";
+       const op = (0, Op.t)(pp);
+       return op === Tp.t.SETTINGS ? "settings" : op === Tp.t.SEASON_PASS && (0, ap.J)() ? "blockPass" : "other"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L75-L85` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L197-L198) · [Before (L75-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L75-L85)

```diff
-       const {
-         t: TT
-       } = (0, dT.G)();
-       return (0, rT.jsxs)(rT.Fragment, {
-         children: [TT("aiHelperChatGpt:notice"), " ", (0, rT.jsx)(yT.b, {
-           href: YT,
-           children: TT("aiHelperChatGpt:terms")
-         }), " ", (0, rT.jsx)(yT.b, {
-           href: GT,
-           children: TT("aiHelperChatGpt:privacyPolicy")
-         })]
+       zp.b.close({
+         gameState: "landingPage"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L89-L91` → after: `L202-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L202-L207) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L89-L91)

```diff
-   8944: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => iT
+   37784: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Fp,
+       e: () => Sp,
+       h: () => Rp,
+       i: () => qp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L93-L105` → after: `L209-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L209-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L209-L264) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L93-L105)

```diff
-     const dT = 36;
-     var yT = NT(78),
-       rT = NT(1414),
-       xT = NT(792),
-       YT = NT(890),
-       GT = NT(1828),
-       oT = NT(1693),
-       VT = NT(26),
-       hT = NT(2164),
-       mT = NT(5300),
-       WT = NT(5305),
-       BT = NT(5656),
-       FT = NT(1513);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(79),
+       Dp = gp(1854),
+       ap = gp(1954),
+       Bp = gp(1847),
+       Ip = gp(1631),
+       lp = gp(1521),
+       bp = gp(37793),
+       jp = gp(1620);
+ 
+     function qp(pp) {
+       const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
+       return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
+         gp((0, bp.p)(pp))
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L109` → after: `L268-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L268-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L268-L272) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L109)

```diff
-         allowsPersonalizedAds: wT
+         tutorial: op,
+         step: gp,
+         text: Zp,
+         waitForClick: Tp = !1,
+         onPrevious: zp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L112-L220` → after: `L278-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L278-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L278-L301) · [Before (L112-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L112-L220)

```diff
-         children: [(0, FT.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, FT.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, FT.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, FT.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, FT.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, FT.jsxs)("table", {
-           children: [(0, FT.jsxs)("tr", {
-             children: [(0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "Type of Cookie"
-               })
- ... (93 more removed lines; see GitHub link above)
+         children: [(0, jp.jsx)("div", {
+           className: "TutorialStepText",
+           children: Zp
+         }), (0, jp.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
+             },
+             children: Op("tutorial:back")
+           }), !Tp && (0, jp.jsx)(ap.d, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, bp.e)(gp)
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L228` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L310-L311) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L228)

```diff
-         allowsPersonalizedAds: wT
+         rect: op,
+         margin: gp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L231-L583` → after: `L318-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L318-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L318-L349) · [Before (L231-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L231-L583)

```diff
-         children: [(0, FT.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, FT.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, FT.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, FT.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, FT.jsxs)("table", {
-           children: [(0, FT.jsxs)("tr", {
-             children: [(0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "Type of Information"
-               })
-             }), (0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
- ... (337 more removed lines; see GitHub link above)
+         children: [(0, jp.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: Zp
+           }
+         }), (0, jp.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: Tp,
+             left: 0,
+             right: 0,
+             bottom: 0
+           }
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L591` → after: `L356-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L356-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L356-L362) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L591)

```diff
-         allowsPersonalizedAds: wT
+         target: op,
+         placement: gp,
+         boxRef: Zp,
+         className: ap,
+         spotlight: Ip = !0,
+         spotlightMargin: lp = Vp,
+         children: bp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L593-L1070` → after: `L364-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L364-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L364-L427) · [Before (L593-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L593-L1070)

```diff
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, FT.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, FT.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, FT.jsxs)("table", {
-           children: [(0, FT.jsxs)("tr", {
-             children: [(0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "What They Collect"
- ... (462 more removed lines; see GitHub link above)
+       const {
+         getArrowProps: qp,
+         getTooltipProps: Cp,
+         setTooltipRef: ip,
+         setTriggerRef: Up,
+         update: rp
+       } = (0, Dp.d)({
+         placement: gp,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, lp]
+       });
+       (0, zp.useLayoutEffect)((() => {
+         Up(op)
+ ... (48 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1075-L1250` → after: `L473-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L473-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L473-L490) · [Before (L1075-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1075-L1250)

```diff
-     const MT = {
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
- ... (160 more removed lines; see GitHub link above)
+   },
+   11666: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => jp,
+       e: () => bp,
+       h: () => Tp.i,
+       l: () => Tp.k,
+       o: () => Tp.n,
+       p: () => Tp.p
+     });
+     var Zp = gp(3117),
+       Tp = gp(1631);
+     const zp = pp => {
+         const op = [];
+         let gp = pp;
+         for (; gp && gp !== document.body;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1253-L1508` → after: `L494-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L494-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L494-L535) · [Before (L1253-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1253-L1508)

```diff
-       uT = {
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
- ... (240 more removed lines; see GitHub link above)
+       Op = (pp, op) => {
+         const gp = ((pp, op) => {
+           const gp = Math.max(pp.length, op.length);
+           for (let zp = 0; zp < gp; zp++) {
+             var Zp, Tp;
+             const gp = (null !== (Zp = pp[zp]) && void 0 !== Zp ? Zp : 0) - (null !== (Tp = op[zp]) && void 0 !== Tp ? Tp : 0);
+             if (0 !== gp) return gp
+           }
+           return 0
+         })(zp(pp), zp(op));
+         if (0 !== gp) return gp > 0;
+         if (pp.contains(op)) return !1;
+         if (op.contains(pp)) return !0;
+         const Zp = pp.compareDocumentPosition(op);
+         return !!(Zp & Node.DOCUMENT_POSITION_PRECEDING) || !(Zp & Node.DOCUMENT_POSITION_FOLLOWING) && null
+       },
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1511` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L582-L588) · [Before (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1511)

```diff
-     new Set;
+     let bp = null,
+       jp = null;
+     const qp = new Set,
+       Cp = new Set;
+     let ip = null;
+     const Up = new Set,
+       rp = new Set;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1513-L1514` → after: `L590-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L590-L593) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1513-L1514)

```diff
-     function fT(TT, wT) {
-       return TT.replace(/^the /, "").localeCompare(wT.replace(/^the /, ""))
+     function dp() {
+       rp.forEach((pp => {
+         pp()
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1521-L1546` → after: `L597-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L597-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L597-L605) · [Before (L1521-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1521-L1546)

```diff
-       const {
-         countries: TT,
-         subdivisions: wT
-       } = function(TT) {
-         const wT = [],
-           NT = [];
-         for (const [dT, yT] of Object.entries(MT))
-           if ("bySubdivision" === yT.status) {
-             const wT = Object.entries(uT).filter((wT => {
-               let [NT, yT] = wT;
-               return NT.startsWith(`${dT}-`) && TT(yT)
-             })).map((TT => {
-               let [, wT] = TT;
-               return wT.name
-             }));
-             wT.length > 0 && NT.push({
- ... (10 more removed lines; see GitHub link above)
+       if (!bp) {
+         const pp = Zp.j.getItem(Bp);
+         bp = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof pp && null !== pp ? pp : {}
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1548-L1566` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L607-L608) · [Before (L1548-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1548-L1566)

```diff
-       }((TT => {
-         let {
-           status: wT
-         } = TT;
-         return "off" === wT
-       }));
-       return (0, FT.jsxs)("ul", {
-         children: [(0, FT.jsxs)("li", {
-           children: ["Countries and territories: ", kT.format(TT), "."]
-         }), wT.map((TT => {
-           let {
-             country: wT,
-             names: NT
-           } = TT;
-           return (0, FT.jsxs)("li", {
-             children: ["In ", wT, ": ", kT.format(NT), "."]
- ... (3 more removed lines; see GitHub link above)
+       }
+       return bp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1569-L1603` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L611-L616) · [Before (L1569-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1569-L1603)

```diff
-     function UT() {
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, FT.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, FT.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, FT.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, FT.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, FT.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, FT.jsx)("p", {
- ... (19 more removed lines; see GitHub link above)
+     function vp(pp) {
+       const op = Vp();
+       op[pp] || (bp = {
+         ...op,
+         [pp]: !0
+       }, Zp.j.setItem(Bp, bp))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1606-L1615` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L619-L620) · [Before (L1606-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1606-L1615)

```diff
-     function lT() {
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, FT.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, FT.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+     function Sp(pp) {
+       return "docsOverview" === pp ? zp : "aiHelperOverview" === pp ? Op : jp ? Tp[jp] : []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1618-L1698` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L623-L624) · [Before (L1618-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1618-L1698)

```diff
-     function bT() {
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, FT.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, FT.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, FT.jsxs)("ul", {
-           children: [(0, FT.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, FT.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, FT.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, FT.jsx)("li", {
- ... (65 more removed lines; see GitHub link above)
+     function Rp(pp) {
+       return ("worldCodeButton" !== pp || !Vp().worldCodeIntroShown) && !Up.has(pp)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1702-L1741` → after: `L628-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L628-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L628-L638) · [Before (L1702-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1702-L1741)

```diff
-       let {
-         section: wT
-       } = TT;
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsxs)("h3", {
-           children: [wT, " The AI Helper in the Code Editor"]
-         }), (0, FT.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, FT.jsxs)("ul", {
-           children: [(0, FT.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: AT.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, FT.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       var op;
+       return (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp ? ip.stepsDone : qp
+     }
+ 
+     function Ap(pp, op) {
+       if (! function(pp) {
+           return ip ? ip.name === pp : "welcome" === pp
+         }(pp) || !Rp(op) || Fp(pp).has(op)) return !1;
+       if (ip) return !0;
+       const gp = Ip[op];
+       return gp ? !Vp()[gp] || Cp.has(op) : !Vp()[lp[pp]]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1745-L1833` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L642-L643) · [Before (L1745-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1745-L1833)

```diff
-       let {
-         section: wT
-       } = TT;
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, FT.jsxs)("table", {
-           children: [(0, FT.jsxs)("tr", {
-             children: [(0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, FT.jsx)("td", {
-               children: (0, FT.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       var op;
+       return null !== (op = Sp(pp).find((op => Ap(pp, op)))) && void 0 !== op ? op : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1836-L1995` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L646-L648) · [Before (L1836-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1836-L1995)

```diff
-     function LT() {
-       const {
-         t: TT
-       } = (0, rT.G)(), wT = !(0, YT.shouldUseUkPrivacyPolicy)(), NT = WT.d ? "2.7" : "2.5";
-       return (0, FT.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, FT.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: TT("homePage:privacyPolicy")
-         }), (0, FT.jsx)("p", {
-           children: (0, FT.jsxs)("em", {
-             children: ["Last updated: ", mT.j.toLocaleDateString()]
-           })
-         }), (0, FT.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, FT.jsx)("h2", {
- ... (144 more removed lines; see GitHub link above)
+     function sp(pp) {
+       var op;
+       vp(lp[pp]), (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp && (ip = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L1998-L2015` → after: `L651-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L651-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L651-L687) · [Before (L1998-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L1998-L2015)

```diff
-     function ET() {
-       const {
-         adMobPrivacyOptionsRequired: TT
-       } = (0, VT.i)(["adMobPrivacyOptionsRequired"]);
-       if (!TT) return null;
-       return (0, FT.jsx)(GT.f, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await hT.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (TT) {
-               console.error("Failed to open AdMob privacy options:", TT)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Jp(pp) {
+       const op = (ip ? [ip.name] : ["welcome", "docsOverview"]).find((op => yp(op) === pp));
+       if (!op) return;
+       Fp(op).add(pp);
+       const gp = Ip[pp];
+       gp && (vp(gp), ip || Cp.add(pp)), null === yp(op) && sp(op), dp()
+     }
+ 
+     function Lp(pp, op) {
+       const gp = Sp(pp),
+         Zp = Fp(pp);
+       for (let Tp = gp.indexOf(op) - 1; Tp >= 0; Tp--)
+         if (Zp.has(gp[Tp]) && Rp(gp[Tp])) return gp[Tp];
+       return null
+     }
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2019-L2035` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L691) · [Before (L2019-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L2019-L2035)

```diff
-       return (0, yT.useEffect)((() => {
-         const TT = window.location.hash.slice(1);
-         var wT;
-         "" !== TT && (null === (wT = document.getElementById(TT)) || void 0 === wT || wT.scrollIntoView())
-       }), []), (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, xT.isDiscordClient)() && (0, FT.jsx)(FT.Fragment, {
-           children: (0, FT.jsx)(GT.f, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, oT.n)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, FT.jsx)(ET, {}), (0, FT.jsx)(BT.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, FT.jsx)(LT, {})]
- ... (1 more removed lines; see GitHub link above)
+       (ip || 0 !== qp.size || 0 !== Cp.size) && (ip = null, qp.clear(), Cp.clear(), dp())
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2037` → after: `L693-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L693-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/163.js#L693-L709) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/163.js#L2037)

```diff
-   }
+ 
+     function Wp(pp, op) {
+       const gp = op ? pp : jp === pp ? null : jp;
+       gp !== jp && (jp = gp, dp())
+     }
+ 
+     function cp(pp, op) {
+       Up.has(pp) === op && (op ? Up.delete(pp) : Up.add(pp), dp())
+     }
+ 
+     function Gp(pp) {
+       return rp.add(pp), () => {
+         rp.delete(pp)
+       }
+     }
+   },
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164];
+ export const ids = [164, 165];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L27) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8951: (TT, wT, NT) => {
+   9201: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp
+     });
+     var Zp = gp(1620);
+ 
+     function Tp(pp) {
+       let {
+         href: op,
+         children: gp
+       } = pp;
+       return (0, Zp.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: op,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L33) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L10)

```diff
-       g: () => VT,
+       i: () => Ip,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L12-L13` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L35-L36) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L12-L13)

```diff
-       n: () => GT,
-       q: () => YT
+       l: () => ap,
+       o: () => Dp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L38-L40) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L15-L17)

```diff
-     var dT = NT(1414),
-       yT = NT(8957),
-       rT = NT(1513);
+     var Zp = gp(1521),
+       Tp = gp(9201),
+       zp = gp(1620);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L50) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L27)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L52) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L29)

```diff
-         children: [TT("aiHelperSafetyCheck:notice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L55) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L32)

```diff
-         }), " ", (0, rT.jsx)(yT.b, {
+         }), " ", (0, zp.jsx)(Tp.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L65) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L42)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L67) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L44)

```diff
-         children: [TT("superBotXd:deepSeekNotice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("superBotXd:deepSeekNotice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L77) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L54)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L79) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L56)

```diff
-         children: [TT("aiHelperChatGpt:notice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("aiHelperChatGpt:notice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/164.js#L82) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/164.js#L59)

```diff
-         }), " ", (0, rT.jsx)(yT.b, {
+         }), " ", (0, zp.jsx)(Tp.d, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [164, 165, 695];
+ export const ids = [165];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L27)

```diff
-   8957: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => yT
-     });
-     var dT = NT(1513);
- 
-     function yT(TT) {
-       let {
-         href: wT,
-         children: NT
-       } = TT;
-       return (0, dT.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: wT,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   9197: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L33` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L33)

```diff
-       g: () => VT,
+       i: () => Ip,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L35-L36` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L12-L13) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L35-L36)

```diff
-       n: () => GT,
-       q: () => YT
+       l: () => ap,
+       o: () => Dp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L15-L17) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L38-L40)

```diff
-     var dT = NT(1414),
-       yT = NT(8957),
-       rT = NT(1513);
+     var Zp = gp(1521),
+       Tp = gp(9201),
+       zp = gp(1620);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L27) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L50)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L29) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L52)

```diff
-         children: [TT("aiHelperSafetyCheck:notice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L32) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L55)

```diff
-         }), " ", (0, rT.jsx)(yT.b, {
+         }), " ", (0, zp.jsx)(Tp.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L42) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L65)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L44) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L67)

```diff
-         children: [TT("superBotXd:deepSeekNotice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("superBotXd:deepSeekNotice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L54) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L77)

```diff
-       } = (0, dT.G)();
+       } = (0, Zp.D)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L56) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L79)

```diff
-         children: [TT("aiHelperChatGpt:notice"), " ", (0, rT.jsx)(yT.b, {
+         children: [pp("aiHelperChatGpt:notice"), " ", (0, zp.jsx)(Tp.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/165.js#L59) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/165.js#L82)

```diff
-         }), " ", (0, rT.jsx)(yT.b, {
+         }), " ", (0, zp.jsx)(Tp.d, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166];
+ export const ids = [165, 166, 709];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   8963: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => rT
+   9201: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L9)

```diff
-     var dT = NT(1414),
-       yT = NT(1513);
+     var Zp = gp(1620);
+ 
+     function Tp(pp) {
+       let {
+         href: op,
+         children: gp
+       } = pp;
+       return (0, Zp.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: op,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [gp, " ", (0, Zp.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L14-L238` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L50-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/166.js#L50-L84) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/166.js#L14-L238)

```diff
-       } = (0, dT.G)();
-       return (0, yT.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, yT.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: TT("homePage:termsOfService")
-         }), (0, yT.jsx)("p", {
-           children: (0, yT.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, yT.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, yT.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, yT.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (209 more removed lines; see GitHub link above)
+       } = (0, Zp.D)();
+       return (0, zp.jsxs)(zp.Fragment, {
+         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
+           href: Bp,
+           children: pp("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, zp.jsx)(Tp.d, {
+           href: Ip,
+           children: pp("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function bp() {
+       const {
+         t: pp
+       } = (0, Zp.D)();
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   8966: (TT, wT, NT) => {
+   9204: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L16` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L16)

```diff
-     var dT = NT(1842),
-       yT = NT(78),
-       rT = NT(129),
-       xT = NT(1901),
-       YT = NT(421),
-       GT = NT(425),
-       oT = NT(2341);
-     const VT = new URL(YT.n[GT.c.PRODUCTION]).origin;
-     var hT = NT(1513);
+     var Zp = gp(1521),
+       Tp = gp(1620);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L19-L40` → after: `L12-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L12-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/167.js#L12-L239) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/167.js#L19-L40)

```diff
-       const TT = (0, xT.F)();
-       return (0, yT.useEffect)((() => {
-         const wT = rT.currentUrl.getSearchParam("code");
-         rT.currentUrl.removeSearchParam("code"), null === wT && (console.error("No authorization code found in the URL"), window.close());
-         const NT = {
-           type: `oauth_authentication_${TT.providerName}`,
-           code: wT
-         };
-         for (const TT of (yT = window.location.origin) === VT ? [yT, `https://${oT.c}`] : [yT]) {
-           var dT;
-           null === (dT = window.opener) || void 0 === dT || dT.postMessage(NT, TT)
-         }
-         var yT;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: pp
+       } = (0, Zp.D)();
+       return (0, Tp.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Tp.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: pp("homePage:termsOfService")
+         }), (0, Tp.jsx)("p", {
+           children: (0, Tp.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, Tp.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Tp.jsx)("h3", {
+           children: "1. General Information"
+ ... (212 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   8968: (TT, wT, NT) => {
+   9209: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L25` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L9) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L25)

```diff
-     var dT = NT(78),
-       yT = NT(1901),
-       rT = NT(1318),
-       xT = NT.n(rT),
-       YT = NT(425),
-       GT = NT(8980),
-       oT = NT(1763),
-       VT = NT(1891),
-       hT = NT(6527),
-       mT = NT(1828),
-       WT = NT(5122),
-       BT = NT(6531),
-       FT = NT(2139),
-       RT = NT(6524),
-       ST = NT(1337),
-       AT = NT(26),
- ... (2 more removed lines; see GitHub link above)
+     var Zp = gp(1962),
+       Tp = gp(64),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L27-L170` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/168.js#L11-L16) · [Before (L27-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/168.js#L27-L170)

```diff
-       fT = NT(1414),
-       kT = NT(1842),
-       XT = NT(414),
-       UT = NT(8975),
-       lT = NT(8983),
-       bT = NT(1501),
-       gT = NT(1513);
- 
-     function eT(TT) {
-       let {
-         pack: wT,
-         view: NT,
-         favourite: dT,
-         notice: yT
-       } = TT;
-       const {
- ... (128 more removed lines; see GitHub link above)
+       Op = gp(2030),
+       Dp = gp(430),
+       ap = gp(432),
+       Bp = gp(2453);
+     const Ip = new URL(Dp.r[ap.e.PRODUCTION]).origin;
+     var lp = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L173-L211` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/168.js#L19-L39) · [Before (L173-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/168.js#L173-L211)

```diff
-       var TT, wT, NT, rT;
-       const {
-         t: kT
-       } = (0, fT.G)(), XT = (0, VT.useNavigatePreserveSearch)(), lT = (0, yT.z)(), {
-         userContext: bT,
-         isUserContextUpdating: eT
-       } = (0, ST.b)(), [iT, PT] = (0, LT.h)(), [qT, zT] = (0, LT.d)(), sT = (0, dT.useRef)(!1), [aT, pT] = (0, hT.n)(), nT = (0, UT.E)(aT), [vT, JT] = (0, dT.useState)(null !== (TT = nT.searchQuery) && void 0 !== TT ? TT : ""), OT = (0, dT.useRef)(null), {
-         searchQuery: CT
-       } = nT;
-       (0, dT.useEffect)((() => {
-         JT(null !== CT && void 0 !== CT ? CT : ""), OT.current && (OT.current.value = null !== CT && void 0 !== CT ? CT : "")
-       }), [CT]);
-       const [ZT, IT] = (0, dT.useState)(null), [tT, QT] = (0, dT.useState)(!1), [HT, Tw] = (0, dT.useState)(!1), [ww, Nw] = (0, dT.useState)(0), dw = (0, dT.useRef)(0), yw = JSON.stringify(nT), rw = (0, UT.o)();
- 
-       function xw() {
-         null !== rw ? (XT(rw), AT.b.set({
- ... (23 more removed lines; see GitHub link above)
+       const pp = (0, Op.x)();
+       return (0, Tp.useEffect)((() => {
+         const op = zp.currentUrl.getSearchParam("code");
+         zp.currentUrl.removeSearchParam("code"), null === op && (console.error("No authorization code found in the URL"), window.close());
+         const gp = {
+           type: `oauth_authentication_${pp.providerName}`,
+           code: op
+         };
+         for (const pp of (Tp = window.location.origin) === Ip ? [Tp, `https://${Bp.d}`] : [Tp]) {
+           var Zp;
+           null === (Zp = window.opener) || void 0 === Zp || Zp.postMessage(gp, pp)
+         }
+         var Tp;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L9)

```diff
-   8988: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       d: () => WT,
-       h: () => hT,
-       l: () => BT
+   9218: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => cp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L11-L18` → after: `L8-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L8-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L170) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L11-L18)

```diff
-     var dT = NT(78),
-       yT = NT(8980),
-       rT = NT(1876),
-       xT = NT(8975),
-       YT = NT(8997),
-       GT = NT(1337);
-     const oT = "shaderPackListingView",
-       VT = "shaderPackListingFilterOpen";
+     var Zp = gp(64),
+       Tp = gp(2030),
+       zp = gp(1396),
+       Op = gp.n(zp),
+       Dp = gp(432),
+       ap = gp(9230),
+       Bp = gp(1875),
+       Ip = gp(2023),
+       lp = gp(6694),
+       bp = gp(1954),
+       jp = gp(5319),
+       qp = gp(6697),
+       Cp = gp(2279),
+       ip = gp(6689),
+       Up = gp(1437),
+       rp = gp(1401),
+ ... (147 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L21-L36` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L173) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L21-L36)

```diff
-       var TT;
-       const [wT, NT] = (0, YT.c)(oT, yT.E[0]);
-       return [null !== (TT = yT.E.find((TT => TT === wT))) && void 0 !== TT ? TT : yT.E[0], NT]
-     }
- 
-     function mT() {
-       (0, dT.useEffect)((() => () => {
-         window.location.pathname.startsWith(xT.R) || (0, xT.n)()
-       }), [])
-     }
- 
-     function WT() {
-       return (0, YT.c)(VT, !1)
-     }
- 
-     function BT() {
+       var pp, op, gp, zp;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L40-L42` → after: `L179-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L179-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L179-L193) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L40-L42)

```diff
-       } = (0, GT.b)(), [NT, yT] = (0, dT.useState)(null), xT = (0, dT.useRef)(new Set);
- 
-       function YT(TT, wT) {
+       } = (0, Up.d)(), [np, cp] = (0, kp.j)(), [Gp, wp] = (0, kp.g)(), Pp = (0, Zp.useRef)(!1), [Hp, Yp] = (0, lp.i)(), xp = (0, Ap.C)(Hp), [Qp, Ep] = (0, Zp.useState)(null !== (pp = xp.searchQuery) && void 0 !== pp ? pp : ""), hp = (0, Zp.useRef)(null), {
+         searchQuery: tp
+       } = xp;
+       (0, Zp.useEffect)((() => {
+         Ep(null !== tp && void 0 !== tp ? tp : ""), hp.current && (hp.current.value = null !== tp && void 0 !== tp ? tp : "")
+       }), [tp]);
+       const [ep, fp] = (0, Zp.useState)(null), [Kp, Np] = (0, Zp.useState)(!1), [po, oo] = (0, Zp.useState)(!1), [go, Zo] = (0, Zp.useState)(0), To = (0, Zp.useRef)(0), zo = JSON.stringify(xp), Oo = (0, Ap.k)();
+ 
+       function Do() {
+         null !== Oo ? (Fp(Oo), rp.b.openPage(Dp.t.SETTINGS, {
+           openSettingsCategory: "jb"
+         })) : Fp("/")
+       }
+ 
+       function ao(pp) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L44-L45` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L195-L199) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L44-L45)

```diff
-           const dT = new Set(NT);
-           return wT ? dT.add(TT) : dT.delete(TT), dT
+           (0, Ap.cb)(op, {
+             ...xp,
+             pageNumber: 1,
+             ...pp
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L48` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L202-L212) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L48)

```diff
-       return (0, dT.useEffect)((() => {
+ 
+       function Bo() {
+         const pp = Qp.trim() || null;
+         ao({
+           searchQuery: pp,
+           ...null !== pp && !Pp.current && (0, Ap.l)(xp) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, ip.e)(Do), (0, kp.d)(), (0, Zp.useEffect)((() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L50-L52` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L214-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L214-L238) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L50-L52)

```diff
-         let NT = !1;
-         return rT.e.getFavouriteShaderPacks(TT).then((TT => {
-           NT || yT(new Set(TT))
+         const pp = ++To.current,
+           op = JSON.parse(zo);
+         Np(!0), oo(!1), async function(pp) {
+           if ("mine" === pp.section) return {
+             kind: "owned",
+             packs: await dp.d.getOwnedShaderPacks(sp)
+           };
+           const op = "favourites" === pp.section,
+             gp = op && (0, Ap.l)(pp),
+             Zp = await dp.d.getShaderPacks(sp, {
+               sort: op ? Ap.f : pp.sort,
+               features: gp ? [] : pp.withFeatures,
+               withoutFeatures: gp ? [] : pp.withoutFeatures,
+               searchQuery: pp.searchQuery,
+               pageNumber: pp.pageNumber,
+               pageSize: mp,
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L54-L67` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L240-L253) · [Before (L54-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L54-L67)

```diff
-           console.error("Failed to get favourite shader packs", TT), NT || yT(new Set)
-         })), () => {
-           NT = !0
-         }
-       }), [TT, wT]), {
-         isFavourite: TT => null === NT ? null : NT.has(TT),
-         toggle: function(wT) {
-           if (null === NT || xT.current.has(wT)) return;
-           xT.current.add(wT);
-           const dT = !NT.has(wT);
-           YT(wT, dT), (dT ? rT.e.favouriteShaderPack(TT, wT) : rT.e.unfavouriteShaderPack(TT, wT)).catch((TT => {
-             console.error("Failed to change a favourite shader pack", TT), YT(wT, !dT)
-           })).finally((() => {
-             xT.current.delete(wT)
+           To.current === pp && (console.error("Failed to get shader packs", op), fp(null), oo(!0))
+         })).finally((() => {
+           To.current === pp && Np(!1)
+         }))
+       }), [zo, sp, Lp, go]);
+       const [Io, bo] = (0, Zp.useState)(null), jo = null !== (gp = null === (zp = ("listing" === (null === ep || void 0 === ep ? void 0 : ep.kind) ? ep.page.results : (null !== (op = null === ep || void 0 === ep ? void 0 : ep.packs) && void 0 !== op ? op : []).flatMap((pp => pp.l … [truncated]
+       (0, Zp.useEffect)((() => {
+         null !== jo && bo(jo)
+       }), [jo]);
+       const qo = "mine" === xp.section,
+         Co = (0, Ap.p)(sp),
+         io = pp => {
+           "explore" !== xp.section && (pp.stopPropagation(), pp.preventDefault(), ao({
+             section: "explore"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L69-L70` → after: `L255-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L255-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L255-L431) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L69-L70)

```diff
-         }
-       }
+         };
+       return (0, Jp.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, Jp.jsx)(bp.b, {
+           onClick: Do,
+           children: Rp(null === Oo ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, Jp.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, Jp.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, Jp.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Rp("shaderPackListing:title")
+             }), (0, Jp.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, Jp.jsx)("div", {
+ ... (161 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L73` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L434) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L73)

```diff
-   8975: (TT, wT, NT) => {
+   9233: (pp, op, gp) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L75-L99` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L436) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L75-L99)

```diff
-       $: () => YT,
-       B: () => ST,
-       E: () => bT,
-       G: () => VT,
-       J: () => eT,
-       L: () => FT,
-       N: () => qT,
-       O: () => jT,
-       R: () => xT,
-       V: () => PT,
-       X: () => GT,
-       db: () => cT,
-       e: () => AT,
-       f: () => UT,
-       fb: () => KT,
-       ib: () => DT,
- ... (9 more removed lines; see GitHub link above)
+       d: () => Dp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L101-L105` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L438-L441) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L101-L105)

```diff
-     var dT = NT(8980),
-       yT = NT(714),
-       rT = NT(6527);
-     const xT = "/shader-packs",
-       YT = `${xT}/publish`;
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1521),
+       Op = gp(1620);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L108-L237` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L444-L447) · [Before (L108-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L108-L237)

```diff
-       return `${xT}/${encodeURIComponent(TT)}`
-     }
-     let oT = null;
- 
-     function VT(TT) {
-       oT = TT
-     }
- 
-     function hT() {
-       return oT
-     }
- 
-     function mT() {
-       oT = null
-     }
- 
- ... (114 more removed lines; see GitHub link above)
+       let {
+         item: op,
+         className: gp
+       } = pp;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L239-L259` → after: `L449-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L449-L454) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L239-L259)

```diff
-         pending: xT
-       } = TT;
-       if (null === TT.brokenError || xT && !xT.error || rT.push({
-           tone: "warning",
-           text: yT("shaderPackListing:ownerBroken"),
-           detail: TT.brokenError
-         }), null !== xT && void 0 !== xT && xT.error) rT.push({
-         tone: "warning",
-         text: yT(wT ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, dT.m)(xT.error) ? null : xT.error
-       });
-       else if (xT) {
-         const TT = null === xT.renderNotBefore ? 0 : xT.renderNotBefore - NT,
-           dT = String(Math.ceil(TT / 6e4)),
-           YT = yT(wT ? TT > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : TT > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: dT
- ... (5 more removed lines; see GitHub link above)
+         t: Zp
+       } = (0, zp.D)();
+       return null === op.renderId || op.previewsOutdated ? (0, Op.jsx)("div", {
+         className: Tp()("ShaderPackPreviewsNotice", gp),
+         children: (0, Op.jsx)("span", {
+           children: Zp(null === op.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L261-L274` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L456) · [Before (L261-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L261-L274)

```diff
-       }
-       return TT.listed || rT.push({
-         tone: "info",
-         text: yT("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), rT
-     }
- 
-     function qT(TT) {
-       return Math.max(1, Math.round(TT / 1024))
-     }
- 
-     function zT(TT, wT, NT) {
-       return TT instanceof yT.e && TT.errorMessageForUser ? TT.errorMessageForUser : wT(NT)
+       }) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L277` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L459) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L277)

```diff
-   8997: (TT, wT, NT) => {
+   9258: (pp, op, gp) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L279` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L461) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L279)

```diff
-       c: () => rT
+       e: () => Bp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L281-L339` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L463-L468) · [Before (L281-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L281-L339)

```diff
-     var dT = NT(78),
-       yT = NT(46);
- 
-     function rT(TT, wT) {
-       var NT;
-       const [rT, xT] = (0, dT.useState)(null !== (NT = yT.i.getItem(TT)) && void 0 !== NT ? NT : wT);
-       return [rT, wT => {
-         yT.i.setItem(TT, wT), xT(wT)
-       }]
-     }
-   },
-   8980: (TT, wT, NT) => {
-     NT.d(wT, {
-       A: () => fT,
-       B: () => rT,
-       C: () => YT,
- ... (43 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(9230),
+       Op = gp(1521),
+       Dp = gp(9224),
+       ap = gp(1620);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L342-L379` → after: `L471-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L471-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/169.js#L471-L503) · [Before (L342-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/169.js#L342-L379)

```diff
-       const wT = TT,
-         NT = null === wT || void 0 === wT ? void 0 : wT.files;
-       return "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.apiVersion) && "string" === typeof wT.name && (null === wT.author || "string" === typeof wT.author) && (void 0 === wT.keepCircleShadows || "boolean" === typeof wT.keepCircleShadows) && "object" === typeof … [truncated]
-     }
- 
-     function BT(TT, wT) {
-       return {
-         apiVersion: wT.apiVersion,
-         name: TT.name,
-         author: TT.ownerName,
-         description: TT.description || null,
-         keepCircleShadows: !0 === wT.keepCircleShadows
-       }
-     }
-     const FT = "Bloxdhub",
-       RT = "https://bloxdhub.com/shaders";
- ... (22 more removed lines; see GitHub link above)
+       let {
+         selected: op,
+         onSelect: gp,
+         imageUrl: Zp
+       } = pp;
+       const {
+         t: Bp
+       } = (0, Op.D)();
+       return (0, ap.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: zp.F.map((pp => {
+           const zp = Zp(pp);
+           return (0, ap.jsxs)("button", {
+             type: "button",
+             "aria-pressed": pp === op,
+             className: Tp()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L6)

```diff
-   42383: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       ShaderPackCategory: () => Nw
+   9241: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => bp,
+       g: () => jp,
+       j: () => lp,
+       n: () => qp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L106` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L11-L18) · [Before (L8-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L106)

```diff
-     var dT = NT(78),
-       yT = NT(1828),
-       rT = NT(1414),
-       xT = NT(120),
-       YT = NT(9037),
-       GT = NT(997),
-       oT = NT(5397),
-       VT = NT(9068),
-       hT = NT(9057),
-       mT = NT(5418),
-       WT = NT(9064),
-       BT = NT(5427),
-       FT = NT(8975),
-       RT = NT(9088),
-       ST = NT(4767),
-       AT = NT(7462),
- ... (83 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(9230),
+       zp = gp(2011),
+       Op = gp(9224),
+       Dp = gp(9249),
+       ap = gp(1437);
+     const Bp = "shaderPackListingView",
+       Ip = "shaderPackListingFilterOpen";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L109-L112` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L21-L23) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L109-L112)

```diff
-       const {
-         gameState: TT
-       } = (0, LT.i)(["gameState"]);
-       return "landingPage" === TT || "studio" === TT ? "inPlace" : xT.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+       var pp;
+       const [op, gp] = (0, Dp.c)(Bp, Tp.F[0]);
+       return [null !== (pp = Tp.F.find((pp => pp === op))) && void 0 !== pp ? pp : Tp.F[0], gp]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L116-L200` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L27-L29) · [Before (L116-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L116-L200)

```diff
-       const {
-         pathname: TT,
-         search: wT
-       } = (0, gT.z)();
-       return function() {
-         let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${TT}${wT}`;
-         (0, FT.G)(NT), (0, iT.i)()
-       }
-     }
- 
-     function qT(TT) {
-       const wT = PT(),
-         NT = (0, eT.useNavigatePreserveSearch)(),
-         yT = (0, dT.useRef)(!1);
-       return dT => {
-         if ("newTab" !== TT) return "inPlace" === TT ? (wT(), void NT(dT)) : void(yT.current || (yT.current = !0, async function() {
- ... (69 more removed lines; see GitHub link above)
+       (0, Zp.useEffect)((() => () => {
+         window.location.pathname.startsWith(Op.Q) || (0, Op.j)()
+       }), [])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L203-L320` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L32-L33) · [Before (L203-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L203-L320)

```diff
-     function ZT(TT) {
-       var wT, NT;
-       let {
-         stored: dT,
-         checking: yT,
-         webGpuUsable: rT,
-         changePending: xT,
-         compiler: YT,
-         t: GT
-       } = TT;
-       const oT = function(TT, wT, NT, dT, yT) {
-           const rT = (0, VT.storedPackOutcome)(TT, yT);
-           return "none" === rT.kind ? "noCompiler" === rT.reason ? wT ? "checking" : "noCompiler" : "presetOff" === rT.reason ? (0, VT.shaderPackNeedsCheck)(TT, yT) ? fT(wT, NT) : "failedRecheck" : "otherApiVersion" === rT.reason ? "wrongApiVersion" : "failed" : (0, DT.g)() ? "ha … [truncated]
-         }(dT, yT, rT, xT, YT),
-         mT = "failed" === oT || "failedRecheck" === oT,
-         WT = mT || "wrongApiVersion" === oT || "noCompiler" === oT,
- ... (102 more removed lines; see GitHub link above)
+     function jp() {
+       return (0, Dp.c)(Ip, !1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L323-L327` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L36) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L323-L327)

```diff
-     function Nw(TT) {
-       var wT;
-       let {
-         setApplySettingsCallback: NT
-       } = TT;
+     function qp() {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L329-L346` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L38-L46) · [Before (L329-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L329-L346)

```diff
-         t: ST
-       } = (0, rT.G)(), AT = qT(jT()), [DT, MT] = (0, dT.useState)(null), [fT, UT] = (0, dT.useState)(null), [gT, eT] = (0, dT.useState)(null), [LT, ET] = (0, dT.useState)(null), [iT] = (0, dT.useState)(GT.n), [cT, KT] = (0, dT.useState)(!1), [PT, sT] = (0, dT.useState)(!0), [aT,  … [truncated]
-         loading: OT,
-         error: CT,
-         setError: Nw,
-         onFiles: dw
-       } = (0, bT.f)((async TT => {
-         const wT = await (0, YT.loadPageShaderPackCompiler)();
-         if (!wT) return void Nw(ST("shaderPack:compilerUnavailable"));
-         eT(wT);
-         const NT = (0, VT.toStoredShaderPack)(TT, await (0, hT.h)(wT, TT.files));
-         (0, BT.noteShaderPackChosen)(), await (0, VT.saveShaderPack)(NT, wT) ? (UT(null), MT(NT), yw(DT, NT, wT)) : Nw(ST("shaderPack:saveFailed"))
-       }));
- 
-       function yw(TT, wT, dT) {
-         (function(TT, wT, NT, dT) {
- ... (2 more removed lines; see GitHub link above)
+         userContext: pp,
+         isUserContextUpdating: op
+       } = (0, ap.d)(), [gp, Tp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)(new Set);
+ 
+       function Dp(pp, op) {
+         Tp((gp => {
+           const Zp = new Set(gp);
+           return op ? Zp.add(pp) : Zp.delete(pp), Zp
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L348-L357` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L48-L49) · [Before (L348-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L348-L357)

```diff
-       async function rw(TT, wT) {
-         sT(!0), JT(TT), Nw(null), (0, BT.noteShaderPackChosen)();
-         try {
-           await wT()
-         } catch (NT) {
-           console.error("Failed to change the shader pack", NT), Nw(ST("shaderPack:unexpectedError"))
-         } finally {
-           sT(!1), JT(null)
-         }
-       }(0, dT.useEffect)((() => {
+       return (0, Zp.useEffect)((() => {
+         if (op) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L359-L379` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L51-L54) · [Before (L359-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L359-L379)

```diff
-         return async function() {
-           const wT = (0, xT.hasUsableWebGpuAdapter)(),
-             [NT, dT] = await Promise.all([(0, mT.g)(), (0, VT.loadOwnShaderPack)()]);
-           if (TT) return;
-           MT(NT), UT(dT), pT(!0), sT(!1);
-           const yT = null !== NT ? (0, YT.loadPageShaderPackCompiler)() : null,
-             rT = await wT;
-           if (TT) return;
-           ET(rT), rT || (0, HT.f)().then((wT => {
-             TT || KT(wT)
-           }));
-           const GT = await yT;
-           if (TT) return;
-           if (eT(GT), null === NT || null === GT) return;
-           const oT = await (0, WT.withCurrentPreset)(NT, GT),
-             BT = rT && !(0, tT.b)() && (0, VT.shaderPackNeedsCheck)(oT, GT) ? await (0, hT.d)(oT, GT) : oT;
- ... (5 more removed lines; see GitHub link above)
+         return zp.d.getFavouriteShaderPacks(pp).then((pp => {
+           gp || Tp(new Set(pp))
+         })).catch((pp => {
+           console.error("Failed to get favourite shader packs", pp), gp || Tp(new Set)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L383-L644` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L58-L68) · [Before (L383-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L383-L644)

```diff
-       }), []);
-       const xw = null !== vT && void 0 !== vT ? vT : PT ? null : uT(DT),
-         Yw = ww(DT),
-         Gw = null !== Yw && void 0 !== Yw ? Yw : fT,
-         ow = {
-           checking: aT,
-           webGpuUsable: LT,
-           changePending: (0, oT.d)(),
-           compiler: gT,
-           t: ST
-         };
-       return (0, XT.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, XT.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: ST("shaderPack:intro")
- ... (246 more removed lines; see GitHub link above)
+       }), [pp, op]), {
+         isFavourite: pp => null === gp ? null : gp.has(pp),
+         toggle: function(op) {
+           if (null === gp || Op.current.has(op)) return;
+           Op.current.add(op);
+           const Zp = !gp.has(op);
+           Dp(op, Zp), (Zp ? zp.d.favouriteShaderPack(pp, op) : zp.d.unfavouriteShaderPack(pp, op)).catch((pp => {
+             console.error("Failed to change a favourite shader pack", pp), Dp(op, !Zp)
+           })).finally((() => {
+             Op.current.delete(op)
+           }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L649` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L73) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L649)

```diff
-   8975: (TT, wT, NT) => {
+   9224: (pp, op, gp) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L654-L656` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L78-L80) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L654-L656)

```diff
-       G: () => VT,
-       J: () => eT,
-       L: () => FT,
+       F: () => Lp,
+       H: () => Cp,
+       K: () => Gp,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L658-L659` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L82-L84) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L658-L659)

```diff
-       O: () => jT,
-       R: () => xT,
+       Q: () => Op,
+       S: () => cp,
+       T: () => ap,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L661-L662` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L86-L89) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L661-L662)

```diff
-       X: () => GT,
-       db: () => cT,
+       W: () => Xp,
+       _: () => mp,
+       ab: () => dp,
+       cb: () => Jp,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L665-L666` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L92) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L665-L666)

```diff
-       fb: () => KT,
-       ib: () => DT,
+       g: () => ip,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L668-L670` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L94-L95) · [Before (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L668-L670)

```diff
-       jb: () => gT,
-       n: () => mT,
-       o: () => hT,
+       k: () => lp,
+       l: () => kp,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L675` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L99) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L675)

```diff
-       y: () => BT
+       x: () => qp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L677-L679` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L101-L103) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L677-L679)

```diff
-     var dT = NT(8980),
-       yT = NT(714),
-       rT = NT(6527);
+     var Zp = gp(9230),
+       Tp = gp(762),
+       zp = gp(6694);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L681` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L105) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L681)

```diff
-       YT = `${xT}/publish`;
+       Dp = `${Op}/publish`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L684` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L108) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L684)

```diff
-       return `${xT}/${encodeURIComponent(TT)}`
+       return `${Op}/${encodeURIComponent(pp)}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L744` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L168) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L744)

```diff
-         YT = (null !== (wT = TT.get(fT)) && void 0 !== wT ? wT : lT).split(","),
+         Dp = (null !== (op = pp.get(Sp)) && void 0 !== op ? op : yp).split(","),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L747-L752` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L171-L176) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L747-L752)

```diff
-         section: "favourites" === xT || "mine" === xT ? xT : "explore",
-         sort: null !== (NT = dT.B.find((wT => wT === TT.get(uT)))) && void 0 !== NT ? NT : UT,
-         withFeatures: BT.filter((TT => YT.includes(TT) && !YT.includes(`-${TT}`))),
-         withoutFeatures: BT.filter((TT => YT.includes(`-${TT}`))),
-         searchQuery: (null === (yT = TT.get(kT)) || void 0 === yT ? void 0 : yT.slice(0, dT.J)) || null,
-         pageNumber: (0, rT.g)(TT.get(rT.d)),
+         section: "favourites" === Op || "mine" === Op ? Op : "explore",
+         sort: null !== (gp = Zp.w.find((op => op === pp.get(vp)))) && void 0 !== gp ? gp : Ap,
+         withFeatures: qp.filter((pp => Dp.includes(pp) && !Dp.includes(`-${pp}`))),
+         withoutFeatures: qp.filter((pp => Dp.includes(`-${pp}`))),
+         searchQuery: (null === (Tp = pp.get(Rp)) || void 0 === Tp ? void 0 : Tp.slice(0, Zp.L)) || null,
+         pageNumber: (0, zp.e)(pp.get(zp.c)),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L760` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L184) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L760)

```diff
-       (0, rT.i)(TT, MT, "explore" === wT.section ? null : wT.section), (0, rT.i)(TT, uT, wT.sort === UT ? null : wT.sort), (0, rT.i)(TT, fT, dT === lT ? null : dT), (0, rT.i)(TT, kT, wT.searchQuery), (0, rT.i)(TT, XT, null !== (NT = AT(wT.banned)) && void 0 !== NT ? NT : null), ( … [truncated]
+       (0, zp.f)(pp, Vp, "explore" === op.section ? null : op.section), (0, zp.f)(pp, vp, op.sort === Ap ? null : op.sort), (0, zp.f)(pp, Sp, Zp === yp ? null : Zp), (0, zp.f)(pp, Rp, op.searchQuery), (0, zp.f)(pp, Fp, null !== (gp = rp(op.banned)) && void 0 !== gp ? gp : null), ( … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L773` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L197) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L773)

```diff
-       }), `${xT}?${wT.toString()}`
+       }), `${Op}?${op.toString()}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L787` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L211) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L787)

```diff
-         return "with" === NT ? [wT] : "without" === NT ? [`-${wT}`] : []
+         return "with" === gp ? [op] : "without" === gp ? [`-${op}`] : []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L824` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L248) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L824)

```diff
-         detail: (0, dT.m)(xT.error) ? null : xT.error
+         detail: (0, Zp.j)(Op.error) ? null : Op.error
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L850` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L274) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L850)

```diff
-       return TT instanceof yT.e && TT.errorMessageForUser ? TT.errorMessageForUser : wT(NT)
+       return pp instanceof Tp.b && pp.errorMessageForUser ? pp.errorMessageForUser : op(gp)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L853` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L277) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L853)

```diff
-   9057: (TT, wT, NT) => {
+   9249: (pp, op, gp) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L855-L857` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L279) · [Before (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L855-L857)

```diff
-       c: () => VT,
-       d: () => WT,
-       h: () => hT
+       c: () => zp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L859-L865` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L281-L282) · [Before (L859-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L859-L865)

```diff
-     var dT = NT(5374),
-       yT = NT(9064),
-       rT = NT(9068),
-       xT = NT(5436),
-       YT = NT(774);
-     const GT = 100,
-       oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var Zp = gp(64),
+       Tp = gp(33);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L867` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L284) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L867)

```diff
-     function VT(TT) {
+     function zp(pp, op) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L869-L958` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L286-L289) · [Before (L869-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L869-L958)

```diff
-       const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
-         dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
-       return dT ? {
-         forWarnings: dT,
-         errors: NT,
-         warnings: []
-       } : {
-         forWarnings: dT,
-         errors: TT.errors,
-         warnings: NT
-       }
-     }
- 
-     function hT(TT, wT, NT) {
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
-       return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
- ... (74 more removed lines; see GitHub link above)
+       const [zp, Op] = (0, Zp.useState)(null !== (gp = Tp.j.getItem(pp)) && void 0 !== gp ? gp : op);
+       return [zp, op => {
+         Tp.j.setItem(pp, op), Op(op)
+       }]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L961` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L292) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L961)

```diff
-   8980: (TT, wT, NT) => {
+   9230: (pp, op, gp) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L965-L967` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L296) · [Before (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L965-L967)

```diff
-       C: () => YT,
-       D: () => xT,
-       E: () => dT,
+       F: () => Zp,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L969-L972` → after: `L298-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L298-L302) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L969-L972)

```diff
-       J: () => VT,
-       N: () => uT,
-       R: () => hT,
-       S: () => oT,
+       L: () => Ip,
+       M: () => vp,
+       Q: () => lp,
+       T: () => Bp,
+       b: () => Cp,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L975` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L305) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L975)

```diff
-       h: () => RT,
+       i: () => jp,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L980` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L309-L311) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L980)

```diff
-       u: () => GT,
+       r: () => ap,
+       t: () => Tp,
+       v: () => Sp,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1029` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L360) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L1029)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1040` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L371) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L1040)

```diff
-       return `shaderPacks/${TT}/${wT}.json`
+       return `shaderPacks/${pp}/${op}.json`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1044` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L375) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L1044)

```diff
-       return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
+       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1048` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/170.js#L379) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/170.js#L1048)

```diff
-       return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
+       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   37116: (TT, wT, NT) => {
+   43462: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       startHarnessShaderPack: () => hT
+       d: () => Bp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L63` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L61) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L63)

```diff
-     var dT = NT(8980),
-       yT = NT(5407),
-       rT = NT(5391),
-       xT = NT(9037),
-       YT = NT(5405),
-       GT = NT(5364),
-       oT = NT(5436),
-       VT = NT(9057);
-     async function hT(TT, wT) {
-       const {
-         stored: NT,
-         info: hT
-       } = await async function(TT, wT) {
-         const NT = await async function(TT) {
-           const wT = await fetch(TT);
-           if (!wT.ok) throw new Error(`Couldn't fetch the shader pack at ${TT}: HTTP ${wT.status}`);
- ... (40 more removed lines; see GitHub link above)
+     var Zp = gp(9309),
+       Tp = gp(4904),
+       zp = gp(7634),
+       Op = gp(43469),
+       Dp = gp(1620);
+     const ap = {
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
+       },
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
+       },
+       high: {
+         title: "shaderPack:choiceHigh",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L65-L87` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L63-L70) · [Before (L65-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L65-L87)

```diff
-         return {
-           stored: {
-             ...GT,
-             validation: BT
-           },
-           info: hT
-         }
-       }(TT, wT), [mT] = hT.errors;
-       if (mT) {
-         const TT = null === mT.file ? "" : `${mT.file}:${mT.line}: `,
-           wT = hT.errors.length > 1 ? ` (${hT.errors.length-1} more)` : "";
-         return {
-           info: hT,
-           problem: `The shader pack doesn't compile: ${TT}${mT.message}${wT}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }));
+       return (0, Dp.jsx)(Tp.d, {
+         className: "ShaderPackChoices",
+         options: qp,
+         value: op,
+         onChange: gp,
+         ariaLabel: jp("settingsMenu:shaderPack")
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L90` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L73) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L90)

```diff
-   9057: (TT, wT, NT) => {
+   9269: (pp, op, gp) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L92-L93` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L75) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L92-L93)

```diff
-       c: () => VT,
-       d: () => WT,
+       e: () => Dp,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L96-L100` → after: `L78-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L78-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L78-L724) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L96-L100)

```diff
-     var dT = NT(5374),
-       yT = NT(9064),
-       rT = NT(9068),
-       xT = NT(5436),
-       YT = NT(774);
+     var Zp = gp(1875),
+       Tp = gp(7634),
+       zp = gp(1620);
+     const Op = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function Dp(pp) {
+       let {
+         diagnostics: op,
+         more: gp = 0,
+ ... (631 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L106` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L730) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L106)

```diff
-       const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
+       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L120-L121` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L744-L745) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L120-L121)

```diff
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
-       return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
+       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L127` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L751) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L127)

```diff
-         return (0, YT.d)(TT, "validate the shader pack")
+         return (0, Dp.c)(pp, "validate the shader pack")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L130` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L754) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L130)

```diff
-       if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
+       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L163` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L787) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L163)

```diff
-         return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
+         return ap ? null : qp(pp, pp.wW(gp.flat()), op)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L172` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L796) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L172)

```diff
-       let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
+       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L174` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L798) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L174)

```diff
-       const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
+       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L179` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L803) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L179)

```diff
-           validation: VT ? oT : {
+           validation: Ip ? Bp : {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L198` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L822) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L198)

```diff
-   8980: (TT, wT, NT) => {
+   9230: (pp, op, gp) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L202-L204` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L826) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L202-L204)

```diff
-       C: () => YT,
-       D: () => xT,
-       E: () => dT,
+       F: () => Zp,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L206-L209` → after: `L828-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L828-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L828-L832) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L206-L209)

```diff
-       J: () => VT,
-       N: () => uT,
-       R: () => hT,
-       S: () => oT,
+       L: () => Ip,
+       M: () => vp,
+       Q: () => lp,
+       T: () => Bp,
+       b: () => Cp,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L212` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L835) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L212)

```diff
-       h: () => RT,
+       i: () => jp,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L217` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L839-L841) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L217)

```diff
-       u: () => GT,
+       r: () => ap,
+       t: () => Tp,
+       v: () => Sp,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L266` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L890) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L277` → after: `L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L901) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L277)

```diff
-       return `shaderPacks/${TT}/${wT}.json`
+       return `shaderPacks/${pp}/${op}.json`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L281` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L905) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L281)

```diff
-       return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
+       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L285` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/171.js#L909) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/171.js#L285)

```diff
-       return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
+       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L2)

```diff
- export const ids = [172, 181];
+ export const ids = [172];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   41768: (TT, wT, NT) => {
+   37730: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L6-L7)

```diff
-       b: () => mT,
-       installListedShaderPack: () => hT
+       startHarnessShaderPack: () => lp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L9-L28` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L15) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L28)

```diff
-     var dT = NT(8980),
-       yT = NT(5407),
-       rT = NT(1424),
-       xT = NT(9037),
-       YT = NT(5405),
-       GT = NT(5397),
-       oT = NT(9068),
-       VT = NT(9057);
-     async function hT(TT) {
-       const wT = await (0, xT.loadPageShaderPackCompiler)();
-       if (null === wT) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const NT = await mT(TT, wT);
-       return "failed" === NT.kind ? NT : await (0, oT.saveShaderPack)(NT.stored, wT) ? ((0, GT.g)(), NT) : {
- ... (4 more removed lines; see GitHub link above)
+     var Zp = gp(9230),
+       Tp = gp(5610),
+       zp = gp(5600),
+       Op = gp(9287),
+       Dp = gp(5607),
+       ap = gp(5574),
+       Bp = gp(5635),
+       Ip = gp(9303);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L30-L41` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L17-L23) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L30-L41)

```diff
-       const NT = await async function(TT) {
-         let {
-           packId: wT,
-           sourceHash: NT
-         } = TT;
-         try {
-           const TT = await fetch(`${rT.clientSideServerUrls.s3Url}/${(0,dT.N)(wT,NT)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!TT.ok) return console.error(`Failed to download shader pack ${wT} (${TT.status})`), null;
+       const {
+         stored: gp,
+         info: lp
+       } = await async function(pp, op) {
+         const gp = await async function(pp) {
+           const op = await fetch(pp);
+           if (!op.ok) throw new Error(`Couldn't fetch the shader pack at ${pp}: HTTP ${op.status}`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L43-L82` → after: `L25-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L25-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L25-L86) · [Before (L43-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L43-L82)

```diff
-           return "object" !== typeof yT || null === yT ? (console.error(`Shader pack ${wT}'s source isn't an object`), null) : yT
-         } catch (yT) {
-           return console.error(`Failed to download shader pack ${wT}`, yT), null
-         }
-       }(TT);
-       if (null === NT) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: xT,
-         keepCircleShadows: GT
-       } = NT;
-       if (!(0, YT.j)(xT)) return {
-         kind: "failed",
-         reason: "apiVersion"
- ... (24 more removed lines; see GitHub link above)
+           if (!(0, Zp.i)(gp)) throw new Error(`The shader pack at ${pp} isn't a shader pack listing source`);
+           return gp
+         }(pp);
+         if (!(0, Dp.e)(gp.apiVersion)) throw new Error(`The pack is for shader pack API version ${gp.apiVersion}; this build runs version ${Dp.b}`);
+         const ap = {
+             manifest: {
+               apiVersion: gp.apiVersion,
+               name: gp.name,
+               author: gp.author,
+               description: null,
+               keepCircleShadows: !0 === gp.keepCircleShadows
+             },
+             files: gp.files,
+             validation: null
+           },
+           lp = {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L86` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L90) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L86)

```diff
-   53321: (TT, wT, NT) => {
+   9303: (pp, op, gp) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L88` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L92-L94) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L88)

```diff
-       followListingUpdates: () => BT
+       d: () => Ip,
+       e: () => jp,
+       f: () => lp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L90-L194` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L96-L100) · [Before (L90-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L90-L194)

```diff
-     var dT = NT(147),
-       yT = NT(26),
-       rT = NT(1876),
-       xT = NT(1345),
-       YT = NT(9037),
-       GT = NT(5405),
-       oT = NT(5397),
-       VT = NT(41768),
-       hT = NT(9068),
-       mT = NT(5418);
-     const WT = ["apiVersion", "invalid", "errors"];
-     async function BT(TT, wT) {
-       const NT = await xT.userContextManager.getCurrentUserContext(),
-         BT = await rT.e.getShaderPackVersions(NT, [wT.packId]),
-         FT = function(TT, wT, NT) {
-           var dT;
- ... (89 more removed lines; see GitHub link above)
+     var Zp = gp(5583),
+       Tp = gp(9309),
+       zp = gp(9314),
+       Op = gp(5635),
+       Dp = gp(834);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L200` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L106) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L200)

```diff
-       const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
+       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L214-L215` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L120-L121) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L214-L215)

```diff
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
-       return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
+       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L221` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L127) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L221)

```diff
-         return (0, YT.d)(TT, "validate the shader pack")
+         return (0, Dp.c)(pp, "validate the shader pack")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L224` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L130) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L224)

```diff
-       if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
+       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L257` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L163) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L257)

```diff
-         return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
+         return ap ? null : qp(pp, pp.wW(gp.flat()), op)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L266` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L172) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L266)

```diff
-       let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
+       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L268` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L174) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L268)

```diff
-       const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
+       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L273` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L179) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L273)

```diff
-           validation: VT ? oT : {
+           validation: Ip ? Bp : {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L292` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L198) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L292)

```diff
-   8980: (TT, wT, NT) => {
+   9230: (pp, op, gp) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L296-L298` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L202) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L296-L298)

```diff
-       C: () => YT,
-       D: () => xT,
-       E: () => dT,
+       F: () => Zp,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L300-L303` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L204-L208) · [Before (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L300-L303)

```diff
-       J: () => VT,
-       N: () => uT,
-       R: () => hT,
-       S: () => oT,
+       L: () => Ip,
+       M: () => vp,
+       Q: () => lp,
+       T: () => Bp,
+       b: () => Cp,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L306` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L211) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L306)

```diff
-       h: () => RT,
+       i: () => jp,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L311` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L215-L217) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L311)

```diff
-       u: () => GT,
+       r: () => ap,
+       t: () => Tp,
+       v: () => Sp,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L360` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L266) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L360)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L371` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L277) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L371)

```diff
-       return `shaderPacks/${TT}/${wT}.json`
+       return `shaderPacks/${pp}/${op}.json`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L375` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L281) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L375)

```diff
-       return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
+       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L379` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/172.js#L285) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/172.js#L379)

```diff
-       return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
+       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L2)

```diff
- export const ids = [173];
+ export const ids = [173, 182];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   9088: (TT, wT, NT) => {
+   42828: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L6-L9)

```diff
-       c: () => BT,
-       d: () => MT,
-       g: () => FT,
-       j: () => DT
+       e: () => bp,
+       installListedShaderPack: () => lp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L11-L67` → after: `L9-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L9-L27) · [Before (L11-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L67)

```diff
-     var dT = NT(78),
-       yT = NT(9095),
-       rT = NT(6327),
-       xT = NT(1734),
-       YT = NT(4767),
-       GT = NT(1318),
-       oT = NT.n(GT),
-       VT = NT(1720),
-       hT = NT(2230),
-       mT = NT(9081),
-       WT = NT(1513);
- 
-     function BT(TT) {
-       let {
-         label: wT,
-         onClick: NT,
- ... (41 more removed lines; see GitHub link above)
+     var Zp = gp(9230),
+       Tp = gp(5610),
+       zp = gp(1531),
+       Op = gp(9287),
+       Dp = gp(5607),
+       ap = gp(5604),
+       Bp = gp(9314),
+       Ip = gp(9303);
+     async function lp(pp) {
+       const op = await (0, Op.loadPageShaderPackCompiler)();
+       if (null === op) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const gp = await bp(pp, op);
+       return "failed" === gp.kind ? gp : await (0, Bp.saveShaderPack)(gp.stored, op) ? ((0, ap.g)(), gp) : {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L69-L89` → after: `L29-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L29-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L54) · [Before (L69-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L89)

```diff
- 
-     function FT(TT) {
-       let {
-         name: wT,
-         onChange: NT,
-         min: yT,
-         max: rT,
-         step: YT,
-         initValue: GT,
-         circleInfoText: VT,
-         format: hT,
-         formatLabel: mT = hT,
-         className: BT,
-         padStep: FT,
-         disabled: RT = !1,
-         selectableMax: ST,
- ... (5 more removed lines; see GitHub link above)
+     async function bp(pp, op) {
+       const gp = await async function(pp) {
+         let {
+           packId: op,
+           sourceHash: gp
+         } = pp;
+         try {
+           const pp = await fetch(`${zp.clientSideServerUrls.s3Url}/${(0,Zp.M)(op,gp)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!pp.ok) return console.error(`Failed to download shader pack ${op} (${pp.status})`), null;
+           const Tp = await pp.json();
+           return "object" !== typeof Tp || null === Tp ? (console.error(`Shader pack ${op}'s source isn't an object`), null) : Tp
+         } catch (Tp) {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L91-L113` → after: `L56-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L56-L73) · [Before (L91-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L91-L113)

```diff
-       const [XT, UT] = (0, dT.useState)(GT), lT = (0, dT.useRef)(GT), [bT, gT] = (0, dT.useState)(!1);
-       (0, dT.useEffect)((() => {
-         GT !== lT.current && gT(!1), lT.current = GT, UT(GT)
-       }), [GT]), (0, dT.useEffect)((() => {
-         gT(!1)
-       }), [ST]);
-       const eT = void 0 !== ST && ST < rT,
-         LT = eT ? {
-           "--slider-selectable": (ST - yT) / (rT - yT)
-         } : void 0,
-         ET = eT && DT && (!MT || bT) ? DT : uT,
-         iT = (0, WT.jsxs)("div", {
-           className: "SliderText",
-           children: [`${wT}: ${mT?mT(XT):XT}`, VT && (0, WT.jsx)(xT.b, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: VT
- ... (7 more removed lines; see GitHub link above)
+       if (!(0, Dp.e)(Op)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const lp = (0, Tp.A)(gp.files);
+       if ("string" === typeof lp) return console.error(`A listed shader pack breaks the pack rules: ${lp}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const bp = await (0, Ip.f)(op, lp);
+       if (!1 === (null === bp || void 0 === bp ? void 0 : bp.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const jp = {
+         manifest: (0, Zp.m)(pp, {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L115-L148` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L75-L83) · [Before (L115-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L115-L148)

```diff
-         style: LT,
-         children: [void 0 === kT && iT, void 0 !== kT && (0, WT.jsxs)("div", {
-           className: "SliderHeader",
-           children: [iT, kT]
-         }), (0, WT.jsx)("div", {
-           className: "SliderDiv",
-           children: (0, WT.jsx)(AT, {
-             value: XT,
-             min: yT,
-             max: rT,
-             step: YT,
-             onChange: TT => {
-               if (eT && TT > ST && gT(!0), eT && TT >= ST && XT === ST) return;
-               const wT = eT ? Math.min(TT, ST) : TT;
-               eT && wT < ST && gT(!1), lT.current = wT, UT(wT), NT(wT)
-             },
- ... (18 more removed lines; see GitHub link above)
+         files: lp
+       };
+       return {
+         kind: "loaded",
+         stored: (0, Bp.toStoredShaderPack)(jp, bp, {
+           packId: pp.packId,
+           sourceHash: pp.sourceHash
+         })
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L150-L191` → after: `L85-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L85-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L85-L104) · [Before (L150-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L150-L191)

```diff
- 
-     function AT(TT) {
-       let {
-         value: wT,
-         min: NT,
-         max: rT,
-         step: xT,
-         onChange: YT,
-         orientation: GT,
-         reverse: oT,
-         setIsChanging: VT,
-         tooltip: hT,
-         labels: BT,
-         handleLabel: FT,
-         format: AT,
-         onChangeStart: DT,
- ... (26 more removed lines; see GitHub link above)
+   },
+   54575: (pp, op, gp) => {
+     gp.d(op, {
+       followListingUpdates: () => qp
+     });
+     var Zp = gp(133),
+       Tp = gp(18),
+       zp = gp(2011),
+       Op = gp(1446),
+       Dp = gp(9287),
+       ap = gp(5607),
+       Bp = gp(5604),
+       Ip = gp(42828),
+       lp = gp(9314),
+       bp = gp(5617);
+     const jp = ["apiVersion", "invalid", "errors"];
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L193-L217` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L106-L107) · [Before (L193-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L193-L217)

```diff
-           RT.has(TT.key) && (null === (wT = bT.current) || void 0 === wT || wT.call(bT))
-         };
-         return TT.addEventListener("keyup", wT), () => {
-           TT.removeEventListener("keyup", wT)
-         }
-       }), []);
-       const gT = (0, dT.useRef)(null),
-         eT = (0, dT.useRef)((() => {}));
-       eT.current = () => {
-         null === VT || void 0 === VT || VT(!1), null === MT || void 0 === MT || MT()
-       }, (0, dT.useLayoutEffect)((() => {
-         const TT = gT.current,
-           wT = kT.current;
-         let NT = !1;
-         const dT = () => {
-             TT.state.active && TT.handleEnd()
- ... (9 more removed lines; see GitHub link above)
+           if (void 0 === gp || "unlisted" === gp.status) return {
+             kind: "none"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L219-L267` → after: `L109-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L109-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L109-L133) · [Before (L219-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L219-L267)

```diff
-         return wT.addEventListener("touchstart", yT, !0), wT.addEventListener("touchend", yT, !0), wT.addEventListener("touchcancel", yT, !0), window.addEventListener("blur", rT), document.addEventListener("mousedown", xT, !0), () => {
-           wT.removeEventListener("touchstart", yT, !0), wT.removeEventListener("touchend", yT, !0), wT.removeEventListener("touchcancel", yT, !0), window.removeEventListener("blur", rT), document.removeEventListener("mousedown", xT, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const LT = (0, dT.useRef)(!1);
-       return (0, mT.g)(XT, {
-         adjust: TT => {
-           if (fT) return;
-           const dT = null !== uT && void 0 !== uT ? uT : Math.max(xT, Math.round((rT - NT) / 20 / xT) * xT),
-             yT = lT(wT + TT * dT * (oT ? -1 : 1));
-           yT !== wT && (null === DT || void 0 === DT || DT(), YT(yT), null === MT || void 0 === MT || MT())
-         },
-         setFraction: TT => {
-           if (fT) return;
-           const dT = lT(NT + (oT ? 1 - TT : TT) * (rT - NT));
-           dT !== wT && (LT.current || (LT.current = !0, null === DT || void 0 === DT || DT()), YT(dT))
- ... (33 more removed lines; see GitHub link above)
+           if ("banned" === gp.status) return {
+             kind: "remove"
+           };
+           if (!(0, ap.e)(gp.apiVersion)) return {
+             kind: "none"
+           };
+           const {
+             sourceHash: Tp,
+             name: zp,
+             ownerName: Op,
+             description: Dp
+           } = gp;
+           return Tp !== op.sourceHash && Tp !== op.rejectedSourceHash ? {
+             kind: "update",
+             sourceHash: Tp,
+             name: zp,
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L269-L306` → after: `L135-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L135-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L135-L181) · [Before (L269-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L269-L306)

```diff
-         })
-       })
-     }
-     async function DT() {
-       const TT = VT.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await TT.getResult() && (0, hT.reloadBloxd)()
-     }
- 
-     function MT(TT) {
- ... (22 more removed lines; see GitHub link above)
+         }(pp, op, (0, Zp.b)(qp, op.packId));
+       if ("update" === Cp.kind && "landingPage" !== Tp.b.get("gameState")) return !1;
+       const ip = "update" === Cp.kind || "rename" === Cp.kind,
+         Up = ip ? await (0, Dp.loadPageShaderPackCompiler)() : null;
+       if (ip && null === Up) return console.warn(`Didn't follow shader pack ${op.packId}'s listing: the shader pack compiler couldn't load`), !0;
+       const rp = await async function(pp, op, gp, Zp) {
+         switch (gp.kind) {
+           case "none":
+             return;
+           case "remove":
+             return null;
+           case "rename":
+             return {
+               ...pp, manifest: {
+                 ...pp.manifest,
+                 name: gp.name,
+ ... (31 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L309-L311` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L188) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L309-L311)

```diff
-   9075: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => HT
+   9303: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Ip,
+       e: () => jp,
+       f: () => lp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L313-L340` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L190-L196) · [Before (L313-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L313-L340)

```diff
-     var dT = NT(78),
-       yT = NT(1901),
-       rT = NT(8980),
-       xT = NT(414),
-       YT = NT(433),
-       GT = NT(1926),
-       oT = NT(1842),
-       VT = NT(1891),
-       hT = NT(1828),
-       mT = NT(1734),
-       WT = NT(2003),
-       BT = NT(4643),
-       FT = NT(5211),
-       RT = NT(6524),
-       ST = NT(1337),
-       AT = NT(1876),
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(5583),
+       Tp = gp(9309),
+       zp = gp(9314),
+       Op = gp(5635),
+       Dp = gp(834);
+     const ap = 100,
+       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L343-L367` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L199-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L209) · [Before (L343-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L343-L367)

```diff
-       let {
-         details: wT,
-         owner: NT,
-         onChanged: yT
-       } = TT;
-       const {
-         t: xT
-       } = (0, MT.G)(), YT = (0, VT.useNavigatePreserveSearch)(), {
-         userContext: GT
-       } = (0, ST.b)(), [mT, WT] = (0, dT.useState)(!1), [BT, FT] = (0, dT.useState)(null), [RT, DT] = (0, dT.useState)(!1), {
-         packId: uT,
-         name: fT,
-         description: eT,
-         live: LT
-       } = wT;
-       async function ET(TT) {
- ... (9 more removed lines; see GitHub link above)
+       var op;
+       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
+         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
+       return Zp ? {
+         forWarnings: Zp,
+         errors: gp,
+         warnings: []
+       } : {
+         forWarnings: Zp,
+         errors: pp.errors,
+         warnings: gp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L515-L592` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L213-L215) · [Before (L515-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L515-L592)

```diff
-     function sT(TT) {
-       let {
-         item: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, MT.G)(), [yT] = (0, jT.h)(), [xT, YT] = (0, dT.useState)(yT), [GT, oT] = (0, dT.useState)(!1), [VT, hT] = (0, dT.useState)(!1), {
-         s3Url: mT
-       } = KT.clientSideServerUrls, {
-         width: WT,
-         height: BT
-       } = rT.w.large, FT = (0, rT.A)(mT, wT, xT, "large"), {
-         renderVersion: RT
-       } = wT;
-       return (0, bT.jsxs)("div", {
-         className: "ShaderPackPreviews",
- ... (62 more removed lines; see GitHub link above)
+     function lp(pp, op, gp) {
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
+       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L594-L608` → after: `L217-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L217-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L217-L229) · [Before (L594-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L594-L608)

```diff
- 
-     function aT(TT) {
-       let {
-         fullUrl: wT,
-         largeUrl: NT,
-         alt: yT,
-         onClose: rT
-       } = TT;
-       const xT = (0, dT.useRef)(null);
-       return (0, iT.m)("popup", xT, rT), (0, dT.useEffect)((() => {
-         function TT(TT) {
-           "Escape" === TT.key && (TT.stopPropagation(), rT())
-         }
-         return window.addEventListener("keydown", TT, !0), () => {
-           window.removeEventListener("keydown", TT, !0)
+     async function bp(pp, op, gp, Tp) {
+       if (op.errors.length > 0) return qp(pp, op.errors, op);
+       const zp = await
+       function(pp) {
+         return (0, Dp.c)(pp, "validate the shader pack")
+       }(Tp);
+       if (!zp) return null;
+       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
+       const Op = await async function(pp) {
+         try {
+           return await pp.requestDevice()
+         } catch (op) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L610-L649` → after: `L231-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L231-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L231-L261) · [Before (L610-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L610-L649)

```diff
-       }), [rT]), (0, LT.createPortal)((0, bT.jsxs)("div", {
-         ref: xT,
-         className: "ShaderPackFullSize",
-         onClick: rT,
-         children: [(0, bT.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: wT,
-           alt: yT,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${NT})`
-           }
-         }), (0, bT.jsx)(hT.k, {
-           className: "ShaderPackFullSizeClose",
-           onClick: rT
-         })]
- ... (24 more removed lines; see GitHub link above)
+       }(zp);
+       if (!Op) return null;
+       let ap = !1;
+       Op.lost.then((() => {
+         ap = !0
+       }));
+       try {
+         const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
+           op.pushErrorScope("validation");
+           const Zp = op.createShaderModule({
+               code: gp.code
+             }),
+             Tp = op.popErrorScope(),
+             {
+               messages: zp
+             } = await Zp.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L651-L699` → after: `L263-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L263-L275) · [Before (L651-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L651-L699)

```diff
-       return (0, cT.g)(VT, {
-         adjust: TT => {
-           WT(TT * pT)
-         },
-         setFraction: TT => {
-           GT(100 * TT)
-         },
-         endDrag: () => {}
-       }), (0, bT.jsxs)(zT.d, {
-         level: 3,
-         surface: "raised",
-         ref: VT,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
- ... (33 more removed lines; see GitHub link above)
+     }
+     async function jp(pp, op) {
+       var gp, Zp;
+       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
+       if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
+       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
+       if (!Bp) return pp;
+       const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
+         lp = {
+           ...pp,
+           validation: Ip ? Bp : {
+             ...Bp,
+             fromRecheck: !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L701-L714` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L277-L278) · [Before (L701-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L701-L714)

```diff
-         }), (0, bT.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, bT.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: NT,
-           width: hT,
-           height: mT,
-           alt: "",
-           draggable: !1
-         }), (0, bT.jsx)(PT.e, {
-           item: wT,
-           className: "ShaderPackCompareNotice"
-         })]
-       })
+         };
+       return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L717-L731` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L281-L289) · [Before (L717-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L717-L731)

```diff
-     function vT(TT) {
-       let {
-         side: wT,
-         onClick: NT,
-         children: dT
-       } = TT;
-       return (0, bT.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${wT}`,
-         onClick: NT,
-         children: (0, bT.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: dT
-         })
-       })
+     function qp(pp, op, gp) {
+       return {
+         headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
+         ok: 0 === op.length,
+         errors: op.slice(0, ap),
+         moreErrors: Math.max(0, op.length - ap),
+         offInStrict: gp.offInStrict,
+         warnings: gp.warnings
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L733-L736` → after: `L291-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L291-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L291-L314) · [Before (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L733-L736)

```diff
-     var JT = NT(9088),
-       OT = NT(997),
-       CT = NT(1065),
-       ZT = NT(5418);
+   },
+   9230: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => Dp,
+       B: () => Op,
+       F: () => Zp,
+       I: () => bp,
+       L: () => Ip,
+       M: () => vp,
+       Q: () => lp,
+       T: () => Bp,
+       b: () => Cp,
+       d: () => Up,
+       e: () => ip,
+       i: () => jp,
+       j: () => Vp,
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L738-L789` → after: `L316-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L316-L326) · [Before (L738-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L738-L789)

```diff
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
- 
-     function tT(TT) {
-       const {
-         userContext: wT
-       } = (0, ST.b)(), [yT, rT] = (0, dT.useState)(null), [xT, YT] = (0, dT.useState)(!1), [GT, oT] = (0, dT.useState)(!1), [VT, hT] = (0, dT.useState)(null), mT = null === TT || void 0 === TT ? void 0 : TT.packId, WT = null === TT || void 0 === TT ? void 0 : TT.sourceHash;
-       return (0, dT.useEffect)((() => {
-         if (YT(!1), hT(null), void 0 === mT) return;
-         let TT = !1;
-         return Promise.all([(0, DT.hasUsableWebGpuAdapter)(), (0, ZT.g)()]).then((wT => {
- ... (36 more removed lines; see GitHub link above)
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L791` → after: `L328-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L328-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L328-L335) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L791)

```diff
-       }
+       },
+       zp = ["popular", "updated", "newest"],
+       Op = 3,
+       Dp = 32,
+       ap = 300;
+ 
+     function Bp(pp, op) {
+       return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L795-L826` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L342-L344) · [Before (L795-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L795-L826)

```diff
-       let {
-         packUse: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, MT.G)(), {
-         webGpuUsable: dT,
-         inUse: yT,
-         busy: rT,
-         errorKey: xT,
-         use: YT
-       } = wT, GT = (0, CT.b)(), oT = yT && !GT;
-       return (0, bT.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, bT.jsxs)(hT.m, {
-           disabled: !0 !== dT || yT || GT,
- ... (16 more removed lines; see GitHub link above)
+       const op = pp,
+         gp = null === op || void 0 === op ? void 0 : op.files;
+       return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L829-L902` → after: `L347-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L347-L354) · [Before (L829-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L829-L902)

```diff
-     function HT() {
-       var TT;
-       const {
-         t: wT
-       } = (0, MT.G)(), NT = (0, VT.useNavigatePreserveSearch)(), {
-         packId: rT
-       } = (0, yT.F)(), {
-         userContext: xT,
-         isUserContextUpdating: YT
-       } = (0, ST.b)(), [mT, BT] = (0, dT.useState)(null), [FT, DT] = (0, dT.useState)(null), [uT, fT] = (0, dT.useState)(0), kT = (0, dT.useRef)(0);
- 
-       function XT() {
-         var TT;
-         null !== (TT = (0, VT.getPreviousLocation)()) && void 0 !== TT && TT.startsWith(lT.R) ? NT(-1) : NT(lT.R)
-       }(0, RT.e)(XT), (0, jT.c)(), (0, dT.useEffect)((() => {
-         if (YT || void 0 === rT) return;
- ... (58 more removed lines; see GitHub link above)
+     function qp(pp, op) {
+       return {
+         apiVersion: op.apiVersion,
+         name: pp.name,
+         author: pp.ownerName,
+         description: pp.description || null,
+         keepCircleShadows: !0 === op.keepCircleShadows
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L906-L924` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L360) · [Before (L906-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L906-L924)

```diff
-       let {
-         item: wT,
-         favourites: NT,
-         packUse: dT
-       } = TT;
-       const yT = NT.isFavourite(wT.packId);
-       return (0, bT.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [DT.featureFlags.settings.canUseShaderPacks && (0, bT.jsx)(QT, {
-           packUse: dT
-         }), (0, bT.jsx)(hT.w, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             NT.toggle(wT.packId)
-           },
-           isLiked: !0 === yT,
- ... (3 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L928-L1016` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L366-L367) · [Before (L928-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L928-L1016)

```diff
-       let {
-         item: wT,
-         ownerPreview: NT,
-         bloxdhubSlug: dT,
-         actions: yT
-       } = TT;
-       const {
-         t: YT
-       } = (0, MT.G)(), GT = (0, FT.o)(), oT = null === dT ? null : (0, rT.e)(dT);
-       return (0, bT.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [wT.description && (0, bT.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: wT.description
-         }), (0, bT.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       var op;
+       return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1019-L1045` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L370-L371) · [Before (L1019-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L1019-L1045)

```diff
-     function Nw(TT) {
-       let {
-         label: wT,
-         time: NT,
-         now: dT
-       } = TT;
-       const {
-         t: yT,
-         selectedLanguage: rT
-       } = (0, MT.G)(), xT = new Date(NT);
-       let GT = xT.toLocaleDateString();
-       if (dT - NT <= 30 * YT.h) {
-         const TT = (0, MT.o)(rT.code, "shaderPackListing:timeAgo");
-         GT = yT("shaderPackListing:timeAgo", {
-           time: (0, YT.hb)(TT, NT, dT)
-         })
- ... (11 more removed lines; see GitHub link above)
+     function vp(pp, op) {
+       return `shaderPacks/${pp}/${op}.json`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1057-L1070` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L374-L375) · [Before (L1057-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L1057-L1070)

```diff
-     function YT(TT) {
-       let {
-         item: wT,
-         className: NT
-       } = TT;
-       const {
-         t: dT
-       } = (0, rT.G)();
-       return null === wT.renderId || wT.previewsOutdated ? (0, xT.jsx)("div", {
-         className: yT()("ShaderPackPreviewsNotice", NT),
-         children: (0, xT.jsx)("span", {
-           children: dT(null === wT.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+     function Sp(pp, op, gp, Zp) {
+       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1084-L1117` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/173.js#L378-L379) · [Before (L1084-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/173.js#L1084-L1117)

```diff
-     function oT(TT) {
-       let {
-         selected: wT,
-         onSelect: NT,
-         imageUrl: dT
-       } = TT;
-       const {
-         t: oT
-       } = (0, xT.G)();
-       return (0, GT.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: rT.E.map((TT => {
-           const rT = dT(TT);
-           return (0, GT.jsxs)("button", {
-             type: "button",
-             "aria-pressed": TT === wT,
- ... (18 more removed lines; see GitHub link above)
+     function Rp(pp, op, gp, Zp) {
+       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174, 182];
+ export const ids = [174];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L9) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L12)

```diff
-   9064: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       SHADER_PACK_PRESETS: () => GT,
-       isShaderPackPreset: () => oT,
-       loadShaderPackPreset: () => hT,
-       shippedPresetOf: () => VT,
-       toStoredPreset: () => mT,
-       turnOffFailedPreset: () => BT,
-       withCurrentPreset: () => WT
+   9338: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Cp,
+       f: () => vp,
+       i: () => ip,
+       m: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L14-L19` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L11-L22) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L14-L19)

```diff
-     var dT = NT(9031),
-       yT = NT(9068),
-       rT = NT(5418),
-       xT = NT(1218),
-       YT = NT(5374);
-     const GT = ["low", "high", "ultra"];
+     var Zp = gp(64),
+       Tp = gp(9341),
+       zp = gp(6499),
+       Op = gp(1847),
+       Dp = gp(4904),
+       ap = gp(1396),
+       Bp = gp.n(ap),
+       Ip = gp(1840),
+       lp = gp(2348),
+       bp = gp(9330),
+       jp = gp(9364),
+       qp = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L22` → after: `L25-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L25-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L25-L68) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L22)

```diff
-       return GT.includes(TT)
+       let {
+         label: op,
+         onClick: gp,
+         checked: Zp,
+         circleInfoText: Tp,
+         className: Dp,
+         disabled: ap,
+         note: Ip
+       } = pp;
+       return (0, qp.jsxs)("div", {
+         "aria-disabled": ap || void 0,
+         "data-pad-focusable": !0,
+         className: Bp()("SettingBox CheckboxContainer", {
+           [Dp]: Dp,
+           SettingBoxDisabled: ap
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L26-L32` → after: `L72-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L72-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L72-L143) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L26-L32)

```diff
-       return oT(TT.preset) ? TT.preset : void 0
-     }
-     async function hT(TT) {
-       const {
-         PRESET_SOURCES: wT
-       } = await NT.e(255).then((() => NT(37105)));
-       return (0, dT.d)(wT[TT])
+       let {
+         name: op,
+         onChange: gp,
+         min: Tp,
+         max: zp,
+         step: Dp,
+         initValue: ap,
+         circleInfoText: Ip,
+         format: lp,
+         formatLabel: bp = lp,
+         className: jp,
+         padStep: Cp,
+         disabled: ip = !1,
+         selectableMax: Up,
+         cappedNote: rp,
+         cappedNoteOnPush: Vp = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L35-L44` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L147-L149) · [Before (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L35-L44)

```diff
-     function mT(TT, wT, NT) {
-       return {
-         ...(0, yT.toStoredShaderPack)(TT, wT),
-         preset: NT
-       }
-     }
-     async function WT(TT, wT) {
-       if (!oT(TT.preset)) return TT;
-       const NT = await FT(TT.preset);
-       return null === NT || RT(TT, NT) && !(0, YT.j)(TT.validation) ? TT : await (0, yT.replaceShaderPack)(TT, NT, wT) ? NT : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), TT)
+     function rp(pp) {
+       var op;
+       return (null !== (op = String(pp).split(".")[1]) && void 0 !== op ? op : "").length
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L46-L56` → after: `L151-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L151-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L151-L194) · [Before (L46-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L46-L56)

```diff
-     async function BT(TT) {
-       var wT, NT;
-       if (!oT(TT.preset)) return;
-       const dT = null !== (0, YT.h)(TT),
-         GT = dT ? await FT(TT.preset) : null,
-         VT = await (0, rT.g)(!0);
-       if ((null === VT || void 0 === VT ? void 0 : VT.preset) !== TT.preset) return;
-       if (!dT && (!0 !== (null === (wT = VT.validation) || void 0 === wT ? void 0 : wT.ok) || !RT(VT, TT))) return;
-       const hT = null !== GT && void 0 !== GT ? GT : VT,
-         mT = {
-           clientBuild: (0, xT.f)()
+ 
+     function dp(pp) {
+       let {
+         value: op,
+         min: gp,
+         max: zp,
+         step: Op,
+         onChange: Dp,
+         orientation: ap,
+         reverse: Bp,
+         setIsChanging: Ip,
+         tooltip: lp,
+         labels: Cp,
+         handleLabel: ip,
+         format: dp,
+         onChangeStart: Vp,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L58-L63` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L196-L197) · [Before (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L58-L63)

```diff
-       await (0, yT.replaceShaderPack)(VT, {
-         ...hT,
-         validation: {
-           ...null !== (NT = VT.validation) && void 0 !== NT ? NT : YT.b,
-           ok: !1,
-           failedInGame: mT
+         return pp.addEventListener("keyup", op), () => {
+           pp.removeEventListener("keyup", op)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L65-L116` → after: `L199-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L199-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L199-L221) · [Before (L65-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L65-L116)

```diff
-       }, null)
-     }
-     async function FT(TT) {
-       try {
-         return mT(await hT(TT), null, TT)
-       } catch (wT) {
-         return console.error(`Failed to load shader pack preset ${TT}`, wT), null
-       }
-     }
- 
-     function RT(TT, wT) {
-       const NT = Object.keys(TT.files);
-       return JSON.stringify(TT.manifest) === JSON.stringify(wT.manifest) && NT.length === Object.keys(wT.files).length && NT.every((NT => Object.hasOwn(wT.files, NT) && TT.files[NT] === wT.files[NT]))
-     }
-   },
-   9031: (TT, wT, NT) => {
- ... (36 more removed lines; see GitHub link above)
+       }), []);
+       const Lp = (0, Zp.useRef)(null),
+         kp = (0, Zp.useRef)((() => {}));
+       kp.current = () => {
+         null === Ip || void 0 === Ip || Ip(!1), null === vp || void 0 === vp || vp()
+       }, (0, Zp.useLayoutEffect)((() => {
+         const pp = Lp.current,
+           op = Fp.current;
+         let gp = !1;
+         const Zp = () => {
+             pp.state.active && pp.handleEnd()
+           },
+           Tp = pp => {
+             gp = Array.from(pp.touches).some((pp => pp.target instanceof Node && op.contains(pp.target))), "touchcancel" !== pp.type || gp || Zp()
+           },
+           zp = () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L118-L174` → after: `L223-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L223-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L223-L269) · [Before (L118-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L118-L174)

```diff
-       })))
-     }
-     async function hT(TT) {
-       const wT = function(TT) {
-           const wT = TT.length > 0 ? TT[0].path.indexOf("/") : -1;
-           if (-1 === wT) return TT;
-           const NT = TT[0].path.slice(0, wT + 1);
-           if (!TT.every((TT => TT.path.startsWith(NT)))) return TT;
-           return TT.map((TT => ({
-             ...TT,
-             path: TT.path.slice(NT.length)
-           })))
-         }(TT.filter((TT => !(0, rT.h)(TT.path)))),
-         NT = wT.filter((TT => "pack.json" === TT.path.toLowerCase()));
-       if (0 === NT.length) throw new rT.e("shaderPack:loadNoManifest");
-       if (NT.length > 1) throw new rT.e("shaderPack:loadDuplicateManifest");
- ... (41 more removed lines; see GitHub link above)
+       }), []);
+       const Mp = (0, Zp.useRef)(!1);
+       return (0, bp.h)(Ap, {
+         adjust: pp => {
+           if (Rp) return;
+           const Zp = null !== Sp && void 0 !== Sp ? Sp : Math.max(Op, Math.round((zp - gp) / 20 / Op) * Op),
+             Tp = sp(op + pp * Zp * (Bp ? -1 : 1));
+           Tp !== op && (null === Vp || void 0 === Vp || Vp(), Dp(Tp), null === vp || void 0 === vp || vp())
+         },
+         setFraction: pp => {
+           if (Rp) return;
+           const Zp = sp(gp + (Bp ? 1 - pp : pp) * (zp - gp));
+           Zp !== op && (Mp.current || (Mp.current = !0, null === Vp || void 0 === Vp || Vp()), Dp(Zp))
+         },
+         endDrag: () => {
+           Mp.current && (Mp.current = !1, null === vp || void 0 === vp || vp())
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L197-L201` → after: `L272-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L272-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L272-L283) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L197-L201)

```diff
-       }
-       return {
-         manifest: oT,
-         files: WT
-       }
+       })
+     }
+     async function Vp() {
+       const pp = Ip.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await pp.getResult() && (0, lp.reloadBloxd)()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L204-L215` → after: `L286-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L286-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L286-L308) · [Before (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L204-L215)

```diff
-     function mT(TT, wT) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(TT)
-       } catch (NT) {
-         throw new rT.e("shaderPack:loadNotUtf8", {
-           path: wT
-         }, {
-           cause: NT
-         })
-       }
+     function vp(pp) {
+       let {
+         label: op,
+         options: gp,
+         value: Zp,
+         onChange: Tp,
+         circleInfoText: zp
+       } = pp;
+       return (0, qp.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, qp.jsxs)("div", {
+           className: "SliderText",
+           children: [op, zp && (0, qp.jsx)(Op.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: zp
+           })]
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L218` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L311) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L218)

```diff
-   9068: (TT, wT, NT) => {
+   9317: (pp, op, gp) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L220-L237` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L313) · [Before (L220-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L220-L237)

```diff
-       forgetOwnShaderPack: () => uT,
-       forgetShaderPackActiveHint: () => KT,
-       isOtherApiVersion: () => LT,
-       isShaderPackActive: () => gT,
-       loadOwnShaderPack: () => MT,
-       pageShaderPackValidationVersion: () => ET,
-       reconcileStoredShaderPackHint: () => cT,
-       removeShaderPack: () => lT,
-       removeShaderPackIf: () => bT,
-       replaceShaderPack: () => kT,
-       restoreOwnShaderPack: () => DT,
-       saveShaderPack: () => ST,
-       saveShaderPackIfNone: () => fT,
-       shaderPackNeedsCheck: () => iT,
-       storedPackOutcome: () => eT,
-       storedShaderPackFiles: () => BT,
- ... (2 more removed lines; see GitHub link above)
+       default: () => po
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L239-L248` → after: `L315-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L315-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L315-L342) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L239-L248)

```diff
-     var dT = NT(5407),
-       yT = NT(5405),
-       rT = NT(46),
-       xT = NT(5374),
-       YT = NT(1074),
-       GT = NT(5427),
-       oT = NT(5418),
-       VT = NT(5436);
-     const hT = "shaderPackOwn";
-     let mT = null;
+     var Zp = gp(64),
+       Tp = gp(2030),
+       zp = gp(9230),
+       Op = gp(421),
+       Dp = gp(441),
+       ap = gp(2056),
+       Bp = gp(1962),
+       Ip = gp(2023),
+       lp = gp(1954),
+       bp = gp(1847),
+       jp = gp(2126),
+       qp = gp(4782),
+       Cp = gp(5412),
+       ip = gp(6689),
+       Up = gp(1437),
+       rp = gp(2011),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L250-L256` → after: `L344-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L344-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L344-L368) · [Before (L250-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L250-L256)

```diff
-     function WT(TT, wT, NT) {
-       return {
-         manifest: TT.manifest,
-         files: (0, dT.y)(TT.files),
-         validation: wT,
-         ...NT && {
-           listing: NT
+     function Lp(pp) {
+       let {
+         details: op,
+         owner: gp,
+         onChanged: Tp
+       } = pp;
+       const {
+         t: Op
+       } = (0, Vp.D)(), Dp = (0, Ip.useNavigatePreserveSearch)(), {
+         userContext: ap
+       } = (0, Up.d)(), [bp, jp] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(null), [ip, dp] = (0, Zp.useState)(!1), {
+         packId: vp,
+         name: Sp,
+         description: Lp,
+         live: kp
+       } = op;
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L262-L265` → after: `L518-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L518-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L518-L594) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L262-L265)

```diff
-       return Object.keys(TT.files).map((wT => ({
-         path: wT,
-         source: TT.files[wT]
-       })))
+       let {
+         item: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Vp.D)(), [Tp] = (0, Wp.j)(), [Op, Dp] = (0, Zp.useState)(Tp), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(!1), {
+         s3Url: bp
+       } = mp.clientSideServerUrls, {
+         width: jp,
+         height: qp
+       } = zp.t.large, Cp = (0, zp.v)(bp, op, Op, "large"), {
+         renderVersion: ip
+       } = op;
+       return (0, sp.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, sp.jsx)(Gp.e, {
+ ... (61 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L270-L285` → after: `L598-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L598-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L598-L628) · [Before (L270-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L270-L285)

```diff
-       const wT = FT.then(TT);
-       return FT = wT.catch((() => {})), wT
-     }
- 
-     function ST(TT, wT) {
-       return RT((async () => {
-         const NT = await XT(TT, wT);
-         return NT && void 0 === TT.preset && await rT.e.removeItem(hT), NT
-       }))
-     }
- 
-     function AT(TT, wT) {
-       return RT((async () => {
-         const NT = await (0, oT.g)(!0);
-         return !(null !== NT && void 0 === NT.preset && !await rT.e.setItem(hT, NT)) && (null === TT ? (await UT(), !0) : XT(TT, wT))
-       }))
+       let {
+         fullUrl: op,
+         largeUrl: gp,
+         alt: Tp,
+         onClose: zp
+       } = pp;
+       const Op = (0, Zp.useRef)(null);
+       return (0, np.p)("popup", Op, zp), (0, Zp.useEffect)((() => {
+         function pp(pp) {
+           "Escape" === pp.key && (pp.stopPropagation(), zp())
+         }
+         return window.addEventListener("keydown", pp, !0), () => {
+           window.removeEventListener("keydown", pp, !0)
+         }
+       }), [zp]), (0, kp.createPortal)((0, sp.jsxs)("div", {
+         ref: Op,
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L289-L304` → after: `L633-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L633-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L633-L643) · [Before (L289-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L289-L304)

```diff
-       return RT((async () => {
-         var wT;
-         const NT = null !== (wT = await rT.e.getItem(hT)) && void 0 !== wT ? wT : null;
-         return null !== NT && await XT(NT, TT) ? (await rT.e.removeItem(hT), NT) : null
-       }))
-     }
-     async function MT() {
-       var TT;
-       return null !== (TT = await rT.e.getItem(hT)) && void 0 !== TT ? TT : null
-     }
- 
-     function uT() {
-       return RT((async () => {
-         await rT.e.removeItem(hT)
-       }))
-     }
+       let {
+         item: op,
+         packUrl: gp,
+         baselineUrl: Tp
+       } = pp;
+       const {
+         t: Op
+       } = (0, Vp.D)(), [Dp, ap] = (0, Zp.useState)(50), Bp = (0, Zp.useRef)(!1), Ip = (0, Zp.useRef)(null), {
+         width: lp,
+         height: bp
+       } = zp.t.large;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L306-L308` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L645-L647) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L306-L308)

```diff
-     function fT(TT, wT) {
-       return RT((async () => null === await (0, oT.g)(!0) && XT(TT, wT)))
-     }
+       function jp(pp) {
+         ap((op => (0, Mp.c)(op + pp, 0, 100)))
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L310-L318` → after: `L649-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L649-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L649-L716) · [Before (L310-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L310-L318)

```diff
-     function kT(TT, wT, NT) {
-       return RT((async () => JSON.stringify(await (0, oT.g)()) === JSON.stringify(TT) && (null === wT ? (await UT(), !0) : XT(wT, NT))))
-     }
-     async function XT(TT, wT) {
-       const NT = await rT.e.setItem(oT.d, TT);
-       return NT && jT(TT, wT), NT
-     }
-     async function UT() {
-       await rT.e.removeItem(oT.d), (0, YT.f)(null)
+       function qp(pp) {
+         const op = pp.currentTarget.getBoundingClientRect();
+         ap((0, Mp.c)((pp.clientX - op.left) / op.width * 100, 0, 100))
+       }
+       return (0, Xp.h)(Ip, {
+         adjust: pp => {
+           jp(pp * Yp)
+         },
+         setFraction: pp => {
+           ap(100 * pp)
+         },
+         endDrag: () => {}
+       }), (0, sp.jsxs)(wp.b, {
+         level: 3,
+         surface: "raised",
+         ref: Ip,
+ ... (52 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L321-L322` → after: `L719-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L719-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L719-L733) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L321-L322)

```diff
-     function lT() {
-       return RT(UT)
+     function Qp(pp) {
+       let {
+         side: op,
+         onClick: gp,
+         children: Zp
+       } = pp;
+       return (0, sp.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${op}`,
+         onClick: gp,
+         children: (0, sp.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: Zp
+         })
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L329` → after: `L749-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L749-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L749-L793) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L326-L329)

```diff
-       return RT((async () => {
-         const wT = await (0, oT.g)(!0);
-         return !(null === wT || !TT(wT)) && (await UT(), !0)
-       }))
+       const {
+         userContext: op
+       } = (0, Up.d)(), [Tp, zp] = (0, Zp.useState)(null), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(null), bp = null === pp || void 0 === pp ? void 0 : pp.packId, jp = null === pp || void 0 === pp ? void 0 : pp.sourceHash;
+       return (0, Zp.useEffect)((() => {
+         if (Dp(!1), lp(null), void 0 === bp) return;
+         let pp = !1;
+         return Promise.all([(0, dp.hasUsableWebGpuAdapter)(), (0, ep.c)()]).then((op => {
+           let [gp, Zp] = op;
+           var Tp;
+           pp || (zp(gp), Dp((null === Zp || void 0 === Zp || null === (Tp = Zp.listing) || void 0 === Tp ? void 0 : Tp.packId) === bp && Zp.listing.sourceHash === jp))
+         })).catch((op => {
+           console.error("Failed to check whether this shader pack can be used", op), pp || zp(!1)
+         })), () => {
+           pp = !0
+         }
+       }), [bp, jp]), {
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L332-L333` → after: `L796-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L796-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L796-L828) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L332-L333)

```diff
-     function gT(TT, wT) {
-       return "active" === eT(TT, wT).kind
+     function Np(pp) {
+       let {
+         packUse: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Vp.D)(), {
+         webGpuUsable: Zp,
+         inUse: Tp,
+         busy: zp,
+         errorKey: Op,
+         use: Dp
+       } = op, ap = (0, tp.c)(), Bp = Tp && !ap;
+       return (0, sp.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, sp.jsxs)(lp.m, {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L336` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L831) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L336)

```diff
-     function eT(TT, wT) {
+     function po() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L338-L366` → after: `L833-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L833-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L833-L904) · [Before (L338-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L338-L366)

```diff
-       if (null === TT) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, xT.f)(TT)) return {
-         kind: "active"
-       };
-       if (LT(TT)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.ok) && (TT.validation.failedInGame || !TT.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === wT) return {
- ... (13 more removed lines; see GitHub link above)
+       const {
+         t: op
+       } = (0, Vp.D)(), gp = (0, Ip.useNavigatePreserveSearch)(), {
+         packId: zp
+       } = (0, Tp.x)(), {
+         userContext: Op,
+         isUserContextUpdating: Dp
+       } = (0, Up.d)(), [bp, qp] = (0, Zp.useState)(null), [Cp, dp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(0), Rp = (0, Zp.useRef)(0);
+ 
+       function Fp() {
+         var pp;
+         null !== (pp = (0, Ip.getPreviousLocation)()) && void 0 !== pp && pp.startsWith(yp.Q) ? gp(-1) : gp(yp.Q)
+       }(0, ip.e)(Fp), (0, Wp.d)(), (0, Zp.useEffect)((() => {
+         if (Dp || void 0 === zp) return;
+         const pp = ++Rp.current;
+         dp(null), rp.d.getShaderPack(Op, zp).then((op => {
+ ... (56 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L370` → after: `L908-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L908-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L908-L926) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L370)

```diff
-       return !(0, yT.j)(TT.manifest.apiVersion)
+       let {
+         item: op,
+         favourites: gp,
+         packUse: Zp
+       } = pp;
+       const Tp = gp.isFavourite(op.packId);
+       return (0, sp.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [dp.featureFlags.settings.canUseShaderPacks && (0, sp.jsx)(Np, {
+           packUse: Zp
+         }), (0, sp.jsx)(lp.B, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             gp.toggle(op.packId)
+           },
+           isLiked: !0 === Tp,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L374` → after: `L930-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L930-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L930-L1018) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L374)

```diff
-       return mT ??= TT.eZ((0, VT.shaderPackTextures)()), mT
+       let {
+         item: op,
+         ownerPreview: gp,
+         bloxdhubSlug: Zp,
+         actions: Tp
+       } = pp;
+       const {
+         t: Dp
+       } = (0, Vp.D)(), ap = (0, Cp.p)(), Bp = null === Zp ? null : (0, zp.d)(Zp);
+       return (0, sp.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [op.description && (0, sp.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: op.description
+         }), (0, sp.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L377-L379` → after: `L1021-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1021-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L1021-L1047) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L377-L379)

```diff
-     function iT(TT, wT) {
-       var NT;
-       return (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.headerVersion) !== ET(wT)
+     function Zo(pp) {
+       let {
+         label: op,
+         time: gp,
+         now: Zp
+       } = pp;
+       const {
+         t: Tp,
+         selectedLanguage: zp
+       } = (0, Vp.D)(), Op = new Date(gp);
+       let ap = Op.toLocaleDateString();
+       if (Zp - gp <= 30 * Dp.l) {
+         const pp = (0, Vp.o)(zp.code, "shaderPackListing:timeAgo");
+         ap = Tp("shaderPackListing:timeAgo", {
+           time: (0, Dp.bb)(pp, gp, Zp)
+         })
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L383-L386` → after: `L1060-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1060-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L1060-L1072) · [Before (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L383-L386)

```diff
-       return RT((async () => {
-         const wT = await (0, oT.g)(!0);
-         (null !== TT || null !== wT && null !== (0, xT.h)(wT)) && jT(wT, TT)
-       }))
+       let {
+         item: op,
+         className: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, zp.D)();
+       return null === op.renderId || op.previewsOutdated ? (0, Op.jsx)("div", {
+         className: Tp()("ShaderPackPreviewsNotice", gp),
+         children: (0, Op.jsx)("span", {
+           children: Zp(null === op.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L389-L392` → after: `L1086-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1086-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L1086-L1119) · [Before (L389-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L389-L392)

```diff
-     function KT() {
-       return RT((async () => {
-         (0, YT.f)(null)
-       }))
+     function Bp(pp) {
+       let {
+         selected: op,
+         onSelect: gp,
+         imageUrl: Zp
+       } = pp;
+       const {
+         t: Bp
+       } = (0, Op.D)();
+       return (0, ap.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: zp.F.map((pp => {
+           const zp = Zp(pp);
+           return (0, ap.jsxs)("button", {
+             type: "button",
+             "aria-pressed": pp === op,
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L395-L396` → after: `L1138-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1138-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/174.js#L1138-L1180) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/174.js#L395-L396)

```diff
-     function jT(TT, wT) {
-       null !== TT && gT(TT, wT) && !(0, GT.shaderPackPresetTestStopsForcing)(TT) ? (0, YT.f)(null !== (0, xT.h)(TT) ? "builtIn" : "active") : (0, YT.f)(null)
+     function lp(pp, op, gp) {
+       const Tp = (0, Zp.useRef)(gp);
+       Tp.current = gp, (0, Zp.useEffect)((() => {
+         const gp = pp.current;
+         if (!op || null === gp) return;
+         let Zp = null;
+         const zp = pp => {
+             Zp = null;
+             const op = pp.touches[0];
+             1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
+               x: op.clientX,
+               y: op.clientY,
+               time: pp.timeStamp,
+               target: pp.target
+             })
+           },
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L2)

```diff
- export const ids = [175];
+ export const ids = [175, 183];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   9037: (TT, wT, NT) => {
+   9309: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       loadPageShaderPackCompiler: () => Bw
+       SHADER_PACK_PRESETS: () => ap,
+       isShaderPackPreset: () => Bp,
+       loadShaderPackPreset: () => lp,
+       shippedPresetOf: () => Ip,
+       toStoredPreset: () => bp,
+       turnOffFailedPreset: () => qp,
+       withCurrentPreset: () => jp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8` → after: `L14-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L14-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L218) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L8)

```diff
-     var dT = {};
+     var Zp = gp(9281),
+       Tp = gp(9314),
+       zp = gp(5617),
+       Op = gp(1281),
+       Dp = gp(5583);
+     const ap = ["low", "high", "ultra"];
+ 
+     function Bp(pp) {
+       return ap.includes(pp)
+     }
+ 
+     function Ip(pp) {
+       return Bp(pp.preset) ? pp.preset : void 0
+     }
+     async function lp(pp) {
+       const {
+ ... (189 more added lines; see GitHub link above)
```
