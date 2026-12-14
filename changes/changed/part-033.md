# Changed — Bundle Modifications Report (Part 033 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `33 / 106` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 73. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1032-L1047` → after: `L2294-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2294-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2294-L2314) · [Before (L1032-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1032-L1047)

```diff
-         }), (0, lT.jsx)(Rw, {
-           race: yT,
-           close: NT
-         }), (0, lT.jsx)(tT, {
-           race: yT,
-           team: yT.own.team,
-           openPrize: YT
-         }), Date.now() < yT.endsAtMs && (0, lT.jsx)(mT.m, {
-           className: "TeamRaceAction",
-           analyticsClick: {
-             id: "team_race.open_store"
-           },
-           onClick: () => {
-             NT(), (0, hT.j)({
-               mode: "self",
-               source: "teamRace"
+         }
+       }(bp.values())), (0, Zp.useLayoutEffect)((() => {
+         var pp;
+         jp.current = Dp, null === (pp = qp.current) || void 0 === pp || pp.call(qp), qp.current = null
+       }), [Dp]);
+       const [Cp, ip] = (0, Zp.useState)(null);
+       (0, Zp.useEffect)((() => {
+         if (!Cp) return;
+         const pp = setTimeout((() => {
+           ip(null)
+         }), 5e3);
+         return () => {
+           clearTimeout(pp)
+         }
+       }), [Cp]);
+       const Up = (0, Zp.useCallback)(((pp, op) => {
+ ... (5 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1049-L1050` → after: `L2316-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2316-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2316-L2422) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1049-L1050)

```diff
-           },
-           children: dT("teamRace:openStore")
+           })
+         }), [zp]),
+         rp = (0, Zp.useCallback)(((pp, op, gp) => {
+           ap(uo(Eo.get(), pp, op)), gp && "join" in op && Up(pp, op.join)
+         }), [ap, Up]),
+         {
+           drag: dp,
+           press: Sp,
+           consumeClick: Rp
+         } = Vg(Dp, Ip, rp),
+         Fp = (0, Zp.useRef)(null);
+       Fp.current = (pp, op) => {
+         const gp = op.target;
+         Bp && gp.closest("[data-panel-drag]") && !gp.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Sp(pp, op)
+       };
+       const Ap = pp => {
+ ... (91 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1057-L1059` → after: `L2429-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2429-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2429-L2432) · [Before (L1057-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1057-L1059)

```diff
-         race: wT,
-         result: NT,
-         className: dT
+         label: op,
+         hint: gp,
+         checked: Zp,
+         onChange: Tp
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1063-L1069` → after: `L2451-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2451-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2451-L2455) · [Before (L1063-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1063-L1069)

```diff
-       } = (0, xT.G)(), {
-         team: YT,
-         superGems: GT,
-         place: oT
-       } = wT.own, VT = NT.winningTeam === YT && "top" !== NT.ownPrize && "skin" !== NT.ownPrize && null !== oT && oT <= wT.prizePlaces, hT = null !== oT && !VT;
-       return (0, lT.jsxs)("span", {
-         className: yT()("TeamRaceFinalScore", dT, gT(YT)),
+       } = (0, vp.D)(), {
+         reset: op
+       } = vg();
+       return op ? (0, mp.jsxs)("div", {
+         className: "CodeEditorMoreOptionsRow",
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1071-L1078` → after: `L2457-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2457-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2457-L2462) · [Before (L1071-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1071-L1078)

```diff
-           labelKey: "teamRace:yourScore",
-           gems: GT
-         }), hT && (0, lT.jsx)("span", {
-           className: "TeamRacePlace",
-           children: rT("teamRace:placeOnTeam", {
-             place: oT.toLocaleString(),
-             team: bT(rT, YT)
-           })
+           label: pp("codeEditorPanels:panelLayout"),
+           hint: pp("codeEditorPanels:panelLayoutHint")
+         }), (0, mp.jsx)(Cp.f, {
+           className: "CodeEditorButton",
+           onClick: op,
+           children: pp("codeEditorPanels:resetLayout")
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1080` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2464) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1080)

```diff
-       })
+       }) : null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1085-L1088` → after: `L2469-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2469-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2469-L2472) · [Before (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1085-L1088)

```diff
-         race: wT,
-         result: NT,
-         close: dT,
-         sting: rT
+         engine: op,
+         onSetEngine: gp,
+         aiHints: Zp,
+         variation: Tp
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1092-L1182` → after: `L2476-L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2476-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2476-L2520) · [Before (L1092-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1092-L1182)

```diff
-       } = (0, xT.G)(), {
-         winningTeam: GT,
-         ownPrize: hT,
-         restPrizeTo: WT
-       } = NT, {
-         team: BT,
-         superGems: FT
-       } = wT.own, RT = GT === BT, ST = wT.prizes[BT], AT = bT(YT, BT), DT = JT(null !== hT && void 0 !== hT ? hT : "skin"), MT = OT(YT, ST, DT), uT = null === hT ? null : "rest" === hT ? ST.restPack : ST.topPack, [fT, kT] = HT(wT, BT);
-       return Gw(rT && null !== hT), null !== fT ? fT : (0, lT.jsxs)("div", {
-         className: yT()("PremiumCurrencyPurchase TeamRace", {
-           TeamRaceLost: !RT
-         }),
-         children: [(0, lT.jsxs)("div", {
-           className: yT()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", gT(GT)),
-           children: [RT && (0, lT.jsxs)(lT.Fragment, {
-             children: [(0, lT.jsx)(VT.d, {
- ... (75 more removed lines; see GitHub link above)
+       } = (0, vp.D)(), [Op] = (0, yo.m)(yo.i), {
+         answer: Dp,
+         hasPlayer: ap
+       } = (0, Ao.h)(Fo.g);
+       return (0, mp.jsxs)("div", {
+         className: "CodeEditorMoreOptions",
+         children: [(0, mp.jsx)(oo.b, {
+           children: zp("codeEditor:moreOptions")
+         }), op && (0, mp.jsx)(Ag, {
+           label: zp("codeEditorEngine:toggle"),
+           hint: zp("codeEditorEngine:toggleHint"),
+           checked: "ses" === op,
+           onChange: pp => {
+             gp(pp ? "ses" : "quickjs")
+           }
+         }), Zp && (0, mp.jsx)(Ag, {
+ ... (29 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1187-L1216` → after: `L2525-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2525-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2525-L2527) · [Before (L1187-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1187-L1216)

```diff
-   },
-   37431: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => rT
-     });
-     const dT = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       yT = {
-         ...dT,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
- ... (14 more removed lines; see GitHub link above)
+     var Jg = gp(1847),
+       Lg = gp(37784),
+       kg = gp(37793);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1219-L1309` → after: `L2530-L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2530-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2530-L2619) · [Before (L1219-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1219-L1309)

```diff
-       return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
-     }
-   },
-   37034: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       soundManager: () => bT,
-       soundVolumes: () => XT
-     });
-     var dT = NT(12045),
-       yT = NT(884),
-       rT = NT(7311),
-       xT = NT(12043),
-       YT = NT(37039),
-       GT = NT(37087),
-       oT = NT(37048),
-       VT = NT(443),
- ... (75 more removed lines; see GitHub link above)
+       let {
+         close: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, vp.D)(), Zp = [{
+         name: gp("codeEditor:welcomeTutorial"),
+         tutorial: "welcome"
+       }, {
+         name: gp("codeEditor:docsOverviewTutorial"),
+         tutorial: "docsOverview"
+       }, {
+         name: gp("codeEditorAiTutorial:tutorialName"),
+         tutorial: "aiHelperOverview"
+       }];
+       return (0, mp.jsxs)("div", {
+ ... (74 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1311-L1332` → after: `L2621-L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2621-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2621-L2672) · [Before (L1311-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1311-L1332)

```diff
-           setPannerAttr: TT => {
-             let {
-               coneInnerAngle: NT,
-               coneOuterAngle: yT = 360,
-               coneOuterGain: rT,
-               distanceModel: xT,
-               maxDistance: YT,
-               panningModel: GT,
-               refDistance: oT,
-               rolloffFactor: VT
-             } = TT;
-             return this._setPannerAttr({
-               id: wT,
-               coneInnerAngle: NT,
-               coneOuterAngle: yT,
-               coneOuterGain: rT,
- ... (6 more removed lines; see GitHub link above)
+           Zp = (0, kg.G)(gp),
+           zp = Mp.NotificationProvider.subscribePopupChanges(gp);
+         return () => {
+           var pp;
+           clearTimeout(op), Zp(), zp(), null === (pp = Tp.current) || void 0 === pp || pp.tearDownNotification()
+         }
+       }), []), (0, mp.jsxs)(Cp.d, {
+         className: "CodeEditorButton WinterGameJamButton",
+         ariaLabel: gp("winterGameJam:button"),
+         onClick: Op,
+         children: [(0, mp.jsx)(Lp.e, {
+           name: "snowflake"
+         }), (0, mp.jsx)("span", {
+           className: "WinterGameJamButtonLabel",
+           children: gp("winterGameJam:button")
+         })]
+ ... (36 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1334-L1336` → after: `L2674-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2674-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2674-L2730) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1334-L1336)

```diff
-           setPosition: TT => {
-             var NT;
-             return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
+           onKeyDown: pp => {
+             pp.nativeEvent.isComposing || 229 === pp.nativeEvent.keyCode ? pp.stopPropagation() : "Escape" !== pp.key && (pp.stopPropagation(), null === Bp || void 0 === Bp || Bp(pp), pp.defaultPrevented || "Enter" !== pp.key || ap && pp.shiftKey || (pp.preventDefault(), jp()))
+           }
+         }), (0, mp.jsx)(Cp.d, {
+           className: "PanelPromptSend",
+           disabled: !bp,
+           onClick: jp,
+           ariaLabel: lp("codeEditorPanels:send"),
+           children: (0, mp.jsx)(Lp.e, {
+             name: "arrow-up"
+           })
+         })]
+       })
+     }));
+ 
+     function Yg(pp) {
+ ... (41 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1338-L1340` → after: `L2732-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2732-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2732-L2757) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1338-L1340)

```diff
-           setMuffle: TT => {
-             const NT = this.liveHowl();
-             return NT && (0, fT.d)(NT, wT, TT), dT
+           maxLength: Jp.Tc,
+           rows: 1,
+           placeholder: Op ? gp("touchOnly" === (0, Gg.e)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
+             channel: Op.channelName
+           }) : gp("codeEditorChat:placeholder"),
+           before: Op && (0, mp.jsx)("button", {
+             type: "button",
+             className: "CodeEditorChatChannel",
+             style: {
+               backgroundColor: Op.elementBgColor
+             },
+             onClick: () => {
+               Hg.c.selectNextChannel(), op.current.focus()
+             },
+             children: (0, mp.jsx)(wg.d, {
+               text: Op.elementContent
+ ... (10 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1342-L1343` → after: `L2759-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2759-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2759-L2767) · [Before (L1342-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1342-L1343)

```diff
-         };
-         return dT
+         })]
+       })
+     }
+     var xg = gp(18),
+       Qg = gp(2561),
+       Eg = gp(1678);
+     class hg {
+       constructor(pp, op, gp) {
+         this.measure = pp, this.apply = op, this.now = gp, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1345-L1346` → after: `L2769-L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2769-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2769-L2771) · [Before (L1345-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1345-L1346)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       get rect() {
+         var pp, op;
+         return null !== (pp = null === (op = this.last) || void 0 === op ? void 0 : op.rect) && void 0 !== pp ? pp : null
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1348-L1349` → after: `L2773-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2773-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2773-L2799) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1348-L1349)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sync() {
+         const pp = function(pp) {
+           const op = Math.round(pp.left),
+             gp = Math.round(pp.top);
+           return {
+             left: op,
+             top: gp,
+             width: Math.round(pp.right) - op,
+             height: Math.round(pp.bottom) - gp
+           }
+         }(this.measure());
+         if (pp.width <= 0 || pp.height <= 0) return;
+         const op = this.now(),
+           gp = this.last;
+         let Zp = {
+           width: pp.width,
+ ... (11 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1351-L1354` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2801-L2802) · [Before (L1351-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1351-L1354)

```diff
-       unloadOnceIdle() {
-         (0, xT.h)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       stop() {
+         null !== this.last && (this.last = null, this.apply(null))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1356-L1357` → after: `L2804-L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2804-L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2804-L2877) · [Before (L1356-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1356-L1357)

```diff
-       setGlobalVolume(TT) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
+     }
+ 
+     function tg(pp) {
+       const {
+         style: op
+       } = document.documentElement;
+       for (const [gp, Zp] of [
+           ["--worldViewLeft", null === pp || void 0 === pp ? void 0 : pp.left],
+           ["--worldViewTop", null === pp || void 0 === pp ? void 0 : pp.top],
+           ["--worldViewWidth", null === pp || void 0 === pp ? void 0 : pp.width],
+           ["--worldViewHeight", null === pp || void 0 === pp ? void 0 : pp.height]
+         ]) void 0 === Zp ? op.removeProperty(gp) : op.setProperty(gp, `${Zp}px`)
+     }
+     var eg = gp(1662);
+ 
+     function fg(pp) {
+ ... (58 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1359-L1384` → after: `L2879-L2924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2879-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2879-L2924) · [Before (L1359-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1359-L1384)

```diff
-       _setPannerAttr(TT) {
-         let {
-           id: wT,
-           coneInnerAngle: NT = 360,
-           coneOuterAngle: dT = 360,
-           coneOuterGain: yT = 0,
-           distanceModel: rT = "inverse",
-           maxDistance: xT = 1e3,
-           panningModel: YT = "HRTF",
-           refDistance: GT = WT.d,
-           rolloffFactor: oT = 1
-         } = TT;
-         const VT = this.liveHowl();
-         if (null === VT) return;
-         VT.pannerAttr({
-           coneOuterAngle: dT
- ... (10 more removed lines; see GitHub link above)
+     }
+ 
+     function ZZ(pp) {
+       const [op, gp] = (0, Zp.useState)(!1), [Tp, zp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)(null);
+       (0, Zp.useEffect)((() => {
+         if (!op) return;
+         let pp = null,
+           gp = null,
+           Zp = 1 / 0;
+         const Tp = (0, Eg.E)((op => {
+           Zp += op;
+           const Tp = Op.current;
+           if (Tp === gp && Zp < 100) return;
+           gp = Tp, Zp = 0;
+           const ap = Tp && Dp.gameBridge.lookup("blockAtViewPoint", Tp);
+           var Bp, Ip;
+ ... (30 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1386` → after: `L2926-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2926-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2926-L2930) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1386)

```diff
-         VT.pannerAttr(hT, wT)
+       return {
+         picking: op,
+         setPicking: gp,
+         hovered: Tp,
+         slotHandlers: lp
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1389-L1401` → after: `L2933-L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2933-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2933-L2950) · [Before (L1389-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1389-L1401)

```diff
-     const bT = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
-           const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const NT of wT) NT.setGlobalVolume(TT)
-         }))
-       }
-       play(TT, wT) {
-         var NT;
-         let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
-           YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
-           GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
-           VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+ 
+     function TZ(pp) {
+       Dp.gameBridge.send("setFreeCameraMovesFly", pp)
+     }
+ 
+     function zZ(pp) {
+       let {
+         shown: op,
+         inView: gp,
+         setShown: Op,
+         canInsertCode: Dp,
+         unlock: ap
+       } = pp;
+       const {
+         t: Ip
+       } = (0, vp.D)(), {
+ ... (2 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1403-L1408` → after: `L2952-L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2952-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2952-L2991) · [Before (L1403-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1403-L1408)

```diff
-         (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
-         const FT = (0, dT.k)(TT),
-           ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
-         if (!rT) {
-           const TT = ST.play(VT);
-           return TT.setRelativeVolume(wT), TT
+         null === (pp = bp.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === pp || pp.focus()
+       }), []), {
+         control: ip,
+         take: Up,
+         release: rp,
+         blocked: dp
+       } = function(pp, op) {
+         const [gp, Tp] = (0, Zp.useState)("none"), Op = (0, Zp.useRef)("none"), [Dp, ap] = (0, Zp.useState)(!1), Bp = pp => {
+           Op.current = pp, Tp(pp)
+         }, Ip = (0, Zp.useCallback)((() => {
+           const gp = Op.current;
+           "none" !== gp && (Bp("none"), (0, eg.A)(op.request), "mouse" === gp && pp())
+         }), [pp, op]), lp = (0, Zp.useCallback)((pp => {
+           fg(op.request) ? ap(!0) : (Bp("mouse" === pp && "touchOnly" !== (0, Gg.e)() ? "mouse" : "touch"), (0, eg.x)(op.request))
+         }), [op]);
+         return (0, zp.f)("pointerLockUpdate", (pp => {
+ ... (24 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1410-L1436` → after: `L2993-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2993-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L2993-L3031) · [Before (L1410-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1410-L1436)

```diff
-         const AT = (0, mT.e)(),
-           DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
-           MT = AT.lK.XM(AT.wZ);
-         if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
-         let fT;
-         if (!VT) {
-           if (!this.spatialVoices.admit({
-               group: kT.has(FT) ? null : (0, RT.m)(TT),
-               loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
-               startMs: performance.now(),
-               getDurationMs: () => {
-                 var TT, wT;
-                 return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
-               },
-               isAlive: () => {
-                 var TT, wT;
- ... (11 more removed lines; see GitHub link above)
+       }(jp, ap), Sp = (0, Lo.p)(ko.e);
+       (0, Zp.useEffect)((() => {
+         "touch" !== ip || "shown" !== op || Sp ? "none" === ip && "expanded" === op && Op("shown") : Op("expanded")
+       }), [ip, Sp]),
+       function(pp, op, gp) {
+         const Tp = (0, Zp.useRef)(op);
+         Tp.current = op;
+         const zp = (0, Zp.useRef)(null);
+         (0, Zp.useLayoutEffect)((() => {
+           if (!gp) return;
+           const op = new hg((() => pp.current.getBoundingClientRect()), (pp => {
+             var op;
+             "none" !== Tp.current && tg(null !== (op = null === pp || void 0 === pp ? void 0 : pp.rect) && void 0 !== op ? op : null), (0, Eg.N)().setGameView(pp)
+           }), (() => performance.now()));
+           zp.current = op, op.sync();
+           const Zp = (0, Eg.D)((() => {
+ ... (23 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1438-L1461` → after: `L3033-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L3033-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L3033-L3049) · [Before (L1438-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1438-L1461)

```diff
-         return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
-           refDistance: GT
-         }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
-       }
-       preload(TT) {
-         const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
-         if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
-         for (const NT of wT) this.loadSound(this.stereoSounds, NT)
-       }
-       preloadAtIdle(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
-         const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
-         for (const yT of NT) this.idlePreloads.add(yT);
-         const dT = this.idlePreloadGeneration;
-         (0, AT.b)(NT, {
-           ...wT,
- ... (8 more removed lines; see GitHub link above)
+       } = ZZ((pp => {
+         Tp.e.Zl("CodeEditorInsertText", {
+           text: `[${pp.join(", ")}]`,
+           focus: !lp
+         }), (0, ko.e)() && Op("hidden")
+       })), Jp = function() {
+         const {
+           allowed: pp,
+           movesFly: op
+         } = (0, Bp.i)("freeCamera"), gp = (0, Zp.useRef)(op), Tp = (0, Zp.useRef)(op);
+         return Tp.current !== op && (Tp.current = op, gp.current = op), (0, Zp.useEffect)((() => () => {
+           gp.current && TZ(!1)
+         }), []), {
+           allowed: pp,
+           on: op,
+           toggle: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1464-L1471` → after: `L3168-L3207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L3168-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L3168-L3207) · [Before (L1464-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1464-L1471)

```diff
-       }
-       loadSound(TT, wT) {
-         const NT = TT[wT];
-         if (NT) return NT;
-         const yT = this.makeSound(TT, wT);
-         for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
-           var rT;
-           TT[xT] || this.makeSound(TT, xT)
+       })
+     }
+     var aZ = gp(41719),
+       BZ = gp(41724),
+       IZ = gp(6258),
+       lZ = gp(1401),
+       bZ = gp(1415),
+       jZ = gp(37850),
+       qZ = gp(37845);
+     const CZ = {
+         request: eg.c,
+         wanted: () => (0, bZ.j)(lZ.b.stack())
+       },
+       iZ = {
+         request: eg.f,
+         wanted: () => null !== lZ.b.topDialog()
+ ... (24 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1473-L1486` → after: `L3209-L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L3209-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L3209-L3223) · [Before (L1473-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1473-L1486)

```diff
-         return yT
-       }
-       makeSound(TT, wT) {
-         (0, DT.f)(wT);
-         const NT = new lT(wT, FT.b.get("soundVolume"));
-         return TT[wT] = NT, NT
-       }
-       freeSoundsAfterGame() {
-         (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const TT of [this.stereoSounds, this.spatialSounds])
-           for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
-       }
+       }), [pp])
+     }
+     var vZ = gp(41727),
+       SZ = gp(1981),
+       RZ = gp(4232);
+     const FZ = (0, Zp.lazy)((() => Promise.all([gp.e(355), gp.e(351), gp.e(354), gp.e(350), gp.e(116), gp.e(353), gp.e(352), gp.e(349)]).then((() => gp(54597))))),
+       AZ = (0, Zp.lazy)((() => Promise.all([gp.e(110), gp.e(112), gp.e(113), gp.e(111), gp.e(357)]).then((() => gp(54764))))),
+       yZ = (0, Zp.lazy)((() => Promise.all([gp.e(355), gp.e(354), gp.e(116), gp.e(112), gp.e(113), gp.e(111), gp.e(353), gp.e(352), gp.e(114)]).then((() => gp(54768)))));
+ 
+     function sZ(pp) {
+       return Dp.gameBridge.query("worldCodeAiChunk", pp)
+     }
+ 
+     function JZ() {
+       return Dp.gameBridge.query("worldCodeAiGameState", null)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1488` → after: `L3225-L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L3225-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/251.js#L3225-L6371) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/251.js#L1488)

```diff
-   }
+ 
+     function LZ(pp) {
+       const {
+         gsUrl: op,
+         gameNameWithVariation: gp,
+         lobbyName: Zp
+       } = Bo();
+       return (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${op}/code/get-lobby-code`, Ip._c["get-lobby-code"].toBuffer({
+         gameNameWithVariation: gp,
+         lobbyName: Zp,
+         path: pp
+       }), {
+         retries: 1
+       })
+     }
+ 
+ ... (3131 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L6)

```diff
-   37090: (TT, wT, NT) => {
-     NT.d(wT, {
-       encode: () => KT
+   37615: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       getLatestPublishedUpdateLog: () => Dp,
+       updateLogsData: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L319` → after: `L9-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L9-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L2891) · [Before (L8-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L319)

```diff
-     var dT = (TT => (TT[TT.Border = -1] = "Border", TT[TT.Data = 0] = "Data", TT[TT.Function = 1] = "Function", TT[TT.Position = 2] = "Position", TT[TT.Timing = 3] = "Timing", TT[TT.Alignment = 4] = "Alignment", TT))(dT || {});
-     const yT = [1, 0],
-       rT = [2, 3],
-       xT = [3, 2],
-       YT = {
-         L: [0, 1],
-         M: yT,
-         Q: rT,
-         H: xT
-       },
-       GT = /^\d*$/,
-       oT = /^[A-Z0-9 $%*+./:-]*$/,
-       VT = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       hT = 1,
-       mT = 40,
-       WT = [
- ... (296 more removed lines; see GitHub link above)
+     var Zp = gp(185),
+       Tp = gp(432);
+     const zp = "\xa0\xa0\xa0\xa0",
+       Op = [{
+         author: ["Xander", "pegasys"],
+         date: new Date("2026-12-11T15:00:00Z"),
+         title: "Snowball Forts \u2744\ufe0f",
+         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
+         image: "snowball_forts_jolly_jim.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "snowballForts"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+ ... (2867 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L322-L340` → after: `L2894-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L2894-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/252.js#L2894-L2896) · [Before (L322-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/252.js#L322-L340)

```diff
-       if (TT < hT || TT > mT) throw new RangeError("Version number out of range");
-       let wT = (16 * TT + 128) * TT + 64;
-       if (TT >= 2) {
-         const NT = Math.floor(TT / 7) + 2;
-         wT -= (25 * NT - 10) * NT - 55, TT >= 7 && (wT -= 36)
-       }
-       return wT
-     }
- 
-     function ET(TT, wT) {
-       return Math.floor(LT(TT) / 8) - WT[wT[0]][TT] * BT[wT[0]][TT]
-     }
- 
-     function iT(TT, wT) {
-       const NT = wT.map((TT => 0));
-       for (const dT of TT) {
- ... (3 more removed lines; see GitHub link above)
+       const op = Date.now();
+       let gp = null;
+       for (const Zp of Op) Zp.date.getTime() > op || pp && !pp(Zp) || (!gp || Zp.date.getTime() > gp.date.getTime()) && (gp = Zp);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [252, 253];
+ export const ids = [253];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L37` → after: `L4-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L5384) · [Before (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L37)

```diff
-   37223: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => GT
-     });
-     var dT = NT(5037),
-       yT = NT(1414),
-       rT = NT(5072),
-       xT = NT(1828),
-       YT = NT(1513);
- 
-     function GT(TT) {
-       let {
-         text: wT,
-         shareLabel: NT
-       } = TT;
-       const {
- ... (18 more removed lines; see GitHub link above)
+   37619: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(pp, op, gp) {
+               pp.exports = gp(7588)
+             },
+             5036: function(pp, op, gp) {
+               gp(1719), gp(5677), gp(6394), gp(5334), gp(6969), gp(2021), gp(8328), gp(2129);
+               var Zp = gp(1287);
+               pp.exports = Zp.Promise
+             },
+             2582: function(pp, op, gp) {
+               gp(1646), gp(6394), gp(2004), gp(462), gp(8407), gp(2429), gp(1172), gp(8288), gp(1274), gp(8201), gp(6626), gp(3211), gp(9952), gp(15), gp(9831), gp(7521), gp(2972), gp(6956), gp(5222), gp(2257);
+               var Zp = gp(1287);
+ ... (5365 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L39-L71` → after: `L5386-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L5386-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L5386-L5412) · [Before (L39-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L39-L71)

```diff
-           disabled: oT,
-           children: oT ? GT("general:copied") : hT ? NT : GT("general:copy")
-         })]
-       })
-     }
-   },
-   37597: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       DevPhoneTestOverlay: () => RT
-     });
-     var dT = NT(78),
-       yT = NT(37090),
-       rT = NT(834),
-       xT = NT(387),
-       YT = NT(37223),
-       GT = NT(5661),
- ... (17 more removed lines; see GitHub link above)
+           __webpack_module_cache__ = {};
+ 
+         function __nested_webpack_require_223763__(pp) {
+           var op = __webpack_module_cache__[pp];
+           if (void 0 !== op) return op.exports;
+           var gp = __webpack_module_cache__[pp] = {
+             id: pp,
+             exports: {}
+           };
+           return __webpack_modules__[pp](gp, gp.exports, __nested_webpack_require_223763__), gp.exports
+         }
+         __nested_webpack_require_223763__.n = function(pp) {
+           var op = pp && pp.__esModule ? function() {
+             return pp.default
+           } : function() {
+             return pp
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L73-L79` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L5414) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L73-L79)

```diff
-             const TT = await fetch(rT.b, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: wT
-               } = await TT.json();
-             return Array.isArray(wT) && "string" === typeof wT[0] ? wT[0] : null
+             return this || new Function("return this")()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L81` → after: `L5416-L9444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L5416-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L5416-L9444) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L81)

```diff
-             return console.warn("The dev server gave no LAN address for the phone link", TT), null
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(pp, op) {
+           return Object.prototype.hasOwnProperty.call(pp, op)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return Ez
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var pp = __nested_webpack_require_223763__(4296),
+             op = __nested_webpack_require_223763__(5103),
+             gp = {
+               one: function(pp, op) {
+ ... (4013 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L83-L211` → after: `L9446-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L9446-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L9446-L9450) · [Before (L83-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L83-L211)

```diff
-         }().then((TT => {
-           NT && wT((0, hT.k)(window.location.href, TT, (0, VT.s)()))
-         })), () => {
-           NT = !1
-         }
-       }), [TT]), TT
-     }
- 
-     function FT(TT) {
-       let {
-         text: wT
-       } = TT;
-       const {
-         data: NT,
-         size: rT
-       } = (0, dT.useMemo)((() => (0, yT.encode)(wT, {
- ... (113 more removed lines; see GitHub link above)
+ 
+           function fZ(pp, op) {
+             (null == op || op > pp.length) && (op = pp.length);
+             for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
+             return Zp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L213-L291` → after: `L9452-L10943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L9452-L10943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L9452-L10943) · [Before (L213-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L213-L291)

```diff
-         }
-         this.mask = dT, this.applyMask(dT), this.drawFormatBits(dT)
-       }
-       size;
-       mask;
-       modules = [];
-       types = [];
-       getModule(TT, wT) {
-         return TT >= 0 && TT < this.size && wT >= 0 && wT < this.size && this.modules[wT][TT]
-       }
-       drawFunctionPatterns() {
-         for (let NT = 0; NT < this.size; NT++) this.setFunctionModule(6, NT, NT % 2 === 0, dT.Timing), this.setFunctionModule(NT, 6, NT % 2 === 0, dT.Timing);
-         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
-         const TT = this.getAlignmentPatternPositions(),
-           wT = TT.length;
-         for (let NT = 0; NT < wT; NT++)
- ... (63 more removed lines; see GitHub link above)
+           tZ.origXMLHttpRequest = XMLHttpRequest;
+           var KZ = function() {
+               function pp(pp, op, gp) {
+                 this.resp = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.resp = pp, this.item = op, this.onUpdateCallback = gp, this.mockReader()
+               }
+               var gp = pp.prototype;
+               return gp.set = function(pp, op, gp) {
+                 return Reflect.set(pp, op, gp)
+               }, gp.get = function(pp, op) {
+                 var gp = this,
+                   Zp = Reflect.get(pp, op);
+                 switch (op) {
+                   case "arrayBuffer":
+                   case "blob":
+                   case "formData":
+                   case "json":
+ ... (1476 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L294-L316` → after: `L10946-L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR10946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L10946-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L10946-L10955) · [Before (L294-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L294-L316)

```diff
-           }(yT);
-         for (let hT = 0, mT = 0; hT < dT; hT++) {
-           const wT = TT.slice(mT, mT + YT - yT + (hT < xT ? 0 : 1));
-           mT += wT.length;
-           const NT = iT(wT, oT);
-           hT < xT && wT.push(0), GT.push(wT.concat(NT))
-         }
-         const VT = [];
-         for (let hT = 0; hT < GT[0].length; hT++) GT.forEach(((TT, wT) => {
-           (hT !== YT - yT || wT >= xT) && VT.push(TT[hT])
-         }));
-         return VT
-       }
-       drawCodewords(TT) {
-         if (TT.length !== Math.floor(LT(this.version) / 8)) throw new RangeError("Invalid argument");
-         let wT = 0;
- ... (7 more removed lines; see GitHub link above)
+           }
+ 
+           function Fz(pp) {
+             for (var op = 1; op < arguments.length; op++) {
+               var gp = null != arguments[op] ? arguments[op] : {};
+               op % 2 ? Rz(Object(gp), !0).forEach((function(op) {
+                 (0, Sz.Z)(pp, op, gp[op])
+               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Rz(Object(gp)).forEach((function(op) {
+                 Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
+               }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L318-L583` → after: `L10957-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L10957-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/253.js#L10957-L11892) · [Before (L318-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/253.js#L318-L583)

```diff
-         }
-       }
-       applyMask(TT) {
-         if (TT < 0 || TT > 7) throw new RangeError("Mask value out of range");
-         for (let wT = 0; wT < this.size; wT++)
-           for (let NT = 0; NT < this.size; NT++) {
-             let dT;
-             switch (TT) {
-               case 0:
-                 dT = (NT + wT) % 2 === 0;
-                 break;
-               case 1:
-                 dT = wT % 2 === 0;
-                 break;
-               case 2:
-                 dT = NT % 3 === 0;
- ... (250 more removed lines; see GitHub link above)
+             return pp
+           }
+           var Az = function(pp) {
+               if (!pp || 0 === pp.length) return {};
+               for (var op = {}, gp = pp.split(";"), Zp = 0; Zp < gp.length; Zp++) {
+                 var Tp = gp[Zp].indexOf("=");
+                 if (!(Tp < 0)) {
+                   var zp = gp[Zp].substring(0, Tp).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
+                     Op = gp[Zp].substring(Tp + 1, gp[Zp].length);
+                   try {
+                     zp = decodeURIComponent(zp)
+                   } catch (pp) {}
+                   try {
+                     Op = decodeURIComponent(Op)
+                   } catch (pp) {}
+                   op[zp] = Op
+ ... (920 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254];
+ export const ids = [254, 255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L23` → after: `L4-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L36) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L23)

```diff
-   37095: function(TT) {
-     var wT;
-     "undefined" !== typeof self && self, wT = function() {
-       return function(TT) {
-         var wT = {};
- 
-         function NT(dT) {
-           if (wT[dT]) return wT[dT].exports;
-           var yT = wT[dT] = {
-             i: dT,
-             l: !1,
-             exports: {}
-           };
-           return TT[dT].call(yT.exports, yT, yT.exports, NT), yT.l = !0, yT.exports
-         }
-         return NT.m = TT, NT.c = wT, NT.d = function(TT, wT, dT) {
- ... (4 more removed lines; see GitHub link above)
+   37623: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       GemsBought: () => Qp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(4674),
+       ap = gp(37630),
+       Bp = gp(6654),
+       Ip = gp(4208),
+       lp = gp(4888),
+       bp = gp(3176),
+       jp = gp(5898),
+       qp = gp(4652),
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L25-L158` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L38-L42) · [Before (L25-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L25-L158)

```diff
-         }, NT.n = function(TT) {
-           var wT = TT && TT.__esModule ? function() {
-             return TT.default
-           } : function() {
-             return TT
-           };
-           return NT.d(wT, "a", wT), wT
-         }, NT.o = function(TT, wT) {
-           return Object.prototype.hasOwnProperty.call(TT, wT)
-         }, NT.p = "", NT(NT.s = 3)
-       }([function(TT, wT, NT) {
-         Object.defineProperty(wT, "__esModule", {
-           value: !0
-         });
-         var dT = function() {
-           function TT(TT, wT) {
- ... (118 more removed lines; see GitHub link above)
+         })
+       })),
+       Vp = 520,
+       vp = 220,
+       Sp = 100;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L160-L188` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L44-L52) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L160-L188)

```diff
-         function YT(TT) {
-           var wT = xT.locate(TT);
-           if (!wT) return null;
-           for (var NT = 0, dT = wT; NT < dT.length; NT++) {
-             var YT = dT[NT],
-               GT = rT.extract(TT, YT),
-               oT = yT.decode(GT.matrix);
-             if (oT) return {
-               binaryData: oT.bytes,
-               data: oT.text,
-               chunks: oT.chunks,
-               version: oT.version,
-               location: {
-                 topRightCorner: GT.mappingFunction(YT.dimension, 0),
-                 topLeftCorner: GT.mappingFunction(0, 0),
-                 bottomRightCorner: GT.mappingFunction(YT.dimension, YT.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function Rp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const Zp = ap.soundManager.play(pp, op);
+         1 !== gp && Zp.rate(gp)
+       } catch (Zp) {
+         console.warn("[gems-bought] a sound failed to play", Zp)
+       }
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L190-L209` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L54-L63) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L190-L209)

```diff
-         function oT(TT, wT, NT, yT) {
-           void 0 === yT && (yT = {});
-           var rT = GT;
-           Object.keys(rT || {}).forEach((function(TT) {
-             rT[TT] = yT[TT] || rT[TT]
-           }));
-           var xT = "attemptBoth" === rT.inversionAttempts || "invertFirst" === rT.inversionAttempts,
-             oT = "onlyInvert" === rT.inversionAttempts || "invertFirst" === rT.inversionAttempts,
-             VT = dT.binarize(TT, wT, NT, xT),
-             hT = VT.binarized,
-             mT = VT.inverted,
-             WT = YT(oT ? mT : hT);
-           return WT || "attemptBoth" !== rT.inversionAttempts && "invertFirst" !== rT.inversionAttempts || (WT = YT(oT ? hT : mT)), WT
-         }
-         oT.default = oT, wT.default = oT
-       }, function(TT, wT, NT) {
- ... (4 more removed lines; see GitHub link above)
+     function Fp(pp) {
+       const op = pp.getBoundingClientRect();
+       if (0 === op.width || 0 === op.height) return !1;
+       for (const gp of document.elementsFromPoint(op.left + op.width / 2, op.top + op.height / 2))
+         if (null === gp.closest(".GemsBoughtScreen")) {
+           if (pp.contains(gp)) return !0;
+           if (!yp(gp)) return !1
+         } return !1
+     }
+     const Ap = .9;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L211-L221` → after: `L65-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L65-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L65-L141) · [Before (L211-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L211-L221)

```diff
-         function yT(TT, wT, NT) {
-           return TT < wT ? wT : TT > NT ? NT : TT
-         }
-         var rT = function() {
-           function TT(TT, wT) {
-             this.width = TT, this.data = new Uint8ClampedArray(TT * wT)
-           }
-           return TT.prototype.get = function(TT, wT) {
-             return this.data[wT * this.width + TT]
-           }, TT.prototype.set = function(TT, wT, NT) {
-             this.data[wT * this.width + TT] = NT
+     function yp(pp) {
+       return !(pp instanceof HTMLImageElement || pp instanceof HTMLCanvasElement || pp instanceof HTMLVideoElement || pp instanceof HTMLIFrameElement || pp instanceof SVGElement) && [null, "::before", "::after"].every((op => function(pp) {
+         var op;
+         if ("none" !== pp.backgroundImage) return !1;
+         const gp = null === (op = /rgba?\(([^)]*)\)/.exec(pp.backgroundColor)) || void 0 === op ? void 0 : op[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === pp.backgroundColor || void 0 !== gp && Number(gp) < Ap
+       }(getComputedStyle(pp, op))))
+     }
+ 
+     function sp(pp) {
+       let {
+         flight: op,
+         count: gp,
+         total: Tp,
+         endAfterMs: zp = Sp,
+         takeHeld: Op,
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L223-L269` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L143-L147) · [Before (L223-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L223-L269)

```diff
-         }();
-         wT.binarize = function(TT, wT, NT, xT) {
-           if (TT.length !== wT * NT * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var YT = new rT(wT, NT), GT = 0; GT < wT; GT++)
-             for (var oT = 0; oT < NT; oT++) {
-               var VT = TT[4 * (oT * wT + GT) + 0],
-                 hT = TT[4 * (oT * wT + GT) + 1],
-                 mT = TT[4 * (oT * wT + GT) + 2];
-               YT.set(GT, oT, .2126 * VT + .7152 * hT + .0722 * mT)
-             }
-           for (var WT = Math.ceil(wT / 8), BT = Math.ceil(NT / 8), FT = new rT(WT, BT), RT = 0; RT < BT; RT++)
-             for (var ST = 0; ST < WT; ST++) {
-               var AT = 0,
-                 DT = 1 / 0,
-                 MT = 0;
-               for (oT = 0; oT < 8; oT++)
- ... (31 more removed lines; see GitHub link above)
+         }));
+         return () => {
+           clearTimeout(rp);
+           for (const pp of Sp) pp.onfinish = null, pp.cancel();
+           Up.d.addInFlight(Up.c, -dp)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L271-L278` → after: `L149-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L149-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L149-L234) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L271-L278)

```diff
-       }, function(TT, wT, NT) {
-         Object.defineProperty(wT, "__esModule", {
-           value: !0
-         });
-         var dT = NT(0),
-           yT = NT(6),
-           rT = NT(9),
-           xT = NT(10);
+       }), [op, gp, Tp, zp]), (0, rp.jsx)(rp.Fragment, {
+         children: Array.from({
+           length: gp
+         }, ((pp, op) => (0, rp.jsx)("div", {
+           ref: pp => {
+             ap.current[op] = pp
+           },
+           className: "GemsBoughtFlyingGem",
+           children: (0, rp.jsx)(Ip.e, {})
+         }, op)))
+       })
+     }
+     var Jp = gp(4645);
+     const Lp = 2600,
+       kp = 1900,
+       Mp = 260,
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L280-L282` → after: `L236-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L236-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L236-L254) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L280-L282)

```diff
-         function YT(TT, wT) {
-           for (var NT = TT ^ wT, dT = 0; NT;) dT++, NT &= NT - 1;
-           return dT
+     function Qp(pp) {
+       var op;
+       let {
+         bought: gp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Op.D)(), [Cp, ip] = (0, Zp.useState)("load"), [Vp, vp] = (0, Zp.useState)(null), [Sp, Ap] = (0, Zp.useState)(!1), [yp] = (0, Zp.useState)(Dp.b), Qp = (0, Zp.useRef)(null), Ep = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(Cp);
+       hp.current = Cp;
+       const tp = null !== (op = xp[gp.tier]) && void 0 !== op ? op : xp[0],
+         ep = bp.c[gp.tier],
+         fp = gp.bonus > 0 && null !== gp.bonusTrack,
+         [Kp, Np] = (0, Zp.useState)(yp);
+       (0, jp.f)(Kp ? "unseen" : null), (0, Zp.useEffect)((() => {
+         const pp = setTimeout((() => {
+           Np(!0)
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L285-L527` → after: `L261-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L261-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L261-L280) · [Before (L285-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L285-L527)

```diff
-         function GT(TT, wT) {
-           return wT << 1 | TT
-         }
-         var oT = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (227 more removed lines; see GitHub link above)
+       function To() {
+         var pp;
+         let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== hp.current) return;
+         const gp = po ? function() {
+           for (const pp of Up.d.getLandings(Up.c))
+             if (Fp(pp)) return pp;
+           return null
+         }() : null;
+         if (po && null === gp && null === oo.current && !op) return Ap(!0), void setTimeout((() => {
+           Do.current(!0)
+         }));
+         const Zp = null !== gp && void 0 !== gp ? gp : po ? oo.current : null,
+           Tp = null === (pp = Qp.current) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
+         null !== Zp && void 0 !== Tp ? (Zo(null === gp), vp({
+           landing: Zp,
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L529-L601` → after: `L282-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L282-L300) · [Before (L529-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L529-L601)

```diff
-         function mT(TT) {
-           var wT = function(TT) {
-             var wT = TT.height,
-               NT = Math.floor((wT - 17) / 4);
-             if (NT <= 6) return xT.VERSIONS[NT - 1];
-             for (var dT = 0, yT = 5; yT >= 0; yT--)
-               for (var rT = wT - 9; rT >= wT - 11; rT--) dT = GT(TT.get(rT, yT), dT);
-             var oT = 0;
-             for (rT = 5; rT >= 0; rT--)
-               for (yT = wT - 9; yT >= wT - 11; yT--) oT = GT(TT.get(rT, yT), oT);
-             for (var VT, hT = 1 / 0, mT = 0, WT = xT.VERSIONS; mT < WT.length; mT++) {
-               var BT = WT[mT];
-               if (BT.infoBits === dT || BT.infoBits === oT) return BT;
-               var FT = YT(dT, BT.infoBits);
-               FT < hT && (VT = BT, hT = FT), (FT = YT(oT, BT.infoBits)) < hT && (VT = BT, hT = FT)
-             }
- ... (57 more removed lines; see GitHub link above)
+       function zo() {
+         const pp = Ep.current;
+         "fly" === hp.current ? (0, qp.g)(gp) : "show" === hp.current && null !== pp && performance.now() - pp >= mp && To()
+       }
+       const Oo = (0, Zp.useRef)(zo);
+       Oo.current = zo;
+       const Do = (0, Zp.useRef)(To);
+       Do.current = To, (0, Zp.useEffect)((() => {
+         const pp = document.activeElement;
+         pp instanceof HTMLElement && !pp.matches("input, textarea, [contenteditable]") && pp.blur();
+         const op = pp => {
+           (Wp.has(pp.key) || "Tab" === pp.key) && (pp.preventDefault(), pp.stopImmediatePropagation(), Wp.has(pp.key) && !pp.repeat && Oo.current())
+         };
+         return window.addEventListener("keydown", op, {
+           capture: !0
+         }), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L603-L609` → after: `L302-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L302-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L302-L314) · [Before (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L603-L609)

```diff
-         wT.decode = function(TT) {
-           if (null == TT) return null;
-           var wT = mT(TT);
-           if (wT) return wT;
-           for (var NT = 0; NT < TT.width; NT++)
-             for (var dT = NT + 1; dT < TT.height; dT++) TT.get(NT, dT) !== TT.get(dT, NT) && (TT.set(NT, dT, !TT.get(NT, dT)), TT.set(dT, NT, !TT.get(dT, NT)));
-           return mT(TT)
+       }), []);
+       const [ao, Bo] = (0, Zp.useState)(!1);
+       (0, Zp.useEffect)((() => {
+         let pp = !0;
+         const op = () => {
+             pp && Bo(!0)
+           },
+           gp = setTimeout(op, Xp),
+           Zp = Qp.current;
+         Zp && Zp.decode().then(op, op);
+         for (const Tp of Jp.c) ap.soundManager.preload(Tp);
+         return () => {
+           pp = !1, clearTimeout(gp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L611-L655` → after: `L316-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L316-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L316-L335) · [Before (L611-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L611-L655)

```diff
-       }, function(TT, wT, NT) {
-         Object.defineProperty(wT, "__esModule", {
-           value: !0
-         });
-         var dT, yT, rT = NT(7),
-           xT = NT(8);
- 
-         function YT(TT, wT) {
-           for (var NT = [], dT = "", yT = [10, 12, 14][wT], rT = TT.readBits(yT); rT >= 3;) {
-             if ((oT = TT.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var xT = Math.floor(oT / 100),
-               YT = Math.floor(oT / 10) % 10,
-               GT = oT % 10;
-             NT.push(48 + xT, 48 + YT, 48 + GT), dT += xT.toString() + YT.toString() + GT.toString(), rT -= 3
-           }
-           if (2 === rT) {
- ... (29 more removed lines; see GitHub link above)
+       }), []), (0, Zp.useEffect)((() => {
+         ao && Kp && ip((pp => "load" === pp ? "show" : pp))
+       }), [ao, Kp]), (0, Zp.useEffect)((() => {
+         if ("show" === Cp) {
+           Ep.current = performance.now();
+           const pp = [setTimeout((() => {
+             Rp(tp.sting, .7)
+           }), cp), setTimeout((() => {
+             Rp("exp_collect", .4)
+           }), wp), setTimeout((() => {
+             Ap(!0)
+           }), Hp), setTimeout((() => {
+             fp && Rp("harp_pling", .35)
+           }), Pp), setTimeout((() => {
+             po && Do.current()
+           }), kp), setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L658-L683` → after: `L338-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L338-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L338-L343) · [Before (L658-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L658-L683)

```diff
- 
-         function VT(TT, wT) {
-           for (var NT = [], dT = "", yT = [8, 16, 16][wT], rT = TT.readBits(yT), xT = 0; xT < rT; xT++) {
-             var YT = TT.readBits(8);
-             NT.push(YT)
-           }
-           try {
-             dT += decodeURIComponent(NT.map((function(TT) {
-               return "%" + ("0" + TT.toString(16)).substr(-2)
-             })).join(""))
-           } catch (GT) {}
-           return {
-             bytes: NT,
-             text: dT
-           }
-         }
- ... (10 more removed lines; see GitHub link above)
+         if ("exit" === Cp) {
+           const pp = setTimeout((() => {
+             (0, qp.g)(gp)
+           }), yp ? 0 : Mp);
+           return () => {
+             clearTimeout(pp)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L686-L725` → after: `L346-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L346-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L346-L406) · [Before (L686-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L686-L725)

```diff
-         wT.decode = function(TT, wT) {
-           for (var NT, xT, GT, mT, WT = new rT.BitStream(TT), BT = wT <= 9 ? 0 : wT <= 26 ? 1 : 2, FT = {
-               text: "",
-               bytes: [],
-               chunks: [],
-               version: wT
-             }; WT.available() >= 4;) {
-             var RT = WT.readBits(4);
-             if (RT === yT.Terminator) return FT;
-             if (RT === yT.ECI) 0 === WT.readBits(1) ? FT.chunks.push({
-               type: dT.ECI,
-               assignmentNumber: WT.readBits(7)
-             }) : 0 === WT.readBits(1) ? FT.chunks.push({
-               type: dT.ECI,
-               assignmentNumber: WT.readBits(14)
-             }) : 0 === WT.readBits(1) ? FT.chunks.push({
- ... (24 more removed lines; see GitHub link above)
+       }), [Cp, tp, fp, gp, yp, po]);
+       const Io = gp.amount + gp.bonus;
+       return (0, rp.jsx)(Bp.c, {
+         className: "GemsBoughtScreen",
+         close: zo,
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "gemsBought",
+         closeOnPressBackground: !1,
+         escDoesExit: !1,
+         children: (0, rp.jsxs)("div", {
+           className: zp()("GemsBought", `GemsBought_${Cp}`, `GemsBought_tier${gp.tier}`, {
+             GemsBoughtBig: tp.big,
+             GemsBoughtOwnWallet: go
+           }),
+           style: {
+ ... (45 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L727-L732` → after: `L408-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L408-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L408-L432) · [Before (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L727-L732)

```diff
-             } else if (RT === yT.Kanji) {
-               var MT = hT(WT, BT);
-               FT.text += MT.text, (mT = FT.bytes).push.apply(mT, MT.bytes), FT.chunks.push({
-                 type: dT.Kanji,
-                 bytes: MT.bytes,
-                 text: MT.text
+             })]
+           }), (0, rp.jsxs)("div", {
+             className: "GemsBoughtText",
+             children: [(0, rp.jsx)("div", {
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Tp("gemsBought:title")
+             }), (0, rp.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, rp.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, rp.jsx)(Ip.e, {}), (0, rp.jsx)("span", {
+                 children: gp.amount.toLocaleString()
+               })]
+             }), (0, rp.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Tp("gemsBought:superGems")
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L734-L7836` → after: `L434-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L434-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L434-L446) · [Before (L734-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L734-L7836)

```diff
-             }
-           }
-           if (0 === WT.available() || 0 === WT.readBits(WT.available())) return FT
-         }
-       }, function(TT, wT, NT) {
-         Object.defineProperty(wT, "__esModule", {
-           value: !0
-         });
-         var dT = function() {
-           function TT(TT) {
-             this.byteOffset = 0, this.bitOffset = 0, this.bytes = TT
-           }
-           return TT.prototype.readBits = function(TT) {
-             if (TT < 1 || TT > 32 || TT > this.available()) throw new Error("Cannot read " + TT.toString() + " bits");
-             var wT = 0;
-             if (this.bitOffset > 0) {
- ... (7087 more removed lines; see GitHub link above)
+             })]
+           }), po && (Sp || null !== Vp) && (0, rp.jsxs)(rp.Fragment, {
+             children: [(0, rp.jsx)(dp, {
+               ref: oo,
+               counting: go
+             }), (0, rp.jsx)(sp, {
+               flight: Vp,
+               count: tp.walletGems,
+               total: Io,
+               endAfterMs: go ? np : void 0,
+               takeHeld: () => (0, qp.G)(gp),
+               onDone: () => {
+                 go ? ip("exit") : (0, qp.g)(gp)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L7838-L9416` → after: `L448-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L448-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L448-L464) · [Before (L7838-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L7838-L9416)

```diff
-               var RT = GT.getCoefficient(0);
-               if (0 === RT) return null;
-               var ST = TT.inverse(RT);
-               return [GT.multiply(ST), xT.multiply(ST)]
-             }(rT, rT.buildMonomial(wT, 1), hT, wT);
-           if (null === mT) return null;
-           var WT = function(TT, wT) {
-             var NT = wT.degree();
-             if (1 === NT) return [wT.getCoefficient(1)];
-             for (var dT = new Array(NT), yT = 0, rT = 1; rT < TT.size && yT < NT; rT++) 0 === wT.evaluateAt(rT) && (dT[yT] = TT.inverse(rT), yT++);
-             return yT !== NT ? null : dT
-           }(rT, mT[0]);
-           if (null == WT) return null;
-           for (var BT = function(TT, wT, NT) {
-               for (var yT = NT.length, rT = new Array(yT), xT = 0; xT < yT; xT++) {
-                 for (var YT = TT.inverse(NT[xT]), GT = 1, oT = 0; oT < yT; oT++) xT !== oT && (GT = TT.multiply(GT, dT.addOrSubtractGF(1, TT.multiply(NT[oT], YT))));
- ... (1563 more removed lines; see GitHub link above)
+             })]
+           }), (0, rp.jsx)("button", {
+             type: "button",
+             className: "GemsBoughtTap",
+             "data-pad-default-focus": !0,
+             "aria-label": Tp("gemsBought:tapToContinue"),
+             onClick: zo
+           })]
+         })
+       })
+     }
+   },
+   37643: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9418-L9500` → after: `L466-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L466-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L466-L588) · [Before (L9418-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9418-L9500)

```diff
-         function yT(TT, wT, NT, dT) {
-           var yT = TT.x - wT.x + NT.x - dT.x,
-             rT = TT.y - wT.y + NT.y - dT.y;
-           if (0 === yT && 0 === rT) return {
-             a11: wT.x - TT.x,
-             a12: wT.y - TT.y,
-             a13: 0,
-             a21: NT.x - wT.x,
-             a22: NT.y - wT.y,
-             a23: 0,
-             a31: TT.x,
-             a32: TT.y,
-             a33: 1
-           };
-           var xT = wT.x - NT.x,
-             YT = dT.x - NT.x,
- ... (67 more removed lines; see GitHub link above)
+     function Tp(pp) {
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
+     }
+   },
+   37630: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       soundManager: () => sp,
+       soundVolumes: () => Fp
+     });
+     var Zp = gp(12324),
+       Tp = gp(937),
+       zp = gp(7501),
+       Op = gp(12316),
+       Dp = gp(37639),
+       ap = gp(37691),
+       Bp = gp(37643),
+ ... (107 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9510-L9601` → after: `L591-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L591-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L591-L656) · [Before (L9510-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9510-L9601)

```diff
- 
-         function yT(TT) {
-           return TT.reduce((function(TT, wT) {
-             return TT + wT
-           }))
-         }
- 
-         function rT(TT, wT, NT, yT) {
-           var rT, xT, YT, GT, oT = [{
-               x: Math.floor(TT.x),
-               y: Math.floor(TT.y)
-             }],
-             VT = Math.abs(wT.y - TT.y) > Math.abs(wT.x - TT.x);
-           VT ? (rT = Math.floor(TT.y), xT = Math.floor(TT.x), YT = Math.floor(wT.y), GT = Math.floor(wT.x)) : (rT = Math.floor(TT.x), xT = Math.floor(TT.y), YT = Math.floor(wT.x), GT = Math.floor(wT.y));
-           for (var hT = Math.abs(YT - rT), mT = Math.abs(GT - xT), WT = Math.floor(-hT / 2), BT = rT < YT ? 1 : -1, FT = xT < GT ? 1 : -1, RT = !0, ST = rT, AT = xT; ST !== YT + BT; ST += BT) {
-             var DT = VT ? AT : ST,
- ... (76 more removed lines; see GitHub link above)
+         return Zp
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Op.l)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(pp) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", pp), this._howl.volume(pp)
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9603-L9651` → after: `L658-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L658-L682) · [Before (L9603-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9603-L9651)

```diff
- 
-         function VT(TT, wT, NT, rT, YT) {
-           var oT, VT, hT;
-           try {
-             oT = function(TT, wT, NT, rT) {
-               var YT = (yT(xT(TT, NT, rT, 5)) / 7 + yT(xT(TT, wT, rT, 5)) / 7 + yT(xT(NT, TT, rT, 5)) / 7 + yT(xT(wT, TT, rT, 5)) / 7) / 4;
-               if (YT < 1) throw new Error("Invalid module size");
-               var GT = Math.round(dT(TT, wT) / YT),
-                 oT = Math.round(dT(TT, NT) / YT),
-                 VT = Math.floor((GT + oT) / 2) + 7;
-               switch (VT % 4) {
-                 case 0:
-                   VT++;
-                   break;
-                 case 2:
-                   VT--
- ... (33 more removed lines; see GitHub link above)
+         const rp = (0, bp.g)(),
+           dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
+           Vp = rp.iJ.kS(rp.dW);
+         if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
+         let Sp;
+         if (!Ip) {
+           if (!this.spatialVoices.admit({
+               group: Rp.has(Cp) ? null : (0, ip.i)(pp),
+               loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var pp, op;
+                 return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
+               },
+               isAlive: () => {
+                 var pp, op;
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9653-L9661` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L684) · [Before (L9653-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9653-L9661)

```diff
-             })).filter((function(TT) {
-               return !!TT
-             })).sort((function(TT, wT) {
-               return TT.score - wT.score
-             }));
-           return {
-             alignmentPattern: BT >= 15 && ST.length ? ST[0] : RT,
-             dimension: VT
-           }
+             })) return Ap
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9663-L9797` → after: `L686-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L686-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L686-L708) · [Before (L9663-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9663-L9797)

```diff
-         wT.locate = function(TT) {
-           for (var wT = [], NT = [], rT = [], xT = [], YT = function(dT) {
-               for (var YT = 0, GT = !1, oT = [0, 0, 0, 0, 0], VT = function(wT) {
-                   var rT = TT.get(wT, dT);
-                   if (rT === GT) YT++;
-                   else {
-                     oT = [oT[1], oT[2], oT[3], oT[4], YT], YT = 1, GT = rT;
-                     var VT = yT(oT) / 7,
-                       hT = Math.abs(oT[0] - VT) < VT && Math.abs(oT[1] - VT) < VT && Math.abs(oT[2] - 3 * VT) < 3 * VT && Math.abs(oT[3] - VT) < VT && Math.abs(oT[4] - VT) < VT && !rT,
-                       mT = yT(oT.slice(-3)) / 3,
-                       WT = Math.abs(oT[2] - mT) < mT && Math.abs(oT[3] - mT) < mT && Math.abs(oT[4] - mT) < mT && rT;
-                     if (hT) {
-                       var BT = wT - oT[3] - oT[4],
-                         FT = BT - oT[2],
-                         RT = {
-                           startX: FT,
- ... (119 more removed lines; see GitHub link above)
+         return Sp = Up.play(Ip), Sp.setRelativeVolume(op), Sp.setPannerAttr({
+           refDistance: ap
+         }), Sp.setPosition([dp[0], dp[1] + Tp.e.Hb * Tp.e.playerEyeToHeightRatio, dp[2]]), !Ip && (0, vp.l)() && (0, vp.i)(Cp, pp, dp[0] - Vp[0], dp[2] - Vp[2]), Sp
+       }
+       preload(pp) {
+         const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
+         if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
+         for (const gp of op) this.loadSound(this.stereoSounds, gp)
+       }
+       preloadAtIdle(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
+         const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
+         for (const Tp of gp) this.idlePreloads.add(Tp);
+         const Zp = this.idlePreloadGeneration;
+         (0, rp.c)(gp, {
+           ...op,
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9799-L9822` → after: `L710-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L710-L719) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9799-L9822)

```diff
-           });
-           var DT = oT(TT, BT),
-             MT = oT(TT, FT),
-             uT = oT(TT, RT),
-             fT = VT(TT, rT, DT, MT, uT);
-           return fT && AT.push({
-             alignmentPattern: {
-               x: fT.alignmentPattern.x,
-               y: fT.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: uT.x,
-               y: uT.y
-             },
-             topLeft: {
-               x: MT.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(pp, op) {
+         const gp = pp[op];
+         if (gp) return gp;
+         const Tp = this.makeSound(pp, op);
+         for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
+           var zp;
+           pp[Op] || this.makeSound(pp, Op)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9824-L9825` → after: `L721-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L721-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/254.js#L721-L735) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/254.js#L9824-L9825)

```diff
-       }]).default
-     }, TT.exports = wT()
+         return Tp
+       }
+       makeSound(pp, op) {
+         (0, dp.g)(op);
+         const gp = new yp(op, Cp.b.get("soundVolume"));
+         return pp[op] = gp, gp
+       }
+       freeSoundsAfterGame() {
+         (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const pp of [this.stereoSounds, this.spatialSounds])
+           for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L14) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   37105: (TT, wT, NT) => {
+   37643: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+     var Zp = gp(3329);
+ 
+     function Tp(pp) {
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
+     }
+   },
+   37630: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/255.js#L16-L17) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/255.js#L6)

```diff
-       PRESET_SOURCES: () => dT
+       soundManager: () => sp,
+       soundVolumes: () => Fp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L37` → after: `L48-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L48-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/255.js#L48-L277) · [Before (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/255.js#L9-L37)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
- ... (13 more removed lines; see GitHub link above)
+       stop: () => Ap,
+       fade: () => Ap,
+       rate: () => Ap,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Ap,
+       setPannerAttr: () => Ap,
+       setPosition: () => Ap,
+       setMuffle: () => Ap
+     };
+     class yp {
+       constructor(pp, op) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ap.f, this._volumeMultiplier.setMultiplierType("globalVolume", op), this._howl = (0, Dp.countDecodesAs)(new zp.Howl({
+ ... (214 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256];
+ export const ids = [255, 256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   37107: (TT, wT, NT) => {
+   41146: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L6-L7)

```diff
-       harnessPackFiles: () => xT,
-       harnessPresetPack: () => YT
+       GiftOpening: () => Do
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L14` → after: `L8-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L8-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L199) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L14)

```diff
-     const dT = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function yT(TT) {
-       return [{
-         path: "pack.wgsl",
-         source: (await TT).default
-       }]
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(18),
+       ap = gp(1981),
+       Bp = gp(38399),
+       Ip = gp(6654),
+       lp = gp(1954),
+       bp = gp(1875),
+       jp = gp(4208),
+       qp = gp(4764),
+       Cp = gp(4191),
+       ip = gp(1437),
+       Up = gp(5898),
+       rp = gp(1620);
+ ... (176 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L17-L43` → after: `L203-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L203-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L203-L256) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L17-L43)

```diff
-       water: () => yT(Promise.resolve().then((function() {
-         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw TT.code = "MODULE_NOT_FOUND", TT
-       }))),
-       sway: () => yT(Promise.resolve().then((function() {
-         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw TT.code = "MODULE_NOT_FOUND", TT
-       }))),
-       crack: () => yT(Promise.resolve().then((function() {
-         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw TT.code = "MODULE_NOT_FOUND", TT
-       }))),
-       vivid: () => yT(Promise.resolve().then((function() {
-         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw TT.code = "MODULE_NOT_FOUND", TT
-       }))),
- ... (11 more removed lines; see GitHub link above)
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       Mp = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       np = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+       };
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L45-L46` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L258-L262) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L45-L46)

```diff
-           path: "pack.wgsl",
-           source: TT.default
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L48-L50` → after: `L264-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L264-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L264-L695) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L48-L50)

```diff
-           path: "water.wgsl",
-           source: "#define WATER_CLOUDS\n"
-         }]
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
+         }, {
+           transform: "scale(0.95, 1.07)",
+           offset: .84
+         }, {
+           transform: "none"
+         }];
+         this.animate(this.parts.body, gp, {
+           duration: op ? 200 : pp.arriveMs,
+           fill: "none"
+         }), this.at(op ? 200 : pp.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+ ... (416 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L55-L67` → after: `L700-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L700-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/256.js#L700-L1447) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/256.js#L55-L67)

```diff
-       return "swizzle" === TT ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: dT
-       }]) : rT[TT]()
-     }
-     async function YT() {
-       const [{
-         checkShaderPackPreset: TT
-       }, {
-         loadShaderPackPreset: wT,
-         toStoredPreset: dT
-       }] = await Promise.all([NT.e(257).then((() => NT(37113))), NT.e(174).then((() => NT(9064)))]);
-       return TT(new URLSearchParams(location.search)), dT(await wT("low"), null, "low")
+       let [op, gp] = pp;
+       return op + Math.random() * (gp - op)
+     }
+ 
+     function Np(pp) {
+       return pp[Math.floor(Math.random() * pp.length)]
+     }
+     class po {
+       constructor(pp, op) {
+         var gp, Zp, Tp;
+         this.canvas = pp, this.options = op, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const op = Math.min(pp - this.lastAt, 50);
+           this.lastAt = pp, this.spawnLingering(op), this.step(op), this.draw();
+           const gp = pp < this.embersUntil || pp < this.rainUntil;
+           this.frame = this.particles.length > 0 || gp ? requestAnimationFrame(this.Ll) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = pp.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, op.phone ? 1.5 : 2), this.sprites = (gp = op.wrap, Zp = Yp[op.tier], Tp = this.scale, {
+ ... (732 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [255, 257];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   37113: (TT, wT, NT) => {
+   41174: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => GT,
-       checkShaderPackPreset: () => BT,
-       parseHarnessParams: () => VT,
-       parseShaderPack: () => RT,
-       sceneWithWorldParams: () => DT
+       openTeamRace: () => bo,
+       showTeamRaceResult: () => jo
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L12-L24` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L37) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L12-L24)

```diff
-     const dT = 72e4,
-       yT = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
-       };
+     gp(4576), gp(38502), gp(38507);
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(1521),
+       Dp = gp(1840),
+       ap = gp(37630),
+       Bp = gp(4130),
+       Ip = gp(1875),
+       lp = gp(3170),
+       bp = gp(1954),
+       jp = gp(1962),
+       qp = gp(4208),
+       Cp = gp(4782),
+       ip = gp(4904),
+       Up = gp(2073),
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L27-L33` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L40) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L27-L33)

```diff
-       if (null === TT) return null;
-       const wT = TT.trim().toLowerCase();
-       if (Object.hasOwn(yT, wT)) return yT[wT];
-       const NT = Number(wT);
-       if ("" === wT || !Number.isFinite(NT)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(yT).join(", ")}, got "${TT}"`);
-       const rT = dT / 1e3;
-       return (NT % rT + rT) % rT
+       return `TeamRaceTeam-${pp}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L37-L43` → after: `L44-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L44-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L44-L55) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L37-L43)

```diff
-       const wT = TT.get("skyTimePerFrame");
-       if (null === wT) return null;
-       const NT = Number(wT);
-       if ("" === wT || !Number.isFinite(NT) || NT <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${wT}"`);
-       if (!TT.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
-       if (TT.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
-       return NT
+       let {
+         team: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Op.D)();
+       return (0, yp.jsxs)("span", {
+         className: Tp()("TeamRaceTeamName", Jp(op)),
+         children: [(0, yp.jsx)(Ap.d, {
+           team: op
+         }), " ", sp(gp, op)]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L49` → after: `L59-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L59-L64) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L49)

```diff
-       return "babylon" !== TT
+       const [op, gp] = pp.teams, Zp = op.superGems + gp.superGems;
+       if (Zp <= 0 || op.superGems === gp.superGems) return [50, 50];
+       const Tp = op.superGems > gp.superGems,
+         [zp, Op] = Tp ? [op.superGems, gp.superGems] : [gp.superGems, op.superGems],
+         Dp = Op > 0 ? Math.min(Math.ceil(100 * zp / Zp), 99) : 100;
+       return Tp ? [Dp, 100 - Dp] : [100 - Dp, Dp]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L53-L100` → after: `L68-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L68-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L68-L139) · [Before (L53-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L53-L100)

```diff
-       var wT, NT, dT, yT, YT, VT;
-       const BT = new URLSearchParams(TT);
-       if (BT.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
-       const FT = BT.get("renderer"),
-         ST = null !== FT && void 0 !== FT ? FT : "babylon";
-       if ("babylon" !== ST && "lite" !== ST) throw new Error(`Unknown renderer "${ST}" - use babylon or lite`);
-       const AT = null !== (wT = BT.get("backend")) && void 0 !== wT ? wT : oT(ST) ? "webgpu" : "webgl";
-       if ("webgl" !== AT && "webgpu" !== AT) throw new Error(`Unknown backend "${AT}" - use webgl or webgpu`);
-       if (oT(ST) && "webgpu" !== AT) throw new Error(`renderer=${ST} is WebGPU only: drop backend=${AT} or use backend=webgpu`);
-       if ("babylon" === ST && "webgl" !== AT) throw new Error(`Babylon draws only on WebGL: drop backend=${AT}, or use renderer=lite for WebGPU`);
-       const DT = {};
-       for (const [rT, xT] of BT)
-         if (rT.startsWith("ls.")) {
-           if (rT.slice(3) === GT) throw new Error(`ls.${GT} is not allowed: use renderer=babylon|lite`);
-           try {
-             DT[rT.slice(3)] = JSON.parse(xT)
- ... (32 more removed lines; see GitHub link above)
+       let {
+         race: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Op.D)(), [Zp, Dp] = op.teams, ap = kp(op), Bp = ap[0], [Ip, lp] = (0, zp.useState)(50);
+       return (0, zp.useEffect)((() => {
+         const pp = requestAnimationFrame((() => {
+           lp(Bp)
+         }));
+         return () => {
+           cancelAnimationFrame(pp)
+         }
+       }), [Bp]), (0, yp.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, yp.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L103-L109` → after: `L142-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L142-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L142-L170) · [Before (L103-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L103-L109)

```diff
-     function mT(TT, wT, NT) {
-       const dT = TT.get(wT);
-       if (null === dT) return null;
-       if ("lite" !== NT) throw new Error(`${wT}= needs renderer=lite: shader packs run on Lite only`);
-       const yT = Number(dT);
-       if ("" === dT || !Number.isFinite(yT) || yT < 0) throw new Error(`Expected ${wT}= in seconds, 0 or more, got "${dT}"`);
-       return yT
+     function np(pp) {
+       let {
+         race: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Op.D)();
+       if (Date.now() >= op.endsAtMs) {
+         const pp = (0, Op.f)(Zp.code, "teamRace:raceOver", op.fixAtMs, {
+           day: "numeric",
+           month: "short"
+         });
+         return (0, yp.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: gp("teamRace:raceOver", {
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L113-L115` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L175-L181) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L113-L115)

```diff
-       const NT = mT(TT, "packSecondsPerFrame", wT);
-       if (null !== NT && !TT.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
-       return NT
+       return "boots" === op && null !== pp.restPack ? {
+         pack: pp.restPack,
+         cut: !1
+       } : {
+         pack: pp.topPack,
+         cut: "boots" === op
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L118-L122` → after: `L184-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L184-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L184-L196) · [Before (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L118-L122)

```diff
-     function BT(TT) {
-       if (!TT.has("shaderPackPreset")) return;
-       if (null === (0, YT.f)(TT)) throw new Error(`Unknown shaderPackPreset "${TT.get("shaderPackPreset")}" - use ${YT.c.join(", ")}`);
-       const wT = FT(TT);
-       if (TT.has("shaderPackUrl") || void 0 !== wT) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === wT ? "shaderPackUrl=" : `variants=${wT.trim()}`))
+     function Wp(pp, op) {
+       return null === mp(pp, op).pack
+     }
+ 
+     function cp(pp, op) {
+       var gp, Zp;
+       const {
+         pack: Tp,
+         cut: zp
+       } = mp(pp, op), Op = null !== (gp = null === Tp ? null : null === (Zp = (0, dp.g)(Tp)) || void 0 === Zp ? void 0 : Zp.cosmetics) && void 0 !== gp ? gp : Up.d[Xp].cosmetics;
+       return zp ? {
+         shoes: Op.shoes
+       } : Op
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L127` → after: `L201-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L201-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L201-L245) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L127)

```diff
-       return (null !== (wT = TT.get("variants")) && void 0 !== wT ? wT : "").split(",").find((TT => TT.trim().startsWith("liteShaderPack")))
+       let {
+         prizes: gp,
+         piece: Zp,
+         className: zp,
+         onOpen: Dp
+       } = pp;
+       const {
+         t: ap
+       } = (0, Op.D)(), {
+         pack: Bp,
+         cut: lp
+       } = mp(gp, Zp), bp = null !== (op = null === Bp ? null : (0, rp.e)(Bp)) && void 0 !== op ? op : (0, Sp.j)(Xp), jp = Tp()("TeamRaceArt", zp, {
+         TeamRaceArtFeet: lp
+       }), qp = (0, yp.jsx)("img", {
+         src: bp,
+         alt: "",
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L131-L150` → after: `L249-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L249-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L249-L268) · [Before (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L131-L150)

```diff
-       var wT;
-       const NT = TT.get("shaderPackUrl"),
-         dT = null !== (wT = TT.get("shaderPackMode")) && void 0 !== wT ? wT : "strict";
-       if (null === NT) {
-         if (TT.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== TT.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(TT) {
-           return "strict" === TT || "allow" === TT
-         }(dT)) throw new Error(`Unknown shaderPackMode "${dT}" - use strict or allow`);
-       const yT = FT(TT);
-       if (void 0 !== yT) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${yT.trim()}`);
-       return {
-         url: NT,
-         mode: dT
- ... (4 more removed lines; see GitHub link above)
+       let {
+         prizes: op,
+         piece: gp,
+         name: Zp
+       } = pp;
+       const Tp = wp(op, gp);
+       return (0, yp.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": Zp,
+         children: (0, yp.jsx)(vp.c, {
+           outfit: Tp,
+           fallback: (0, yp.jsx)(Gp, {
+             prizes: op,
+             piece: gp,
+             className: "TeamRaceHeroWornFallback"
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L153-L160` → after: `L271-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L271-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L271-L360) · [Before (L153-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L153-L160)

```diff
-       var NT, dT, yT, rT;
-       const xT = wT.worldDistance;
-       if (null !== xT) {
-         if ("worldgen" !== TT.rm.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${TT.name}'s world is ${TT.rm.type}`);
-         const [wT, NT] = xT, [dT, yT] = ST, [rT, YT] = AT;
-         if (wT < dT || wT > yT || NT < rT || NT > YT) throw new Error(`worldDistance=${wT},${NT} is outside the client's clamp (horizontal ${dT}-${yT}, vertical ${rT}-${YT})`)
-       }
-       return "worldgen" !== TT.rm.type || null === wT.worldSeed && null === wT.worldCenter && null === xT ? TT : {
+       return "boots" === op && (null !== pp.restPack || null === pp.topPack)
+     }
+ 
+     function Yp(pp) {
+       let {
+         prizes: op,
+         piece: gp,
+         reveal: Zp = !1,
+         onOpen: Dp,
+         name: ap = "",
+         children: Bp
+       } = pp;
+       const {
+         t: Ip
+       } = (0, Op.D)(), lp = (0, zp.useRef)(null);
+       return (0, Fp.e)(lp), (0, yp.jsxs)("div", {
+ ... (74 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L162-L167` → after: `L362-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L362-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L362-L512) · [Before (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L162-L167)

```diff
-         rm: {
-           ...TT.rm,
-           seed: null !== (NT = wT.worldSeed) && void 0 !== NT ? NT : TT.rm.seed,
-           center: null !== (dT = wT.worldCenter) && void 0 !== dT ? dT : TT.rm.center,
-           horizontalDistance: null !== (yT = null === xT || void 0 === xT ? void 0 : xT[0]) && void 0 !== yT ? yT : TT.rm.horizontalDistance,
-           verticalDistance: null !== (rT = null === xT || void 0 === xT ? void 0 : xT[1]) && void 0 !== rT ? rT : TT.rm.verticalDistance
+         gems: tp
+       }).split(tp).map((pp => pp.replace(/^ | $/g, "\xa0")));
+       return (0, yp.jsxs)(yp.Fragment, {
+         children: [zp, void 0 === gp ? (0, yp.jsx)(qp.e, {}) : (0, yp.jsx)(qp.b, {
+           amount: gp
+         }), Dp]
+       })
+     }
+ 
+     function fp(pp, op) {
+       return null !== op && op <= pp.topPlaces ? "top" : null !== op && op <= pp.prizePlaces ? "skin" : "rest"
+     }
+ 
+     function Kp(pp) {
+       let {
+         race: op,
+ ... (135 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L169` → after: `L514-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L514-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L514-L547) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L169)

```diff
-       }
+       }), function(pp) {
+         Zp({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op,
+           piece: pp
+         })
+       }]
+     }
+ 
+     function oo(pp) {
+       let {
+         race: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Op.D)(), {
+         team: Zp,
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L173-L176` → after: `L553-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L553-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L553-L652) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L173-L176)

```diff
-       if (null === TT) return null;
-       const wT = Number(TT);
-       if (!Number.isInteger(wT) || wT <= 0) throw new Error(`Expected a positive integer, got "${TT}"`);
-       return wT
+       let {
+         race: op,
+         team: gp,
+         row: Zp,
+         rowKey: zp,
+         open: Dp,
+         toggle: ap,
+         openPrize: Bp,
+         rowRef: lp
+       } = pp;
+       const {
+         t: bp
+       } = (0, Op.D)(), {
+         place: jp,
+         superGems: ip,
+         isOwn: Up,
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L180-L183` → after: `L656-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L656-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L656-L742) · [Before (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L180-L183)

```diff
-       if (null === TT) return null;
-       const wT = TT.split(",").map(Number);
-       if (3 !== wT.length || wT.some((TT => !Number.isFinite(TT)))) throw new Error(`Expected x,y,z, got "${TT}"`);
-       return [wT[0], wT[1], wT[2]]
+       let {
+         race: op,
+         teamState: gp,
+         share: Zp,
+         lists: Dp,
+         shown: ap,
+         openPrize: Bp,
+         openKey: Ip,
+         setOpenKey: lp,
+         scrollMemory: bp
+       } = pp;
+       const {
+         t: qp
+       } = (0, Op.D)(), {
+         team: Cp,
+         top: ip
+ ... (71 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L187-L190` → after: `L746-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L746-L813) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L187-L190)

```diff
-       if (null === TT) return null;
-       const wT = TT.split(",").map(Number);
-       if (2 !== wT.length || wT.some((TT => !Number.isInteger(TT) || TT <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${TT}"`);
-       return [wT[0], wT[1]]
+       let {
+         race: op,
+         lists: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Op.D)(), [Dp, ap] = (0, zp.useState)(op.own.team), [Bp, Ip] = po(op, op.own.team), [lp, bp] = (0, zp.useState)({
+         sun: null,
+         moon: null
+       }), jp = (pp, op) => {
+         bp((gp => ({
+           ...gp,
+           [pp]: op
+         })))
+       }, qp = (0, zp.useRef)({
+         sun: null,
+ ... (52 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L194` → after: `L819-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L819-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/257.js#L819-L1486) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/257.js#L194)

```diff
-       return null === TT || "" === TT ? null : "0" !== TT && "false" !== TT
+       (0, zp.useEffect)((() => {
+         pp && ap.soundManager.play("exp_levelup", .6)
+       }), [pp])
+     }
+ 
+     function Io(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       Dp.NotificationProvider.showCustomPopup({
+         body: pp,
+         middleScreenPopupClassName: Tp()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: op
+         }),
+         unlockPointerKey: "teamRace"
+       })
+     }
+ 
+ ... (652 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258, 259];
+ export const ids = [258];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L7)

```diff
-   37125: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       reportJsMainStall: () => YT,
-       resetJsMainStallReport: () => GT
+   37694: (pp, op, gp) => {
+     gp.d(op, {
+       encode: () => mp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L9-L30` → after: `L8-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L359) · [Before (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/258.js#L9-L30)

```diff
-     var dT = NT(37134),
-       yT = NT(2279),
-       rT = NT(37137);
-     let xT = !1;
- 
-     function YT(TT, wT, NT, YT) {
-       xT || (xT = !0, (0, yT.reportClientError)("wasm_load", (0, rT.d)(TT, wT, NT, YT, (0, rT.g)()), "JS-mainStall", !0, dT.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function GT() {
-       xT = !1
-     }
-   },
-   37137: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT,
- ... (6 more removed lines; see GitHub link above)
+     var Zp = (pp => (pp[pp.Border = -1] = "Border", pp[pp.Data = 0] = "Data", pp[pp.Function = 1] = "Function", pp[pp.Position = 2] = "Position", pp[pp.Timing = 3] = "Timing", pp[pp.Alignment = 4] = "Alignment", pp))(Zp || {});
+     const Tp = [1, 0],
+       zp = [2, 3],
+       Op = [3, 2],
+       Dp = {
+         L: [0, 1],
+         M: Tp,
+         Q: zp,
+         H: Op
+       },
+       ap = /^\d*$/,
+       Bp = /^[A-Z0-9 $%*+./:-]*$/,
+       Ip = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       lp = 1,
+       bp = 40,
+       jp = [
+ ... (336 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L32-L79` → after: `L361-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L361-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/258.js#L361-L423) · [Before (L32-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/258.js#L32-L79)

```diff
-       return null !== (TT = (0, dT.u)()) && void 0 !== TT ? TT : "unknown"
-     }
- 
-     function xT(TT, wT, NT, dT, rT) {
-       const xT = null === wT ? "untimed" : `${Math.round(wT)} ms`;
-       return `frames stalled, ${NT}, gpu ${(0,yT.c)(rT)}, blocking ${xT}, drawn ${Math.round(TT)} ms apart, timers ${dT.timers}, timer gap ${Math.round(dT.longestGapMs)} ms`
-     }
-   },
-   37134: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       CAPPED_COUNTS_VISIT_CAP: () => rT,
-       reportCappedWasmFailure: () => GT,
-       reportUncappedWasmFailure: () => YT,
-       reportWasmCrash: () => yT,
-       reportWasmFailure: () => xT
-     });
- ... (32 more removed lines; see GitHub link above)
+       if (!Up) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof pp);
+       const dp = function(pp, op) {
+           let gp, Zp, Dp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             ap = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             Bp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Ip = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(lp <= Dp && Dp <= ap && ap <= bp) || Bp < -1 || Bp > 7) throw new RangeError("Invalid value");
+           for (gp = Dp;; gp++) {
+             const Tp = 8 * Mp(gp, op),
+               zp = Jp(pp, gp);
+             if (zp <= Tp) {
+               Zp = zp;
+               break
+             }
+             if (gp >= ap) throw new RangeError("Data too long")
+           }
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259];
+ export const ids = [258, 259];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   37134: (TT, wT, NT) => {
+   37983: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ap
+     });
+     var Zp = gp(5225),
+       Tp = gp(1521),
+       zp = gp(5257),
+       Op = gp(1954),
+       Dp = gp(1620);
+ 
+     function ap(pp) {
+       let {
+         text: op,
+         shareLabel: gp
+       } = pp;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L10` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L47) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => rT,
-       reportCappedWasmFailure: () => GT,
-       reportUncappedWasmFailure: () => YT,
-       reportWasmCrash: () => yT,
-       reportWasmFailure: () => xT
+       DevPhoneTestOverlay: () => ip
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L21` → after: `L49-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L49-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L49-L115) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L12-L21)

```diff
-     var dT = NT(2279);
- 
-     function yT(TT) {
-       (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
-     }
-     const rT = dT.MAX_ERRORS_PER_VISIT - 4;
- 
-     function xT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
-         context: yT
+     var Zp = gp(64),
+       Tp = gp(37694),
+       zp = gp(886),
+       Op = gp(397),
+       Dp = gp(37983),
+       ap = gp(5898),
+       Bp = gp(1662),
+       Ip = gp(5916),
+       lp = gp(5923),
+       bp = gp(1620);
+     const jp = "DevPhoneTest";
+ 
+     function qp() {
+       const [pp, op] = (0, Zp.useState)((() => {
+         if ((0, lp.j)(window.location.hostname, (0, Ip.p)())) return window.location.href;
+         const pp = (0, Ip.t)();
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L25-L27` → after: `L119-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L119-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L119-L160) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L25-L27)

```diff
-     function YT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
-         context: yT
+     function ip(pp) {
+       let {
+         onDismiss: op
+       } = pp;
+       const gp = qp(),
+         Tp = (0, Zp.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, ap.f)("skipped"), (0, Zp.useEffect)((() => ((0, Bp.A)(jp, {
+         overridesPause: !0
+       }), () => {
+         (0, Bp.x)(jp)
+       })), []);
+       return (0, bp.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L30-L34` → after: `L163-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L163-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/259.js#L163-L582) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/259.js#L30-L34)

```diff
- 
-     function GT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
-         context: yT
-       })
+   },
+   37694: (pp, op, gp) => {
+     gp.d(op, {
+       encode: () => mp
+     });
+     var Zp = (pp => (pp[pp.Border = -1] = "Border", pp[pp.Data = 0] = "Data", pp[pp.Function = 1] = "Function", pp[pp.Position = 2] = "Position", pp[pp.Timing = 3] = "Timing", pp[pp.Alignment = 4] = "Alignment", pp))(Zp || {});
+     const Tp = [1, 0],
+       zp = [2, 3],
+       Op = [3, 2],
+       Dp = {
+         L: [0, 1],
+         M: Tp,
+         Q: zp,
+         H: Op
+       },
+       ap = /^\d*$/,
+ ... (404 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L50` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L9825) · [Before (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L50)

```diff
-   37190: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       coreDevTools: () => yT,
-       devTools: () => rT
-     });
-     var dT = NT(1553);
-     const yT = {
-       tools: NT(37196).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
- ... (31 more removed lines; see GitHub link above)
+   37703: function(pp) {
+     var op;
+     "undefined" !== typeof self && self, op = function() {
+       return function(pp) {
+         var op = {};
+ 
+         function gp(Zp) {
+           if (op[Zp]) return op[Zp].exports;
+           var Tp = op[Zp] = {
+             i: Zp,
+             l: !1,
+             exports: {}
+           };
+           return pp[Zp].call(Tp.exports, Tp, Tp.exports, gp), Tp.l = !0, Tp.exports
+         }
+         return gp.m = pp, gp.c = op, gp.d = function(pp, op, Zp) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [260, 261];
+ export const ids = [261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L10)

```diff
-   37196: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => dT
-     });
-     const dT = new Set(["chunkBorders"])
-   },
-   37190: (TT, wT, NT) => {
+   37712: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L12-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L6) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L12-L13)

```diff
-       coreDevTools: () => yT,
-       devTools: () => rT
+       PRESET_SOURCES: () => Zp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L17-L22` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L9-L15) · [Before (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L17-L22)

```diff
-       tools: NT(37196).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L24-L25` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L17-L26) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L24-L25)

```diff
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L27-L56` → after: `L28-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L28-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/261.js#L28-L39) · [Before (L27-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/261.js#L27-L56)

```diff
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
-     const rT = new class {
-       constructor() {
-         this.host = yT
-       }
-       setHost(TT) {
-         this.host = null !== TT && void 0 !== TT ? TT : yT
-       }
-       supports(TT) {
-         return this.host.tools.has(TT)
-       }
-       downloadScene(TT, wT) {
-         return this.host.downloadScene(TT, wT)
- ... (14 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   40111: (TT, wT, NT) => {
+   37720: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => CT,
-       isOnboardingShort: () => ZT,
-       showOnboardingPopup: () => IT
+       harnessPackFiles: () => Op,
+       harnessPresetPack: () => Dp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L10-L53` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L9-L14) · [Before (L10-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L10-L53)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(1414),
-       YT = NT(1524),
-       GT = NT(1720),
-       oT = NT(2772),
-       VT = NT(1828),
-       hT = NT(1535),
-       mT = NT(1134),
-       WT = NT(6229),
-       BT = NT(1944),
-       FT = NT(433),
-       RT = NT(1938),
-       ST = NT(3126),
-       AT = NT(1345),
- ... (28 more removed lines; see GitHub link above)
+     const Zp = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Tp(pp) {
+       return [{
+         path: "pack.wgsl",
+         source: (await pp).default
+       }]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L55-L670` → after: `L16-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L16-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L16-L50) · [Before (L55-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L55-L670)

```diff
-     const bT = Object.entries(BT.c).filter((TT => {
-       let [, wT] = TT;
-       return "default" === wT.cosmeticPack
-     }));
- 
-     function gT(TT) {
-       return RT.b.default.colourGroups[TT].colours.map(((TT, wT) => {
-         let {
-           rbg: NT,
-           order: dT
-         } = TT;
-         return {
-           rbg: NT,
-           order: dT,
-           index: wT
-         }
- ... (600 more removed lines; see GitHub link above)
+     const zp = {
+       water: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       sway: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       crack: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       vivid: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L674-L681` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L54-L58) · [Before (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L674-L681)

```diff
-     function xT(TT, wT) {
-       for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
-       if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
-       else
-         for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
-           uN: NT,
-           fN: yT
-         })
+     function Op(pp) {
+       return "swizzle" === pp ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: Zp
+       }]) : zp[pp]()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L683-L766` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/262.js#L60-L67) · [Before (L683-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/262.js#L683-L766)

```diff
-   },
-   37205: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => AT,
-       g: () => oT,
-       k: () => FT,
-       o: () => BT
-     });
-     var dT = NT(714),
-       yT = NT(1492),
-       rT = NT(1424),
-       xT = NT(1345),
-       YT = NT(2221);
-     const GT = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
- ... (68 more removed lines; see GitHub link above)
+     async function Dp() {
+       const [{
+         checkShaderPackPreset: pp
+       }, {
+         loadShaderPackPreset: op,
+         toStoredPreset: Zp
+       }] = await Promise.all([gp.e(263).then((() => gp(37722))), gp.e(175).then((() => gp(9309)))]);
+       return pp(new URLSearchParams(location.search)), Zp(await op("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L16` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L10) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L16)

```diff
-   37266: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => Vw,
-       e: () => iw,
-       h: () => tw,
-       l: () => Iw,
-       m: () => Hw,
-       p: () => bw,
-       s: () => Lw,
-       t: () => Ew,
-       w: () => jw,
-       y: () => Qw,
-       B: () => Kw
+   37722: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       RENDERER_STORAGE_KEY: () => ap,
+       checkShaderPackPreset: () => qp,
+       parseHarnessParams: () => Ip,
+       parseShaderPack: () => ip,
+       sceneWithWorldParams: () => dp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L18-L338` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L12-L24) · [Before (L18-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L18-L338)

```diff
-     var dT = NT(918),
-       yT = NT(26),
-       rT = NT(120),
-       xT = NT(2026),
-       YT = NT(6450),
-       GT = NT(5499),
-       oT = NT(5504),
-       VT = NT(5613),
-       hT = NT(5606),
-       mT = NT(46);
-     const {
-       windows: WT,
-       target: BT,
-       stepDown: FT,
-       stepUp: RT,
-       noGain: ST,
- ... (305 more removed lines; see GitHub link above)
+     const Zp = 72e4,
+       Tp = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L341-L344` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L27-L33) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L341-L344)

```diff
-       var wT;
-       const NT = Math.floor(TT + 1e-6),
-         dT = null !== (wT = zT[NT]) && void 0 !== wT ? wT : "many";
-       return TT - NT < .001 ? dT : `${dT} plus`
+       if (null === pp) return null;
+       const op = pp.trim().toLowerCase();
+       if (Object.hasOwn(Tp, op)) return Tp[op];
+       const gp = Number(op);
+       if ("" === op || !Number.isFinite(gp)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Tp).join(", ")}, got "${pp}"`);
+       const zp = Zp / 1e3;
+       return (gp % zp + zp) % zp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L348-L357` → after: `L37-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L37-L49) · [Before (L348-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L348-L357)

```diff
-       let {
-         fps: wT,
-         targetFps: NT
-       } = TT;
-       if (null === wT || null === NT || NT <= 0) return "fps unread";
-       const {
-         cleanShare: dT,
-         dropShare: yT
-       } = oT.e.target;
-       return wT >= NT * dT ? "fps at target" : wT < NT * yT ? "fps dropping" : "fps near target"
+       const op = pp.get("skyTimePerFrame");
+       if (null === op) return null;
+       const gp = Number(op);
+       if ("" === op || !Number.isFinite(gp) || gp <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${op}"`);
+       if (!pp.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (pp.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return gp
+     }
+     var Dp = gp(5576);
+     const ap = "bloxdRenderer";
+ 
+     function Bp(pp) {
+       return "babylon" !== pp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L361-L422` → after: `L53-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L53-L70) · [Before (L361-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L361-L422)

```diff
-       let {
-         dpr: wT,
-         displayScale: NT
-       } = TT;
-       return null === NT ? "display scale none" : Math.abs(wT - NT) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function nT() {
-       var TT, wT;
-       if ("undefined" === typeof document) return !1;
-       const NT = document;
-       return null !== (null !== (TT = null !== (wT = NT.fullscreenElement) && void 0 !== wT ? wT : NT.webkitFullscreenElement) && void 0 !== TT ? TT : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
-     }
-     const vT = new class {
-       constructor() {
-         this.sent = new Set, this.governorSent = 0
- ... (46 more removed lines; see GitHub link above)
+       var op, gp, Zp, Tp, Dp, Ip;
+       const qp = new URLSearchParams(pp);
+       if (qp.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const Cp = qp.get("renderer"),
+         Up = null !== Cp && void 0 !== Cp ? Cp : "babylon";
+       if ("babylon" !== Up && "lite" !== Up) throw new Error(`Unknown renderer "${Up}" - use babylon or lite`);
+       const rp = null !== (op = qp.get("backend")) && void 0 !== op ? op : Bp(Up) ? "webgpu" : "webgl";
+       if ("webgl" !== rp && "webgpu" !== rp) throw new Error(`Unknown backend "${rp}" - use webgl or webgpu`);
+       if (Bp(Up) && "webgpu" !== rp) throw new Error(`renderer=${Up} is WebGPU only: drop backend=${rp} or use backend=webgpu`);
+       if ("babylon" === Up && "webgl" !== rp) throw new Error(`Babylon draws only on WebGL: drop backend=${rp}, or use renderer=lite for WebGPU`);
+       const dp = {};
+       for (const [zp, Op] of qp)
+         if (zp.startsWith("ls.")) {
+           if (zp.slice(3) === ap) throw new Error(`ls.${ap} is not allowed: use renderer=babylon|lite`);
+           try {
+             dp[zp.slice(3)] = JSON.parse(Op)
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L424-L446` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L72-L92) · [Before (L424-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L424-L446)

```diff
-         }
-       }
-       return Nw
-     }
- 
-     function yw() {
-       return dw().share
-     }
- 
-     function rw() {
-       return dw().byUrl ? tT : IT
-     }
- 
-     function xw() {
-       const TT = mT.i.getItem(rw());
-       return "object" !== typeof TT || null === TT || "string" !== typeof TT.gpu ? null : TT
- ... (7 more removed lines; see GitHub link above)
+         } return {
+         ip: null !== (gp = qp.get("ip")) && void 0 !== gp ? gp : "smoke",
+         backend: rp,
+         renderer: Up,
+         width: Vp(qp.get("w")),
+         height: Vp(qp.get("h")),
+         fW: Rp(qp.get("aa")),
+         freeRun: null !== (Zp = Rp(qp.get("freeRun"))) && void 0 !== Zp && Zp,
+         rigOverlay: null !== (Tp = Rp(qp.get("rigOverlay"))) && void 0 !== Tp && Tp,
+         meshWorkers: null !== (Dp = Vp(qp.get("meshWorkers"))) && void 0 !== Dp ? Dp : 1,
+         worldSeed: qp.get("worldSeed"),
+         worldCenter: vp(qp.get("worldCenter")),
+         worldDistance: Sp(qp.get("worldDistance")),
+         storageOverrides: dp,
+         jb: ip(qp),
+         packSeconds: bp(qp, "packSeconds", Up),
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L451-L455` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L97-L100) · [Before (L451-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L451-L455)

```diff
-       return void 0 === TT || "number" !== typeof TT.fps ? null : {
-         untilMs: performance.now() + (TT.untilEpochMs - Date.now()),
-         backoffMs: TT.backoffMs,
-         fps: TT.fps
-       }
+       if (null === pp) return null;
+       const op = Number(pp);
+       if ("" === pp || !Number.isFinite(op) || op <= 0 || op > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${pp}"`);
+       return op
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L459-L463` → after: `L103-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L103-L114) · [Before (L459-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L459-L463)

```diff
-     function Vw() {
-       if (null === ow) {
-         const TT = new URLSearchParams(window.location.search).get("msaa");
-         ow = yT.b.get("clientEscMenuOptions").antiAliasing && ("0" === TT || "1" !== TT && !(0, YT.f)("antiAliasing") && (0, OT.f)())
-       }
+     function bp(pp, op, gp) {
+       const Zp = pp.get(op);
+       if (null === Zp) return null;
+       if ("lite" !== gp) throw new Error(`${op}= needs renderer=lite: shader packs run on Lite only`);
+       const Tp = Number(Zp);
+       if ("" === Zp || !Number.isFinite(Tp) || Tp < 0) throw new Error(`Expected ${op}= in seconds, 0 or more, got "${Zp}"`);
+       return Tp
+     }
+ 
+     function jp(pp, op) {
+       const gp = bp(pp, "packSecondsPerFrame", op);
+       if (null !== gp && !pp.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L468-L474` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L119-L122) · [Before (L468-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L468-L474)

```diff
-       const wT = "number" === typeof TT ? Date.now() - TT : -1;
-       return wT >= 0 && wT < QT
-     }
-     let mw = null;
- 
-     function Ww() {
-       return mw ??= (0, rT.getDeviceDefaultPixelScale)(), Bw(mw)
+       if (!pp.has("shaderPackPreset")) return;
+       if (null === (0, Dp.j)(pp)) throw new Error(`Unknown shaderPackPreset "${pp.get("shaderPackPreset")}" - use ${Dp.d.join(", ")}`);
+       const op = Cp(pp);
+       if (pp.has("shaderPackUrl") || void 0 !== op) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === op ? "shaderPackUrl=" : `variants=${op.trim()}`))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L478-L479` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L126-L127) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L478-L479)

```diff
-       const wT = yT.b.get("clientEscMenuOptions");
-       return wT.pixelSmoothing && !(0, YT.f)("pixelScale") && wT.pixelScale === TT
+       var op;
+       return (null !== (op = pp.get("variants")) && void 0 !== op ? op : "").split(",").find((pp => pp.trim().startsWith("liteShaderPack")))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L484-L495` → after: `L130-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L130-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L130-L167) · [Before (L484-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L484-L495)

```diff
-     function Sw() {
-       if (null === Fw || Rw !== Tw()) {
-         var TT;
-         Rw = Tw();
-         const wT = Number(null !== (TT = new URLSearchParams(window.location.search).get(HT)) && void 0 !== TT ? TT : ""),
-           NT = ww();
-         if (wT > 0 && wT <= 1) Fw = (0, GT.A)(NT, NT[0] / wT);
-         else {
-           const TT = xw(),
-             wT = Aw(NT, Tw()),
-             dT = !(0, OT.m)() && hw(null === TT || void 0 === TT ? void 0 : TT.heldAt) && (null === TT || void 0 === TT ? void 0 : TT.heldTarget) === Tw() ? null === TT || void 0 === TT ? void 0 : TT.heldN : void 0;
-           Fw = "number" === typeof dT ? Math.min(wT, (0, GT.A)(NT, dT)) : wT
+     function ip(pp) {
+       var op;
+       const gp = pp.get("shaderPackUrl"),
+         Zp = null !== (op = pp.get("shaderPackMode")) && void 0 !== op ? op : "strict";
+       if (null === gp) {
+         if (pp.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== pp.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(pp) {
+           return "strict" === pp || "allow" === pp
+         }(Zp)) throw new Error(`Unknown shaderPackMode "${Zp}" - use strict or allow`);
+       const Tp = Cp(pp);
+       if (void 0 !== Tp) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Tp.trim()}`);
+       return {
+         url: gp,
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L501-L539` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L179) · [Before (L501-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L501-L539)

```diff
-     function Aw(TT, wT) {
-       return (0, GT.A)(TT, (0, GT.B)(wT))
-     }
- 
-     function Dw(TT, wT, NT) {
-       const dT = TT.length - 1,
-         yT = Aw(TT, wT);
-       if (!(0, rT.isMobile)()) {
-         const wT = TT[yT] * oT.e.pixels.desktopCeilingRatio - 1e-9;
-         let rT = yT;
-         for (; rT < dT && TT[rT + 1] < wT;) rT++;
-         return Math.max(NT, rT)
-       }
-       return yw() > 0 && ((0, OT.f)() || (0, VT.g)()) ? dT : Math.min(dT, Math.max(NT, yT + oT.e.pixels.mobileRungsBelowStart))
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+     function vp(pp) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L541-L567` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L181-L183) · [Before (L541-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L541-L567)

```diff
-       const wT = ww(),
-         NT = wT[Math.min(TT, wT.length - 1)];
-       return NT === gw() ? null : NT
-     }
- 
-     function gw() {
-       return (0, GT.t)(yT.b.get("clientEscMenuOptions").pixelScale, (0, GT.E)())
-     }
- 
-     function ew() {
-       if (!(0, hT.b)()) return gw();
-       const TT = ww();
-       return TT[Aw(TT, Tw())]
-     }
- 
-     function Lw() {
- ... (11 more removed lines; see GitHub link above)
+       const op = pp.split(",").map(Number);
+       if (3 !== op.length || op.some((pp => !Number.isFinite(pp)))) throw new Error(`Expected x,y,z, got "${pp}"`);
+       return [op[0], op[1], op[2]]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L571-L793` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L187-L190) · [Before (L571-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L571-L793)

```diff
-       return Xw.add(TT), () => {
-         Xw.delete(TT)
-       }
-     }
- 
-     function jw(TT, wT, NT) {
-       var yT;
-       if (null !== uw || fw || (0, OT.m)()) return;
-       const rT = (0, JT.e)(TT, wT, NT);
-       null !== rT && ((0, OT.o)(rT.vendor), "" !== rT.renderer && (0, dT.y)(rT.vendor, rT.renderer)), kw = `${TT}:${(null===rT||void 0===rT?void 0:rT.renderer)||(null===rT||void 0===rT?void 0:rT.vendor)||""}`, (null === (yT = xw()) || void 0 === yT ? void 0 : yT.gpu) !== kw && (m … [truncated]
-         gpu: kw
-       }), Fw = null), zw(), aw.start(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var TT;
-           null === (TT = uw) || void 0 === TT || TT.hidden()
-         } catch (wT) {
- ... (207 more removed lines; see GitHub link above)
+       if (null === pp) return null;
+       const op = pp.split(",").map(Number);
+       if (2 !== op.length || op.some((pp => !Number.isInteger(pp) || pp <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${pp}"`);
+       return [op[0], op[1]]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L797-L870` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/263.js#L194) · [Before (L797-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/263.js#L797-L870)

```diff
-       mT.i.setItem(rw(), {
-         ...xw(),
-         ...TT,
-         gpu: kw
-       })
-     }
-     let Jw = 0,
-       Ow = 0,
-       Cw = 0,
-       Zw = !1;
- 
-     function Iw() {
-       Jw++
-     }
- 
-     function tw(TT, wT, NT) {
- ... (58 more removed lines; see GitHub link above)
+       return null === pp || "" === pp ? null : "0" !== pp && "false" !== pp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [264, 265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L7)

```diff
-   39749: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => dT,
-       e: () => yT
+   37739: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       reportJsMainStall: () => Dp,
+       resetJsMainStallReport: () => ap
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L495` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L11) · [Before (L9-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L495)

```diff
-     const dT = "renderer",
-       yT = "bloxdRenderer"
-   },
-   39746: (TT, wT, NT) => {
-     NT.d(wT, {
-       Bb: () => dw,
-       C: () => Jw,
-       Db: () => nw,
-       E: () => vw,
-       F: () => Qw,
-       Fb: () => Mw,
-       G: () => fw,
-       J: () => Rw,
-       Jb: () => pT,
-       Mb: () => nT,
-       N: () => hw,
- ... (471 more removed lines; see GitHub link above)
+     var Zp = gp(37741),
+       Tp = gp(2397),
+       zp = gp(37750);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L587-L628` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L15) · [Before (L587-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L587-L628)

```diff
-       const yT = new URLSearchParams(wT).get(NT),
-         rT = null !== yT && void 0 !== yT ? yT : null === TT ? null : (0, oT.c)(NT);
-       return null !== rT && dT(rT) ? (uw ||= null === yT && "webgpu" === (null === TT || void 0 === TT ? void 0 : TT.backend), rT) : null
-     }
- 
-     function Pw(TT, wT, NT, dT, yT) {
-       const rT = jw(TT, wT, NT, (TT => TT === dT || TT === yT));
-       return null === rT ? null : rT === dT
-     }
- 
-     function qw(TT) {
-       return null !== TT && "missing" in TT
-     }
- 
-     function zw(TT) {
-       return 1 === TT.missing.length && TT.missing[0] === zT
- ... (26 more removed lines; see GitHub link above)
+       Op || (Op = !0, (0, Tp.reportClientError)("wasm_load", (0, zp.b)(pp, op, gp, Dp, (0, zp.e)()), "JS-mainStall", !0, Zp.CAPPED_COUNTS_VISIT_CAP))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L632-L803` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L19) · [Before (L632-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L632-L803)

```diff
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === Fw(new URLSearchParams(TT).get(hT.b))
-       } catch {
-         return !1
-       }
-     }
- 
-     function vw(TT) {
-       return !!Jw(TT) || TT instanceof Error && !(TT instanceof WebAssembly.RuntimeError) && TT.message.startsWith(`${bT.q.RenderSurfaceUnusable}:`)
-     }
- 
-     function Jw(TT) {
-       const {
-         name: wT,
-         message: NT
- ... (156 more removed lines; see GitHub link above)
+       Op = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L806` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L22) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L806)

```diff
-   39740: (TT, wT, NT) => {
+   37750: (pp, op, gp) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L809-L829` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L25) · [Before (L809-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L809-L829)

```diff
-       d: () => tT,
-       e: () => Vw,
-       f: () => CT,
-       j: () => mw,
-       n: () => Gw,
-       p: () => OT,
-       r: () => IT,
-       u: () => vT,
-       y: () => Tw,
-       B: () => Nw,
-       F: () => Aw,
-       I: () => Sw,
-       J: () => Yw,
-       K: () => QT,
-       M: () => rw,
-       O: () => Dw,
- ... (5 more removed lines; see GitHub link above)
+       e: () => zp
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L831-L1088` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L27-L28) · [Before (L831-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L831-L1088)

```diff
-     var dT = NT(147),
-       yT = NT(26),
-       rT = NT(6097),
-       xT = NT(120),
-       YT = NT(786),
-       GT = NT(2355),
-       oT = NT(999),
-       VT = NT(46),
-       hT = NT(2348),
-       mT = NT(991),
-       WT = NT(39746),
-       BT = NT(39771),
-       FT = NT(39792),
-       RT = NT(39774),
-       ST = NT(926),
-       AT = NT(39819);
- ... (242 more removed lines; see GitHub link above)
+     var Zp = gp(976),
+       Tp = gp(37755);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1091-L1113` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L31-L32) · [Before (L1091-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1091-L1113)

```diff
-       return Fw
-     }
- 
-     function Dw() {
-       return Rw
-     }
-     async function Mw() {
-       const TT = null === aT ? null : await aT;
-       return null !== TT && (0, WT.x)(TT) && (aT = null, Bw = null, Fw = null, Rw = null), xw()
-     }
-   },
-   39771: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => YT,
-       d: () => rT
-     });
- ... (7 more removed lines; see GitHub link above)
+       var pp;
+       return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1117-L1138` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L35-L37) · [Before (L1117-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1117-L1138)

```diff
-     function YT(TT, wT) {
-       var NT, yT;
-       let rT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (NT = null === (yT = globalThis.navigator) || void 0 === yT ? void 0 : yT.userAgent) && void 0 !== NT ? NT : "";
-       try {
-         !1 === wT || xT.has(TT) || (xT.add(TT), TT.addEventListener("webglcontextrestored", (() => {
-           YT(TT, wT, rT)
-         })));
-         const NT = TT.getContext("webgl2");
-         if (null === NT || NT.isContextLost()) return !1;
-         if (!(null !== wT && void 0 !== wT ? wT : function(TT, wT) {
-             var NT, yT;
-             const rT = TT.getExtension("WEBGL_debug_renderer_info");
-             if (null === rT) return !1;
-             return function(TT, wT, NT) {
-               return NT.includes("Windows") && "adreno_6" === (0, dT.k)(TT, wT)
-             }(String(null !== (NT = TT.getParameter(rT.UNMASKED_VENDOR_WEBGL)) && void 0 !== NT ? NT : ""), String(null !== (yT = TT.getParameter(rT.UNMASKED_RENDERER_WEBGL)) && void 0 !== yT ? yT : ""), wT)
- ... (6 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp, zp) {
+       const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
+       return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1141-L1146` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L40-L46) · [Before (L1141-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1141-L1146)

```diff
-   39788: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => oT,
-       e: () => YT,
-       f: () => VT,
-       g: () => xT
+   37741: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       CAPPED_COUNTS_VISIT_CAP: () => zp,
+       reportCappedWasmFailure: () => ap,
+       reportUncappedWasmFailure: () => Dp,
+       reportWasmCrash: () => Tp,
+       reportWasmFailure: () => Op
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1148-L1150` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L48) · [Before (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1148-L1150)

```diff
-     var dT = NT(1005),
-       yT = NT(1017);
-     let rT;
+     var Zp = gp(2397);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1153-L1155` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L51) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1153-L1155)

```diff
-       var wT;
-       const NT = rT;
-       return rT = void 0, null !== (wT = GT(TT)) && void 0 !== wT ? wT : NT
+       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1158-L1173` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L55-L58) · [Before (L1158-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1158-L1173)

```diff
-     function YT(TT) {
-       try {
-         const wT = GT(TT);
-         void 0 !== wT && (rT = wT, (0, yT.h)((0, dT.o)(wT.reason, wT.message)))
-       } catch (wT) {
-         console.warn("Couldn't keep the WebGPU loss's cause", wT)
-       }
-     }
- 
-     function GT(TT) {
-       var wT;
-       const NT = null === TT || void 0 === TT || null === (wT = TT.XTT) || void 0 === wT ? void 0 : wT.call(TT),
-         dT = null === TT || void 0 === TT ? void 0 : TT.kTT();
-       if (void 0 === dT) return;
-       const yT = new Error(dT);
-       return void 0 !== NT && (yT.reason = NT), yT
+     function Op(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
+         context: Tp
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1176-L1177` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L61-L64) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1176-L1177)

```diff
-     function oT(TT) {
-       return TT instanceof Error ? TT : void 0
+     function Dp(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
+         context: Tp
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1180-L1181` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L67-L70) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1180-L1181)

```diff
-     function VT(TT, wT) {
-       return "lost" !== TT && "frames_refused" !== TT ? {} : (0, dT.o)("frames_refused" === TT ? TT : null === wT || void 0 === wT ? void 0 : wT.reason, null === wT || void 0 === wT ? void 0 : wT.message)
+     function ap(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
+         context: Tp
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1184-L1251` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L73) · [Before (L1184-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1184-L1251)

```diff
-   39827: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => xT,
-       d: () => rT
-     });
-     var dT = NT(39829);
-     const yT = new WeakSet;
-     const rT = {
-         webgpu: async () => (function() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === TT || yT.has(TT.prototype)) return;
-           yT.add(TT.prototype);
-           const wT = TT.prototype.requestDevice;
-           TT.prototype.requestDevice = function(TT) {
-             var NT;
-             const yT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.requiredLimits) && void 0 !== NT ? NT : {},
- ... (52 more removed lines; see GitHub link above)
+   37755: (pp, op, gp) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1253-L1287` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L75) · [Before (L1253-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1253-L1287)

```diff
-       const wT = (0, yT.pageOperatingSystem)();
-       return null === wT ? null : function(TT, wT, NT) {
-         const yT = "software_adapter" === TT.reason ? null : TT.adapter,
-           rT = null === yT || "" === yT.vendor ? null : (0, dT.g)(yT.vendor, yT.architecture);
-         return null !== rT && "other_intel" !== rT ? rT : xT.has(wT) ? null : NT()
-       }(TT, wT, GT)
-     }
-   },
-   37282: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => GT,
-       f: () => VT,
-       j: () => oT
-     });
-     var dT = NT(918),
-       yT = NT(120),
- ... (19 more removed lines; see GitHub link above)
+       return String(pp).replace(/\d/g, (pp => String.fromCharCode(97 + Number(pp))))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1306-L1336` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/264.js#L78-L79) · [Before (L1306-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/264.js#L1306-L1336)

```diff
-       d: () => YT,
-       f: () => GT
-     });
-     var dT = NT(786);
-     let yT = !1;
- 
-     function rT() {
-       let TT = null;
-       try {
-         return TT = document.createElement("canvas").getContext("webgl2"), null !== TT
-       } catch {
-         return !1
-       } finally {
-         try {
-           var wT, NT;
-           null === (wT = TT) || void 0 === wT || null === (NT = wT.getExtension("WEBGL_lose_context")) || void 0 === NT || NT.loseContext()
- ... (15 more removed lines; see GitHub link above)
+       e: () => Zp
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6)

```diff
-   37346: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT
+   37741: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       CAPPED_COUNTS_VISIT_CAP: () => zp,
+       reportCappedWasmFailure: () => ap,
+       reportUncappedWasmFailure: () => Dp,
+       reportWasmCrash: () => Tp,
+       reportWasmFailure: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L9` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L9)

```diff
-     var dT = NT(6498),
-       yT = NT(6485);
+     var Zp = gp(2397);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L12-L20` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L15) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L12-L20)

```diff
-       let {
-         children: wT,
-         showing: NT,
-         globallyUniqueKey: rT,
-         alwaysMountChildren: xT = !1,
-         doGameplayStartStopOnShow: YT = !0,
-         keepsMovement: GT = !1
-       } = TT;
-       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
+       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L22-L47` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L17) · [Before (L22-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L22-L47)

```diff
-   },
-   37589: (TT, wT, NT) => {
-     NT.d(wT, {
-       A: () => MT,
-       B: () => uT,
-       E: () => mT,
-       F: () => UT,
-       c: () => AT,
-       e: () => ST,
-       g: () => FT,
-       i: () => RT,
-       m: () => GT,
-       n: () => oT,
-       r: () => VT,
-       u: () => hT,
-       w: () => DT
- ... (10 more removed lines; see GitHub link above)
+     const zp = Zp.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L49-L80` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L19-L22) · [Before (L49-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L49-L80)

```diff
-     function mT(TT) {
-       const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const wT = document.querySelector(`.${oT}`),
-           NT = document.querySelector(`.${VT}`),
-           dT = () => {
-             const dT = TT.getBoundingClientRect(),
-               yT = wT ? wT.getBoundingClientRect().right : 0,
-               xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
-               YT = dT.left < yT + GT,
-               oT = dT.right > xT - GT;
-             rT(YT || oT)
-           };
-         dT();
-         const yT = new ResizeObserver(dT);
- ... (16 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
+         context: Tp
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L83-L84` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L25-L28) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L83-L84)

```diff
-     function MT(TT, wT) {
-       return fT(TT).some((TT => kT(TT, wT)))
+     function Dp(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
+         context: Tp
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L87-L195` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/265.js#L31-L33) · [Before (L87-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/265.js#L87-L195)

```diff
-     function uT(TT, wT) {
-       return fT(TT).some((TT => {
-         var NT;
-         return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
-       }))
-     }
- 
-     function fT(TT) {
-       return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
-     }
- 
-     function kT(TT, wT) {
-       const NT = TT.getBoundingClientRect(),
-         dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
-       return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
-     }
- ... (93 more removed lines; see GitHub link above)
+     function ap(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
+         context: Tp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266];
+ export const ids = [266, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L35` → after: `L4-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L9268) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L35)

```diff
-   37370: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       MAX_BLOCK_ID: () => dT,
-       armourReductionOf: () => aT,
-       clipSizeOf: () => sT,
-       creativeAltNames: () => xw,
-       creativeCategoryOf: () => QT,
-       creativeItemCategories: () => YT,
-       creativeItemCategoryIcons: () => GT,
-       creativeItemIds: () => tT,
-       descriptionOf: () => PT,
-       displayNameOf: () => jT,
-       dropsNothing: () => vT,
-       enchantmentPerksOf: () => ZT,
-       gunTypeOf: () => nT,
-       harvestsNullLevelOf: () => JT,
- ... (16 more removed lines; see GitHub link above)
+   38416: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip
+     });
+     var Zp = gp(1036),
+       Tp = gp(2287),
+       zp = gp(2707),
+       Op = gp(1521),
+       Dp = gp(4719),
+       ap = gp(1620);
+ 
+     function Bp() {
+       return (0, Dp.b)(Zp.H, null !== Tp.appBridge.appHello && null === (0, zp.appHelloStore)())
+     }
+ 
+     function Ip() {
+ ... (9249 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L37-L51` → after: `L9270-L9271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9270-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9270-L9271) · [Before (L37-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L37-L51)

```diff
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
-         worldTools: "Code Block"
-       };
-     var oT = NT(5825),
-       VT = NT(5833);
-     const hT = Object.freeze([]);
+         display: "none"
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L54-L57` → after: `L9274-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9274-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9274-L9302) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L54-L57)

```diff
-       let wT = null;
-       return NT => {
-         var dT;
-         return wT ??= (0, VT.v)(TT, 10398), null !== (dT = wT[NT]) && void 0 !== dT ? dT : 0
+       const [op, gp] = (0, Zp.useState)({
+         show: pp,
+         key: 0,
+         hiddenKeys: []
+       });
+       op.show !== pp && gp(pp ? {
+         ...op,
+         show: pp
+       } : {
+         show: pp,
+         key: op.key + 1,
+         hiddenKeys: [...op.hiddenKeys, op.key]
+       });
+       const Op = op.hiddenKeys.length > 0;
+       return (0, Zp.useEffect)((() => {
+         if (Op) return (0, Tp.d)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L61-L68` → after: `L9316-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9316-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9316-L9333) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L61-L68)

```diff
-     function WT(TT, wT, NT) {
-       const dT = mT(TT);
-       let yT = null,
-         rT = [];
-       return TT => {
-         const xT = dT(TT);
-         if (0 !== xT) return null === yT && (yT = wT.split(VT.n), rT = new Array(yT.length)), rT[xT - 1] ??= NT(yT[xT - 1])
-       }
+     function Op() {
+       return !zp
+     }
+ 
+     function Dp(pp, op) {
+       const gp = (0, Zp.useRef)(pp);
+       gp.current = pp, (0, Zp.useEffect)((() => {
+         const pp = () => {
+           zp = gp.current, op(null)
+         };
+         return window.addEventListener("pointerdown", pp, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("pointerdown", pp, {
+             capture: !0
+           }), zp = !1
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L72` → after: `L9372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9372) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L72)

```diff
-       return TT
+       return `${pp} px`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L76` → after: `L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9376) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L76)

```diff
-       return TT === VT.e ? null : (0, VT.x)(TT)
+       return `${pp}%`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L84-L101` → after: `L9379-L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9379-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9379-L9483) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L84-L101)

```diff
-     function uT(TT, wT, NT) {
-       MT !== (0, oT.g)() && (MT = (0, oT.g)(), AT.clear(), DT.clear());
-       let dT = TT.get(wT);
-       return void 0 === dT && (dT = NT(), void 0 !== dT && TT.set(wT, dT)), dT
-     }
-     const fT = WT("_$^V+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       kT = WT("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       XT = WT(".CE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       UT = WT("&]W+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       lT = WT(">CE,#%#)$)%9$", "none|sniper", BT),
-       bT = WT("*CE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", BT),
-       gT = mT("]%X_+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       eT = mT("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
-       LT = WT("$PW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (TT => "" === TT ? null : Number(TT))),
-       ET = WT("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       iT = WT(",^V+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+     function qp(pp) {
+       let {
+         settings: op,
+         onChange: gp
+       } = pp;
+       const {
+         t: ap
+       } = (0, Zp.D)(), Bp = (pp, Zp) => {
+         gp((0, Op.A)(op, pp, Zp))
+       }, qp = function(pp, gp) {
+         let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bp;
+         const {
+           min: zp,
+           max: ap,
+           step: Ip
+         } = Op.e[pp];
+ ... (89 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L104-L108` → after: `L9486-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9486-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9486-L9594) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L104-L108)

```diff
-       const wT = RT(TT);
-       return null !== wT ? wT : uT(AT, TT, (() => {
-         const wT = (0, oT.f)(TT);
-         return void 0 === wT ? void 0 : (0, VT.A)(wT)
-       }))
+       let {
+         settings: op,
+         touch: gp,
+         backdrop: Zp,
+         onBackdrop: Vp,
+         inGame: vp,
+         onChange: Sp,
+         onClose: Rp
+       } = pp;
+       const {
+         t: Fp
+       } = (0, Bp.D)(), Ap = (0, zp.useRef)(null);
+       (0, ap.p)("popup", Ap, Rp),
+       function(pp) {
+         const op = (0, zp.useRef)(pp);
+         op.current = pp, (0, zp.useEffect)((() => {
+ ... (93 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L112-L113` → after: `L9610-L9755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9610-L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9610-L9755) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L112-L113)

```diff
-       const wT = ST(TT);
-       return null !== wT ? wT : uT(DT, TT, (() => {
+       return Object.freeze({
+         ...ap.f,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...pp
+       })
+     }
+     const Ip = [{
+         id: "default",
+         settings: ap.f
+       }, {
+         id: "cross",
+         settings: Bp({
+           color: 5046092,
+           lines: !0,
+ ... (130 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L115-L116` → after: `L9757-L9796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9757-L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9757-L9796) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L115-L116)

```diff
-         return null !== (wT = (0, VT.z)(jT(TT))) && void 0 !== wT ? wT : void 0
-       }))
+         return null !== (op = Ip.find((op => (0, ap.x)(op.settings, pp, lp)))) && void 0 !== op ? op : null
+       }(op);
+       return (0, jp.jsx)("div", {
+         className: "CrosshairPresets",
+         role: "radiogroup",
+         "aria-label": Bp("crosshairSettings:presets"),
+         children: Ip.map((pp => {
+           const zp = (null === qp || void 0 === qp ? void 0 : qp.id) === pp.id;
+           return (0, jp.jsxs)("button", {
+             type: "button",
+             role: "radio",
+             "aria-checked": zp,
+             "data-pad-focusable": !0,
+             className: Tp()("CrosshairPreset", {
+               Selected: zp
+             }),
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L120` → after: `L9815-L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9815-L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9815-L9924) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L120)

```diff
-       return fT(TT)
+       let {
+         settings: op,
+         onChange: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Op.D)(), jp = (0, lp.j)(op), [qp, Cp] = (0, Dp.g)(), [ip, Up] = (0, zp.useState)(!1), rp = (0, zp.useRef)(null), [dp, Vp] = (0, Dp.g)(), [vp, Sp] = (0, zp.useState)(!1);
+       return (0, bp.jsxs)("div", {
+         className: "SettingBox CrosshairShare",
+         children: [(0, bp.jsxs)("div", {
+           className: "CrosshairShareRow",
+           children: [(0, bp.jsxs)(Bp.Y, {
+             className: Tp()("CrosshairCopy", {
+               ActiveSecondaryButton: qp
+             }),
+             onClick: () => {
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L124` → after: `L9928-L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9928-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9928-L9953) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L124)

```diff
-       return kT(TT)
+       let {
+         settings: op,
+         touch: gp,
+         backdrop: Zp,
+         className: zp,
+         children: Op,
+         label: lp
+       } = pp;
+       const bp = jp(op, ".CrosshairStageControls");
+       return (0, Ip.jsxs)(Dp.b, {
+         level: 2,
+         className: Tp()("CrosshairStage", zp),
+         style: (0, ap.f)(Zp),
+         ...bp.handlers,
+         children: [(0, Ip.jsx)("div", {
+           className: "CrosshairStageHold",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L128` → after: `L9969-L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9969-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9969-L9974) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L128)

```diff
-       return XT(TT)
+       return {
+         backgroundImage: `url(${pp})`,
+         backgroundSize: `${ap} ${ap}`,
+         backgroundRepeat: "repeat",
+         imageRendering: "pixelated"
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L132` → after: `L9978-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9978-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L9978-L10111) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L132)

```diff
-       return UT(TT)
+       return {
+         ...(() => {
+           switch (pp) {
+             case "sky":
+               return {
+                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+               };
+             case "grass":
+               return Bp(Zp);
+             case "stone":
+               return Bp(Tp);
+             case "sand":
+               return Bp(zp);
+             case "snow":
+               return Bp(Op);
+             case "night":
+ ... (118 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L136` → after: `L10131-L10162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10131-L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10131-L10162) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L136)

```diff
-       return lT(TT)
+       const {
+         t: op,
+         selectedLanguage: gp
+       } = (0, Bp.D)(), {
+         userContext: qp
+       } = (0, Op.d)(), {
+         superRankInfo: Cp
+       } = qp, ip = (0, Ip.usePurchasesAllowed)(), Up = pp && ((0, zp.Dc)(Cp) || qp.ranksMayChange) && ip, {
+         accountId: rp,
+         data: dp
+       } = (0, Dp.l)(lp.c, Up);
+       if ((0, Zp.useEffect)((() => {
+           if (Up) return lp.c.watchAccount(), ap.e.addRefetchListener("billing", ((pp, op) => {
+             "reconnected" === pp ? lp.c.refreshAfterReconnect(op) : lp.c.refresh()
+           }))
+         }), [Up]), !Up || !(0, zp.Dc)(Cp) || null === dp || rp !== qp.whamm) return null;
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L140` → after: `L10220-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10220-L10221) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L140)

```diff
-       return bT(TT)
+       var op;
+       return (new TextEncoder).encode(null !== (op = JSON.stringify(pp)) && void 0 !== op ? op : "").length
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L144` → after: `L10225-L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10225-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10225-L10368) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L144)

```diff
-       return 0 !== eT(TT)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var pp, op;
+           const gp = null !== (pp = null === (op = Sp.userContextManager.peekCurrentUserContext()) || void 0 === op ? void 0 : op.getMetricsCookies()) && void 0 !== pp ? pp : null;
+           return Rp - (null === gp ? Fp : sp(gp) + Ap)
+         }(),
+         gp = pp;
+       for (const Zp of yp) {
+         if (sp(gp) <= op) break;
+         const pp = {
+           ...gp.context
+         };
+         delete pp[Zp], gp = {
+           ...gp,
+           context: pp
+         }
+       }
+ ... (128 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L148` → after: `L10372-L10374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10372-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10372-L10374) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L148)

```diff
-       return LT(TT)
+       return To.add(pp), () => {
+         To.delete(pp)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L152` → after: `L10378-L10451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10378-L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10378-L10451) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L152)

```diff
-       return 0 !== gT(TT)
+       const {
+         maxAttachments: op,
+         contentTypes: gp
+       } = function(pp) {
+         return pp ? {
+           maxAttachments: Cp,
+           contentTypes: lp
+         } : {
+           maxAttachments: qp,
+           contentTypes: bp
+         }
+       }(pp);
+       return {
+         maxFiles: op,
+         contentTypes: gp,
+         maxFileBytes: jp,
+ ... (58 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L156-L159` → after: `L10455-L10489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10455-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10455-L10489) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L156-L159)

```diff
-       const wT = ET(TT);
-       if (void 0 === wT || wT.startsWith(VT.k)) return null === wT || void 0 === wT ? void 0 : wT.slice(VT.k.length);
-       const NT = (0, oT.f)(TT);
-       return void 0 === NT ? void 0 : `${NT}${VT.n}${wT}`
+       if (!(pp instanceof dp.b)) return {
+         ok: !1,
+         reason: "failed"
+       };
+       if (435 === pp.httpCode) {
+         const op = pp.responseBody,
+           gp = function(pp) {
+             return "string" === typeof pp && Up.includes(pp)
+           }(null === op || void 0 === op ? void 0 : op.reason) ? op.reason : "invalid";
+         return "disabled" === gp ? (function() {
+           const pp = zo();
+           po = !0, pp && Oo()
+         }(), {
+           ok: !1,
+           reason: gp
+         }) : "rateLimited" === gp ? {
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L163-L164` → after: `L10493-L10591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10493-L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10493-L10591) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L163-L164)

```diff
-       var wT;
-       return null !== (wT = iT(TT)) && void 0 !== wT ? wT : hT
+       return (0, Sp.postJsonWithMetricsCookiesAndJsonResponse)(`${vp.clientSideServerUrls.indexUrl}${Zp}`, pp, {
+         retries: 0
+       })
+     }
+     async function io(pp) {
+       try {
+         if (!1 === Np || po) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const gp = {
+             ...pp,
+             text: pp.text.trim(),
+             files: [...pp.files]
+           },
+           Zp = bo(gp, Io());
+ ... (83 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L169-L174` → after: `L10596-L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10596-L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10596-L10599) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L169-L174)

```diff
-       if (null === IT) {
-         const TT = [],
-           wT = new VT.p(yT);
-         let NT = 0;
-         for (; !wT.done;) NT += (0, VT.D)(wT.next()), TT.push(NT);
-         IT = Object.freeze(TT)
+       try {
+         ap = Dp()
+       } catch (pp) {
+         ap = null, console.warn("The player report's viewport wasn't read", pp)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L176` → after: `L10601-L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10601-L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10601-L10637) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L176)

```diff
-       return IT
+     }
+ 
+     function Ip() {
+       var pp;
+       return null !== (pp = ap) && void 0 !== pp ? pp : Dp()
+     }
+   },
+   38286: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => Ip,
+       E: () => rp,
+       c: () => zp,
+       d: () => Tp,
+       f: () => Dp,
+       h: () => lp,
+       j: () => Bp,
+ ... (21 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L180` → after: `L10641-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10641-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10641-L10642) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L180)

```diff
-       return cT(TT)
+       const op = /^_?(\w+) Bed$/.exec(pp);
+       return op ? (0, Zp.L)(op[1]) : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L184-L185` → after: `L10646-L10702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10646-L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10646-L10702) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L184-L185)

```diff
-       var NT;
-       return 0 !== ((null !== (NT = KT(TT)) && void 0 !== NT ? NT : 0) & wT)
+       return pp(`${Tp}team_${op}`)
+     }
+ 
+     function Ip(pp, op) {
+       return [...pp.filter((pp => {
+         let [gp] = pp;
+         return gp === op
+       })), ...pp.filter((pp => {
+         let [gp] = pp;
+         return gp !== op
+       }))]
+     }
+ 
+     function lp(pp, op) {
+       return pp(`${Tp}phase_${op}`)
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L189` → after: `L10706-L10725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10706-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10706-L10725) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L189)

```diff
-       return HT(TT, VT.d.OnlyInSearch)
+       return pp.split(",").map(Number)
+     }
+ 
+     function rp(pp, op) {
+       const gp = null === op ? void 0 : Up(op);
+       return Object.fromEntries(zp.map(((op, Zp) => {
+         var Tp;
+         const zp = pp[op],
+           Op = null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0,
+           Dp = null === zp || void 0 === zp ? void 0 : zp.inventoryAmount;
+         return [op, gp && void 0 !== Dp ? Math.max(0, Op + gp[Zp] - Dp) : Op]
+       })))
+     }
+ 
+     function dp(pp, op) {
+       const gp = Up(op);
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L193` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10756) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L193)

```diff
-       return HT(TT, VT.d.OnlyInCategory)
+       return ap[pp]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L197` → after: `L10760-L10769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10760-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10760-L10769) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L197)

```diff
-       return HT(TT, VT.d.DevOnly)
+       return (0, Dp.d)(pp) ? "outdated" : pp instanceof Zp.b ? 429 === pp.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function lp(pp, op, gp) {
+       return (0, Op.postJsonWithMetricsCookiesAndJsonResponse)(`${zp.clientSideServerUrls.indexUrl}${op}`, gp, {
+         retries: 3
+       }, pp.getMetricsCookies()).catch((pp => (console.error("Bad response from the server when trying to change name:", op, pp), {
+         outcome: "failed",
+         failure: Ip(pp)
+       })))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L201` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10773) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L201)

```diff
-       return !HT(TT, VT.d.HiddenByDefault) && void 0
+       return "outcome" in pp && "failed" === pp.outcome
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L204` → after: `L10776-L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10776-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10776-L10831) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L204)

```diff
-     function yw(TT, wT, NT, dT) {
+     function jp(pp) {
+       return console.error("Error when trying to get with new name from DB", pp), {
+         outcome: "refused",
+         message: pp
+       }
+     }
+     async function qp(pp) {
+       const op = await lp(pp, "/index/name/random", {});
+       return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
+         outcome: "changed",
+         name: op.name
+       })
+     }
+     async function Cp(pp, op) {
+       const gp = await lp(pp, "/index/name/update", {
+         name: op
+ ... (40 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L206-L207` → after: `L10833-L10856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10833-L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10833-L10856) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L206-L207)

```diff
-       const rT = null !== (yT = KT(TT)) && void 0 !== yT ? yT : 0;
-       return 0 !== (rT & VT.d.DisabledInPublicLobbies) && wT || 0 !== (rT & VT.d.DisabledInProduction) && !0 || !NT || !dT && 0 !== (rT & VT.d.DevOnly)
+       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const ap = (0, zp.A)(gp),
+         Bp = (0, Zp.k)(ap);
+       if (null === Bp) return null;
+       if ((null === (op = Op) || void 0 === op ? void 0 : op.config) !== Bp || Op.state.hasHyperRank !== pp || Dp !== (0, zp.d)()) {
+         Dp = (0, zp.d)();
+         const op = {
+           seasonId: Bp.seasonId,
+           seasonNumber: Bp.seasonNumber,
+           xp: 0,
+           endsInMs: Bp.endsAtMs - ap,
+           claimEndsInMs: Bp.endsAtMs + Bp.claimGraceMs - ap,
+           hasHyperRank: pp,
+           claimedFree: [],
+           claimedHyper: [],
+           xpBoost: null
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L212-L221` → after: `L10923-L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10923-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L10923-L11147) · [Before (L212-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L212-L221)

```diff
-       if (null === rw) {
-         const TT = xT.split(VT.n),
-           wT = new Map,
-           NT = new VT.p(rT);
-         let dT = 0,
-           yT = 0;
-         for (; !NT.done;) {
-           dT += (0, VT.D)(NT.next());
-           const rT = NT.next();
-           wT.set(dT, Object.freeze(TT.slice(yT, yT + rT))), yT += rT
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dp;
+       if (Op.g) return;
+       const op = (0, Tp.pageOperatingSystem)();
+       if ("android" !== op && "windows" !== op) return;
+       if ("windows" === op) {
+         if ((0, Op.e)("webgl_default")) return;
+         return pp => "qualcomm" === (0, Tp.normaliseGpuVendor)((0, zp.b)(pp).vendor)
+       }
+       const gp = (0, Zp.u)();
+       return null !== gp && pp.has(gp) ? pp => (0, Zp.t)((0, zp.b)(pp).vendor, gp) : void 0
+     }
+ 
+     function Bp(pp, op) {
+       return "override" === pp ? () => !0 : op()
+     }
+     async function Ip() {
+ ... (209 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L223` → after: `L11149-L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11149-L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L11149-L11160) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L223)

```diff
-         rw = wT
+         op = BigInt(Math.floor(pp))
+       } else op = pp;
+       const Tp = op < 0n ? -op : op,
+         zp = op < 0n ? "-" : "",
+         Op = Tp.toString();
+       if (Op.length <= gp) return `${zp}${Op}`;
+       const Dp = 3 * Math.floor((Op.length - 1) / 3);
+       if (Dp < 3) return `${zp}${Op}`;
+       if (Dp > 3 * Zp.length) {
+         const pp = Op[0],
+           op = Op.slice(1, 3).replace(/0+$/, "");
+         return `${zp}${op?`${pp}.${op}`:pp}e${Op.length-1}`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L225` → after: `L11162-L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11162-L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L11162-L11252) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L225)

```diff
-       return rw
+       const {
+         threshold: ap,
+         suffix: Bp
+       } = Zp[Zp.length - Dp / 3], Ip = Tp / ap, lp = Number(1000n * (Tp % ap) / ap), bp = Number(Ip) + lp / 1e3;
+       let jp;
+       return jp = bp >= 100 ? Math.floor(bp).toString() : bp >= 10 ? bp.toFixed(1).replace(/\.0$/, "") : bp.toFixed(2).replace(/\.?0+$/, ""), `${zp}${jp}${Bp}`
+     }
+     const zp = Zp.map((pp => {
+       let {
+         threshold: op,
+         suffix: gp
+       } = pp;
+       return {
+         threshold: Number(op),
+         suffix: gp
+       }
+ ... (75 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L227` → after: `L11254-L11262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11254-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/266.js#L11254-L11262) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/266.js#L227)

```diff
-   }
+   },
+   38192: () => {},
+   38161: () => {},
+   38435: () => {},
+   37898: () => {},
+   37967: () => {},
+   37973: () => {},
+   38338: () => {},
+   38071: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L8)

```diff
-   39597: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => kT,
-       f: () => XT,
-       j: () => lT
+   37887: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       coreDevTools: () => Tp,
+       devTools: () => zp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L10-L87` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L22) · [Before (L10-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L10-L87)

```diff
-     var dT = NT(39583),
-       yT = NT(5993),
-       rT = NT(39604),
-       xT = NT(5997);
-     const YT = new(NT(39611).d)(new URL(NT.p + NT.u(44), NT.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var GT = NT(1118),
-       oT = NT(120);
-     const VT = 3e4,
-       hT = 1e4;
-     let mT = null,
-       WT = !1,
-       BT = 0;
-     const FT = new Map;
- ... (62 more removed lines; see GitHub link above)
+     var Zp = gp(1678);
+     const Tp = {
+       tools: gp(37892).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L89-L359` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L24) · [Before (L89-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L89-L359)

```diff
-     }
- 
-     function XT(TT, wT, NT, yT) {
-       return new Promise((rT => {
-         let YT = !1;
-         const VT = yT => {
-           (0, dT.e)((() => {
-             if (!wT() || !TT.isConnected) return void rT();
-             const dT = kT(TT),
-               mT = UT(dT);
-             if (null === mT) return void rT();
-             if ("gh" === NT.wanted(mT.height)) return NT.gh(), void rT();
-             const MT = (0, xT.p)(),
-               XT = () => {
-                 yT > 1 && wT() ? VT(yT - 1) : rT()
-               },
- ... (255 more removed lines; see GitHub link above)
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L362` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L27) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L362)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = Tp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L365` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L30) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L365)

```diff
-         this.host = TT
+         this.host = null !== pp && void 0 !== pp ? pp : Tp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L367-L368` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L32-L33) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L367-L368)

```diff
-       setDefaultHost(TT) {
-         this.makeDefault = TT
+       supports(pp) {
+         return this.host.tools.has(pp)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L370-L375` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L35-L36) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L370-L375)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(pp, op) {
+         return this.host.downloadScene(pp, op)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L377-L378` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L38-L39) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L377-L378)

```diff
-       openMob(TT) {
-         return new YT(this.current().openMob(TT))
+       setAmbientLightIntensity(pp) {
+         return this.host.setAmbientLightIntensity(pp)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L380-L381` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L41-L42) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L380-L381)

```diff
-       openPet(TT) {
-         return new YT(this.current().openPet(TT))
+       capturePhoto(pp, op, gp) {
+         return this.host.capturePhoto(pp, op, gp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L383-L384` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L44-L45) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L383-L384)

```diff
-       openMobLineup(TT) {
-         return new YT(this.current().openMobLineup(TT))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L528-L596` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/267.js#L48-L50) · [Before (L528-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/267.js#L528-L596)

```diff
-     class yT {
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT;
-         this.url = TT, this.options = wT, this.timing = NT, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = TT
-       }
-       ready() {
-         if (null === this.fetched) {
-           const TT = new AbortController;
-           this.fetchAbort = TT, this.fetched = this.fetchWithRetries(TT.signal).then((wT => (this.fetchAbort === TT && (this.fetchAbort = null), wT)))
-         }
-         return this.fetched
-       }
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
-       }
- ... (53 more removed lines; see GitHub link above)
+     (0, Zp.G)((() => {
+       zp.setHost(Tp)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268];
+ export const ids = [267, 268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   40182: (TT, wT, NT) => {
+   37892: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L6)

```diff
-       b: () => rT
+       d: () => Zp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L27` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L8) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L27)

```diff
-     var dT = NT(78),
-       yT = NT(5331);
- 
-     function rT(TT, wT, NT) {
-       const rT = (0, dT.useRef)(null),
-         {
-           width: xT,
-           height: YT
-         } = (0, yT.d)(TT);
-       (0, dT.useEffect)((() => {
-         const NT = wT(TT.current);
-         return rT.current = NT, () => {
-           NT.close(), rT.current = null
-         }
-       }), [TT, wT]), (0, dT.useEffect)((() => {
-         xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
- ... (4 more removed lines; see GitHub link above)
+     const Zp = new Set(["chunkBorders"])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L29-L33` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L10-L13) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L29-L33)

```diff
-   40153: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       e: () => hT,
-       h: () => GT
+   37887: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       coreDevTools: () => Tp,
+       devTools: () => zp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L35-L78` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L15-L28) · [Before (L35-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L35-L78)

```diff
-     var dT = NT(40161),
-       yT = NT(40156);
- 
-     function rT(TT, wT) {
-       let [NT, dT, yT] = TT;
-       return [0, .5, 1].map((TT => ({
-         timeFraction: TT,
-         rotation: {
-           zy: "catmull-rom-spline",
-           point: [NT, dT, yT + (.5 === TT ? wT : 0)]
-         }
-       })))
-     }
- 
-     function xT(TT, wT, NT) {
-       return {
- ... (28 more removed lines; see GitHub link above)
+     var Zp = gp(1678);
+     const Tp = {
+       tools: gp(37892).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L80-L233` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L30) · [Before (L80-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L80-L233)

```diff
-     }
-     const YT = xT([0, 0, 0], [0, 0, 0], .07),
-       GT = (0, yT.d)((0, dT.e)(YT), "mobIdle"),
-       oT = xT([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       VT = xT([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       hT = (0, yT.d)((0, dT.e)(oT), "gunReady"),
-       mT = (0, yT.d)((0, dT.e)(VT), "gunAimed")
-   },
-   37431: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => rT
-     });
-     const dT = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (138 more removed lines; see GitHub link above)
+     };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L236` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L33) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L236)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = Tp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L239` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L36) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L239)

```diff
-         this.host = TT
+         this.host = null !== pp && void 0 !== pp ? pp : Tp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L241-L242` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L38-L39) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L241-L242)

```diff
-       setDefaultHost(TT) {
-         this.makeDefault = TT
+       supports(pp) {
+         return this.host.tools.has(pp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L244-L249` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L41-L42) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L244-L249)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(pp, op) {
+         return this.host.downloadScene(pp, op)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L251-L252` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L44-L45) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L251-L252)

```diff
-       openMob(TT) {
-         return new YT(this.current().openMob(TT))
+       setAmbientLightIntensity(pp) {
+         return this.host.setAmbientLightIntensity(pp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L254-L255` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L47-L48) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L254-L255)

```diff
-       openPet(TT) {
-         return new YT(this.current().openPet(TT))
+       capturePhoto(pp, op, gp) {
+         return this.host.capturePhoto(pp, op, gp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L257-L258` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L50-L51) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L257-L258)

```diff
-       openMobLineup(TT) {
-         return new YT(this.current().openMobLineup(TT))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L260-L365` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/268.js#L53-L55) · [Before (L260-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/268.js#L260-L365)

```diff
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(TT, wT) {
-         return new GT(this.current().openCharacter(TT, wT))
-       }
-     }
-   },
-   37413: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => dT.c,
-       f: () => xT,
-       j: () => dT.g
- ... (90 more removed lines; see GitHub link above)
+     };
+     (0, Zp.G)((() => {
+       zp.setHost(Tp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   66675: (TT, wT, NT) => {
+   41120: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L6)

```diff
-       MobPreview: () => hT
+       isMoreOptionsInFooter: () => tp,
+       isOnboardingShort: () => ep,
+       showOnboardingPopup: () => fp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L9` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L11) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L11-L19` → after: `L13-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L13-L34) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L19)

```diff
-       xT = NT(40182),
-       YT = NT(37413),
-       GT = NT(40153),
-       oT = NT(1513);
- 
-     function VT(TT) {
-       return YT.j.openMob(TT)
-     }
-     const hT = (0, dT.memo)((function(TT) {
+       Op = gp(1521),
+       Dp = gp(1639),
+       ap = gp(1840),
+       Bp = gp(2893),
+       Ip = gp(1954),
+       lp = gp(1655),
+       bp = gp(1205),
+       jp = gp(6435),
+       qp = gp(2073),
+       Cp = gp(441),
+       ip = gp(2067),
+       Up = gp(3257),
+       rp = gp(1446),
+       dp = gp(38470),
+       Vp = gp(4191),
+       vp = gp(2958),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L21-L24` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L37) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L21-L24)

```diff
-         mobType: wT,
-         variation: NT = null,
-         animation: yT = GT.h,
-         className: YT
+         open: op,
+         onToggle: gp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L26-L43` → after: `L39-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L39-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L39-L81) · [Before (L26-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L26-L43)

```diff
-       const hT = (0, dT.useRef)(null),
-         mT = (0, dT.useMemo)((() => ({
-           mobType: wT,
-           variation: NT,
-           animation: yT
-         })), [wT, NT, yT]);
-       return (0, xT.b)(hT, VT, mT), (0, oT.jsx)("div", {
-         className: rT()("MobPreview", YT),
-         ref: hT
-       })
-     }))
-   },
-   40182: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => rT
-     });
- ... (2 more removed lines; see GitHub link above)
+       const {
+         t: Zp
+       } = (0, Op.D)();
+       return (0, Fp.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": op,
+         "aria-controls": op ? Ap : void 0,
+         onClick: () => {
+           op || (0, jp.k)("more"), gp()
+         },
+         children: [Zp("homePage:onboardingMoreOptions"), (0, Fp.jsx)(Rp.e, {
+           name: op ? "caret-up" : "caret-down"
+         })]
+       })
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L46-L50` → after: `L84-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L84-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L84-L147) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L46-L50)

```diff
-       const rT = (0, dT.useRef)(null),
-         {
-           width: xT,
-           height: YT
-         } = (0, yT.d)(TT);
+       return `${pp}_${op}_${gp}`
+     }
+ 
+     function Xp(pp) {
+       let {
+         label: op,
+         colours: gp,
+         picked: Zp,
+         onPick: Tp
+       } = pp;
+       const {
+         t: Dp
+       } = (0, Op.D)();
+       return (0, Fp.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Fp.jsx)("div", {
+ ... (48 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L52-L54` → after: `L149-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L149-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L149-L401) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L52-L54)

```diff
-         const NT = wT(TT.current);
-         return rT.current = NT, () => {
-           NT.close(), rT.current = null
+         var pp;
+         op && (null === (pp = Rp.current) || void 0 === pp || pp.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [op]);
+       const Jp = (pp, op) => {
+           (0, dp.c)(pp, Object.entries(op)), ip.current ? Ip() : pp.publishUpdateIfCurrent()
+         },
+         mp = function(pp) {
+           let {
+             isDefault: op = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const gp = {
+             ...!Bp && ap.isLoggedIn() ? qp.current : bp.current,
+             ...pp
+           };
+ ... (237 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L57-L60` → after: `L404-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L404-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L404-L633) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L57-L60)

```diff
-         xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
-       }), [xT, YT]), (0, dT.useEffect)((() => {
-         rT.current.show(NT)
-       }), [NT])
+         if (null === zp) return;
+         const pp = Vp.current && "Ol" === rp.current && gp.isLoggedIn();
+         Vp.current = !1, yp.current = null, "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) && bp(null), pp && Lp(zp), Ap.current && (Ap.current = !1, Up(!1), Gp(pp ? zp : sp))
+       }), [zp]);
+       const wp = "error" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? lp.message : "noAccount" === (null === lp || void 0 === lp ? void 0 : lp.kind) ? op("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, Fp.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: Mp,
+           onFocus: pp => {
+             pp.target === Dp.current && Cp(!0)
+           },
+           children: [(0, Fp.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: op("general:name")
+           }), null === sp && (0, Fp.jsx)(Qp.d, {}), null !== sp && (0, Fp.jsxs)("div", {
+ ... (214 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L63-L122` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L636) · [Before (L63-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L63-L122)

```diff
-   40153: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       e: () => hT,
-       h: () => GT
-     });
-     var dT = NT(40161),
-       yT = NT(40156);
- 
-     function rT(TT, wT) {
-       let [NT, dT, yT] = TT;
-       return [0, .5, 1].map((TT => ({
-         timeFraction: TT,
-         rotation: {
-           zy: "catmull-rom-spline",
-           point: [NT, dT, yT + (.5 === TT ? wT : 0)]
- ... (44 more removed lines; see GitHub link above)
+   38470: (pp, op, gp) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L126-L143` → after: `L640-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L640-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L640-L644) · [Before (L126-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L126-L143)

```diff
-     const dT = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       yT = {
-         ...dT,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       rT = {
-         player: dT,
-         store: yT,
-         showcase: {
-           ...yT,
- ... (2 more removed lines; see GitHub link above)
+     var Zp = gp(2611),
+       Tp = gp(2011);
+     const zp = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L145-L158` → after: `L646-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L646-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L646-L655) · [Before (L145-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L145-L158)

```diff
-   },
-   37422: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => rT,
-       g: () => oT
-     });
-     var dT = NT(1944),
-       yT = NT(37431);
- 
-     function rT(TT) {
-       var wT;
-       return {
-         ...yT.c.store,
-         yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
+       save(pp, op) {
+         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
+         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
+         if (null !== this.timer) return;
+         const gp = this.lastSentAt + 1100 - Date.now();
+         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L160-L170` → after: `L657-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L657-L669) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L160-L170)

```diff
-     }
- 
-     function xT(TT, wT) {
-       TT instanceof Promise ? TT.then(wT).catch((TT => {
-         console.error("Couldn't open the preview", TT)
-       })) : wT(TT)
-     }
-     class YT {
-       constructor(TT) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
-           this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(pp) {
+         const op = Array.from(this.pending, (pp => {
+           let [op, gp] = pp;
+           return {
+             bZ: op,
+             jZ: gp
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
+           console.error("Failed to update cosmetics", pp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L173-L175` → after: `L672-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L672-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L672-L727) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L173-L175)

```diff
-       show(TT) {
-         var wT;
-         this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
+     };
+ 
+     function Op(pp, op) {
+       for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
+       if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
+       else
+         for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
+           bZ: gp,
+           jZ: Tp
+         })
+     }
+   },
+   37906: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => rp,
+       g: () => Bp,
+ ... (40 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L177-L182` → after: `L729-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L729-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L729-L762) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L177-L182)

```diff
-       resize(TT, wT) {
-         var NT;
-         this.size = {
-           width: TT,
-           height: wT
-         }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
+     }
+     async function qp(pp) {
+       const op = await lp(pp, "/index/name/random", {});
+       return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
+         outcome: "changed",
+         name: op.name
+       })
+     }
+     async function Cp(pp, op) {
+       const gp = await lp(pp, "/index/name/update", {
+         name: op
+       });
+       return bp(gp) ? gp : "err" in gp ? jp(gp.err) : gp.nameExists ? {
+         outcome: "taken"
+       } : (pp.setPlayerName(op), {
+         outcome: "changed",
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L184-L186` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/269.js#L764-L765) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/269.js#L184-L186)

```diff
-       close() {
-         var TT;
-         this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L6)

```diff
-   53316: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       CharacterPreview: () => ST
+   38046: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => bo,
+       h: () => Wo,
+       i: () => No,
+       l: () => Ko,
+       n: () => og,
+       p: () => ko,
+       r: () => Xo,
+       t: () => mo,
+       v: () => Go,
+       z: () => pg,
+       C: () => co
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L17` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L18-L54) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L17)

```diff
-     var dT = NT(78),
-       yT = NT(5331),
-       rT = NT(757),
-       xT = NT(4334),
-       YT = NT(37431),
-       GT = NT(37413),
-       oT = NT(5280),
-       VT = NT(4536),
-       hT = NT(1561),
-       mT = NT(1513);
+     var Zp = gp(976),
+       Tp = gp(18),
+       zp = gp(106),
+       Op = gp(2147),
+       Dp = gp(6613),
+       ap = gp(5707),
+       Bp = gp(5716),
+       Ip = gp(5840),
+       lp = gp(5832),
+       bp = gp(33);
+     const {
+       windows: jp,
+       target: qp,
+       stepDown: Cp,
+       stepUp: ip,
+       noGain: Up,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L20-L22` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L57-L61) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L20-L22)

```diff
-       let {
-         framing: dT,
-         owner: yT
+       const {
+         fast: Zp,
+         masked: Tp,
+         longFrame: zp,
+         paced: Op
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L24-L34` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L63) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L24-L34)

```diff
-       try {
-         (0, hT.logClientErrorFromEveryPage)(wT, {
-           site: "characterPreview",
-           step: TT,
-           framing: dT,
-           owner: yT,
-           client: GT.j.client()
-         })
-       } catch (rT) {
-         console.warn("Failed to log the character preview's failure", rT)
-       }
+       return !zp && (Zp && !Op || op) ? Tp && !gp ? "hold" : "rise" : Tp ? pp.dropping ? "break" : "hold" : (zp ? Zp || op : Zp && !gp) ? "hold" : "break"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L36-L39` → after: `L65-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L65-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L65-L74) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L36-L39)

```diff
-     let BT = null;
-     const FT = [],
-       RT = .6 * Math.PI,
-       ST = (0, dT.memo)((0, dT.forwardRef)((function(TT, wT) {
+     const yp = jp.windowMs,
+       sp = jp.settleMs,
+       Jp = jp.graceMs,
+       Lp = jp.minIntervals,
+       kp = 1e3 * Lp / yp,
+       Mp = Math.floor(1e4 / yp),
+       np = Up.backoffMs,
+       Xp = Up.maxMs;
+     class mp {
+       constructor(pp, op) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L41-L50` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L76-L82) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L41-L50)

```diff
-           onReady: NT,
-           onDrawn: hT,
-           onSetupFailed: ST,
-           owner: AT = "other",
-           framing: DT = "player",
-           forcedCosmetics: MT,
-           wY: uT,
-           emotePlaySeq: fT,
-           turntableFromYaw: kT = null,
-           nametag: XT
+           lowest: gp,
+           startStep: Zp = 0,
+           noGain: Tp = null,
+           storesNoGain: zp = !0,
+           upWait: Op = null,
+           probeShare: Dp = 0,
+           fpsCap: ap = null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L52-L196` → after: `L84-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L84-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L84-L190) · [Before (L52-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L52-L196)

```diff
-         const UT = (0, dT.useRef)(null),
-           {
-             width: lT,
-             height: bT
-           } = (0, yT.d)(UT),
-           gT = (0, dT.useRef)({
-             width: lT,
-             height: bT
-           });
-         gT.current = {
-           width: lT,
-           height: bT
-         };
-         const eT = (0, dT.useRef)(null),
-           LT = (0, dT.useRef)({}),
-           ET = (0, dT.useRef)({}),
- ... (129 more removed lines; see GitHub link above)
+         this.hooks = pp, this.step = void 0, this.lowest = void 0, this.phase = {
+           kind: "watch"
+         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
+         const Bp = gp + 1;
+         this.downUntilMs = new Array(Bp).fill(0), this.downBackoffMs = new Array(Bp).fill(0), this.noGainFps = new Array(Bp).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Bp).fill(0), this.lenientUpFps = new Array(Bp).fill(0), t … [truncated]
+       }
+       currentStep() {
+         return this.step
+       }
+       lastTarget() {
+         return this.lastTargetFps
+       }
+       frame(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(pp, gp && !Zp), !gp) return void this.leave(pp);
+         const Tp = pp - this.lastFrameMs,
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L198-L206` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L192-L199) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L198-L206)

```diff
-         }), []), (0, dT.useEffect)((() => {
-           lT <= 0 || bT <= 0 || eT.current.resize(lT, bT)
-         }), [lT, bT]), (0, dT.useEffect)((() => {
-           if (!iT) return;
-           const TT = ET.current;
-           for (const wT of rT.u) {
-             const NT = null === MT || void 0 === MT ? void 0 : MT[wT],
-               dT = TT[wT];
-             NT && NT !== dT ? eT.current.setCosmetic(wT, NT) : !NT && dT && LT.current[wT] && eT.current.setCosmetic(wT, LT.current[wT])
+           case "down": {
+             if (Op.judged += op, Op.fpsSum += pp * op, Op.minFps = Math.min(Op.minFps, pp), zp || (Op.clean += op, Op.cleanFpsSum += pp * op, Op.cleanMinFps = Math.min(Op.cleanMinFps, pp)), Op.judged < Cp.judgeWindows) return;
+             const gp = Op.clean > 0 ? Op.cleanFpsSum / Op.clean : Op.fpsSum / Op.judged;
+             if (gp >= Op.fromFps * Cp.keepGain) {
+               const pp = Op.clean > 0 ? Op.cleanMinFps : Op.minFps;
+               this.keepDown(Op.from, Op.fromFps, gp, Math.min(pp, Op.fromFps * Cp.keepGain), Zp)
+             } else this.noGainFrom(Op, gp, Zp);
+             return
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L208-L239` → after: `L201-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L201-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L201-L216) · [Before (L208-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L208-L239)

```diff
-           ET.current = {
-             ...MT
-           }, pT.current = !0, vT()
-         }), [MT, iT, vT]), (0, dT.useEffect)((() => {
-           iT && eT.current.playEmote(null !== uT && void 0 !== uT ? uT : null)
-         }), [uT, fT, iT]), (0, dT.useEffect)((() => {
-           iT && 0 === aT.current && eT.current.setNametag(null !== XT && void 0 !== XT ? XT : null)
-         }), [XT, iT]), (0, dT.useEffect)((() => {
-           if (!iT || null === kT) return;
-           const TT = eT.current,
-             {
-               pitch: wT,
-               radius: NT
-             } = YT.c[DT];
-           if ((0, VT.c)()) return TT.setOrbit({
-             yaw: kT + RT,
- ... (16 more removed lines; see GitHub link above)
+           case "up": {
+             const op = this.keptAfterDip(Op.from),
+               Dp = Ap(gp, op && !Tp, !0);
+             if ("hold" === Dp && (Op.maskedHolds += zp ? 1 : 0, ++Op.holds <= ip.trialHoldWindows)) return;
+             if ("rise" !== Dp) return zp || "hold" === Dp && Op.maskedHolds > 0 ? this.spoilTrial(Op, pp, Zp) : this.failTrialOf(Op, pp, Zp), void(this.climbed = Op.fromClimbed);
+             if (Op.fpsSum += pp, zp || (Op.cleanJudged++, Op.cleanFpsSum += pp), ++Op.judged >= ip.trialWindows) {
+               const gp = Op.cleanJudged > 0,
+                 Tp = gp ? Op.cleanFpsSum / Op.cleanJudged : Op.fpsSum / Op.judged;
+               if (op && !this.probeBarMet(Tp, Op.baseFps)) return gp ? this.failTrialOf(Op, pp, Zp) : this.spoilTrial(Op, pp, Zp), void(this.climbed = Op.fromClimbed);
+               this.watchAt(this.step), this.climbed = {
+                 from: Op.from,
+                 heldWindows: 0,
+                 below: Op.fromClimbed
+               }, this.lenientUpFps[this.step] = op ? Op.fpsSum / Op.judged : 0, this.lenientUpAtMs[this.step] = Zp, this.record(Zp, pp, "up_kept")
+             }
+             return
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L270-L277` → after: `L220-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L220-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L220-L338) · [Before (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L270-L277)

```diff
-   },
-   37422: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => rT,
-       g: () => oT
-     });
-     var dT = NT(1944),
-       yT = NT(37431);
+       watch(pp, op, gp, Zp, Tp, zp) {
+         const Op = this.climbed;
+         null !== Op && !Zp && !Tp && ++Op.heldWindows >= ip.heldWindows && (this.climbed = null, this.record(zp, pp, "held"), this.hooks.held(this.step)), Zp ? (this.dropRun += op, this.dropRunFpsSum += pp * op, this.dropRunMasked ||= Tp, Tp || (this.dropRunClean += op, this.drop … [truncated]
+         const Dp = null !== this.climbed ? ip : Cp;
+         if (this.dropRun >= (this.dropRunMasked ? Dp.maskedWindows : Dp.dropWindows)) {
+           const op = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             gp = this.dropRunClean >= Cp.dropWindows && op < this.noGainFps[this.step] * Up.heavierShare;
+           this.resetDropRun();
+           const Zp = this.climbed;
+           return void(null !== Zp ? (this.failUp(this.step, Zp.from, pp, zp), this.climbed = Zp.below) : this.step < this.lowest && (gp || this.waitOver(zp)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+             fromFps: op,
+             early: !this.waitOver(zp),
+             judged: 0,
+             fpsSum: 0,
+ ... (103 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L281-L284` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L342-L344) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L281-L284)

```diff
-       return {
-         ...yT.c.store,
-         yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
-       }
+       const gp = Math.floor(pp + 1e-6),
+         Zp = null !== (op = wp[gp]) && void 0 !== op ? op : "many";
+       return pp - gp < .001 ? Zp : `${Zp} plus`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L287-L290` → after: `L347-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L347-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L347-L357) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L287-L290)

```diff
-     function xT(TT, wT) {
-       TT instanceof Promise ? TT.then(wT).catch((TT => {
-         console.error("Couldn't open the preview", TT)
-       })) : wT(TT)
+     function Hp(pp) {
+       let {
+         fps: op,
+         targetFps: gp
+       } = pp;
+       if (null === op || null === gp || gp <= 0) return "fps unread";
+       const {
+         cleanShare: Zp,
+         dropShare: Tp
+       } = Bp.d.target;
+       return op >= gp * Zp ? "fps at target" : op < gp * Tp ? "fps dropping" : "fps near target"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L292-L312` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L359-L365) · [Before (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L292-L312)

```diff
-     class YT {
-       constructor(TT) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
-           this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
-         }))
-       }
-       show(TT) {
-         var wT;
-         this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
-       }
-       resize(TT, wT) {
-         var NT;
-         this.size = {
-           width: TT,
-           height: wT
-         }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Yp(pp) {
+       let {
+         dpr: op,
+         displayScale: gp
+       } = pp;
+       return null === gp ? "display scale none" : Math.abs(op - gp) < .001 ? "display scale same" : "display scale zoomed"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L314-L321` → after: `L367-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L367-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L367-L422) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L314-L321)

```diff
-     class GT {
-       constructor(TT) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
-           if (this.closed) TT.close();
-           else {
-             this.opened = TT, null !== this.size && TT.resize(...this.size);
-             for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
-             null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
+ 
+     function xp() {
+       var pp, op;
+       if ("undefined" === typeof document) return !1;
+       const gp = document;
+       return null !== (null !== (pp = null !== (op = gp.fullscreenElement) && void 0 !== op ? op : gp.webkitFullscreenElement) && void 0 !== pp ? pp : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     }
+     const Qp = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(pp) {
+         const op = !Gp.includes(pp);
+         return !(this.sent.has(pp) || op && this.governorSent >= 3) && (this.sent.add(pp), op && this.governorSent++, !0)
+       }
+     };
+ ... (40 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L323-L350` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L424) · [Before (L323-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L323-L350)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var TT, wT;
-         return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
-       }
-       setCosmetic(TT, wT) {
-         var NT;
-         this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
-       }
-       setNametag(TT) {
-         var wT;
-         null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
- ... (12 more removed lines; see GitHub link above)
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L352-L354` → after: `L426-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L426-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L426-L446) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L352-L354)

```diff
-       setStill(TT) {
-         var wT;
-         this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
+       return Zo
+     }
+ 
+     function zo() {
+       return To().share
+     }
+ 
+     function Oo() {
+       return To().byUrl ? Kp : fp
+     }
+ 
+     function Do() {
+       const pp = bp.j.getItem(Oo());
+       return "object" !== typeof pp || null === pp || "string" !== typeof pp.gpu ? null : pp
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L356-L358` → after: `L448-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L448-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L448-L454) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L356-L358)

```diff
-       setOrbit(TT) {
-         var wT;
-         null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
+     }
+ 
+     function Bo(pp) {
+       return void 0 === pp || "number" !== typeof pp.fps ? null : {
+         untilMs: performance.now() + (pp.untilEpochMs - Date.now()),
+         backoffMs: pp.backoffMs,
+         fps: pp.fps
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L360-L362` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L456-L462) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L360-L362)

```diff
-       resetCamera() {
-         var TT;
-         null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
+     }
+     let Io = null;
+ 
+     function bo() {
+       if (null === Io) {
+         const pp = new URLSearchParams(window.location.search).get("msaa");
+         Io = Tp.b.get("clientEscMenuOptions").antiAliasing && ("0" === pp || "1" !== pp && !(0, Dp.e)("antiAliasing") && (0, hp.f)())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L364` → after: `L464-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L464-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L464-L485) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L364)

```diff
-       async untilDrawn(TT) {
+       return Io
+     }
+ 
+     function jo(pp) {
+       const op = "number" === typeof pp ? Date.now() - pp : -1;
+       return op >= 0 && op < Np
+     }
+     let qo = null;
+ 
+     function Co() {
+       return qo ??= (0, zp.getDeviceDefaultPixelScale)(), io(qo)
+     }
+ 
+     function io(pp) {
+       const op = Tp.b.get("clientEscMenuOptions");
+       return op.pixelSmoothing && !(0, Dp.e)("pixelScale") && op.pixelScale === pp
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L366` → after: `L487-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L487-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L487-L496) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L366)

```diff
-         await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
+         ro = oo();
+         const op = Number(null !== (pp = new URLSearchParams(window.location.search).get(po)) && void 0 !== pp ? pp : ""),
+           gp = go();
+         if (op > 0 && op <= 1) Uo = (0, ap.y)(gp, gp[0] / op);
+         else {
+           const pp = Do(),
+             op = vo(gp, oo()),
+             Zp = !(0, hp.k)() && jo(null === pp || void 0 === pp ? void 0 : pp.heldAt) && (null === pp || void 0 === pp ? void 0 : pp.heldTarget) === oo() ? null === pp || void 0 === pp ? void 0 : pp.heldN : void 0;
+           Uo = "number" === typeof Zp ? Math.min(op, (0, ap.y)(gp, Zp)) : op
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L368-L370` → after: `L498-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L498-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L498-L572) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L368-L370)

```diff
-       resize() {
-         for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
-         this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
+       return Uo
+     }
+ 
+     function vo(pp, op) {
+       return (0, ap.y)(pp, (0, ap.B)(op))
+     }
+ 
+     function So(pp, op, gp) {
+       const Zp = pp.length - 1,
+         Tp = vo(pp, op);
+       if (!(0, zp.isMobile)()) {
+         const op = pp[Tp] * Bp.d.pixels.desktopCeilingRatio - 1e-9;
+         let zp = Tp;
+         for (; zp < Zp && pp[zp + 1] < op;) zp++;
+         return Math.max(gp, zp)
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L372-L374` → after: `L574-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L574-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L574-L676) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L372-L374)

```diff
-       close() {
-         var TT;
-         this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
+     }
+ 
+     function Go(pp, op, gp) {
+       var Tp;
+       if (null !== Fo || Ao || (0, hp.k)()) return;
+       const zp = (0, Ep.c)(pp, op, gp);
+       null !== zp && ((0, hp.o)(zp.vendor), "" !== zp.renderer && (0, Zp.B)(zp.vendor, zp.renderer)), yo = `${pp}:${(null===zp||void 0===zp?void 0:zp.renderer)||(null===zp||void 0===zp?void 0:zp.vendor)||""}`, (null === (Tp = Do()) || void 0 === Tp ? void 0 : Tp.gpu) !== yo && (b … [truncated]
+         gpu: yo
+       }), Uo = null), Ho(), Yo.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var pp;
+           null === (pp = Fo) || void 0 === pp || pp.hidden()
+         } catch (op) {
+           pg(), console.error("The quality steps stopped", op)
+         }
+       }))
+ ... (87 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L378-L379` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L680-L681) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L378-L379)

```diff
-       constructor() {
-         this.host = null, this.makeDefault = null
+       constructor(pp, op) {
+         this.send = pp, this.read = op, this.last = null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L381-L382` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L683-L686) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L381-L382)

```diff
-       setHost(TT) {
-         this.host = TT
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L384-L385` → after: `L688-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L688-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L688-L708) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L384-L385)

```diff
-       setDefaultHost(TT) {
-         this.makeDefault = TT
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
+       }
+       note(pp, op) {
+         const gp = this.last;
+         null !== gp && this.guarded((() => {
+           const Zp = this.read();
+           if (Zp.n !== gp.n || Zp.target !== gp.target) {
+             const Tp = "target" === pp && Zp.pixelScale !== gp.pixelScale ? "chosen" : pp;
+             this.send({
+               fromN: gp.n,
+               toN: Zp.n,
+               fromTarget: gp.target,
+               toTarget: Zp.target,
+               pixelScale: Zp.pixelScale,
+               why: Tp,
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L387-L390` → after: `L710-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L710-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L710-L714) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L387-L390)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       guarded(pp) {
+         try {
+           pp()
+         } catch (op) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", op)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L397-L401` → after: `L717-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L717-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L717-L771) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L397-L401)

```diff
-       openPet(TT) {
-         return new YT(this.current().openPet(TT))
-       }
-       openMobLineup(TT) {
-         return new YT(this.current().openMobLineup(TT))
+     }((function(pp) {
+       try {
+         if (!Qp.take(pp.why)) return;
+         const op = function(pp) {
+             var op;
+             return {
+               ...pp,
+               dpr: (0, ap.k)(),
+               displayScale: null !== (op = (0, Wp.e)()) && void 0 !== op ? op : null,
+               fullscreen: xp(),
+               iframe: (0, cp.f)(),
+               pageMs: performance.now()
+             }
+           }(pp),
+           Zp = function(pp) {
+             const {
+ ... (39 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L403-L404` → after: `L773-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L773-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L773-L780) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L403-L404)

```diff
-       client() {
-         return this.current().client
+     }), (() => {
+       var pp;
+       const op = (0, ap.I)(Tp.b.get("clientEscMenuOptions").pixelScale);
+       return {
+         n: null !== (pp = ko()) && void 0 !== pp ? pp : Mo(),
+         target: oo(),
+         pixelScale: op,
+         auto: Co()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L406-L407` → after: `L782-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L782-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L782-L788) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L406-L407)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }));
+ 
+     function xo() {
+       var pp, op, gp, Zp, Tp;
+       return {
+         fps: null !== (pp = null === (op = Fo) || void 0 === op || null === (gp = op.windows.at(-1)) || void 0 === gp ? void 0 : gp.fps) && void 0 !== pp ? pp : null,
+         targetFps: null !== (Zp = null === (Tp = Fo) || void 0 === Tp ? void 0 : Tp.lastTarget()) && void 0 !== Zp ? Zp : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L409-L410` → after: `L790-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L790-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L790-L831) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L409-L410)

```diff
-       openCharacter(TT, wT) {
-         return new GT(this.current().openCharacter(TT, wT))
+     }
+ 
+     function Qo(pp, op) {
+       null !== Fo && oo() !== wo || Yo.note(pp, op)
+     }
+ 
+     function Eo(pp) {
+       bp.j.setItem(Oo(), {
+         ...Do(),
+         ...pp,
+         gpu: yo
+       })
+     }
+     let ho = 0,
+       to = 0,
+       eo = 0,
+ ... (26 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L414` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L841) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L414)

```diff
-   37413: (TT, wT, NT) => {
+   38054: (pp, op, gp) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L416-L418` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L843) · [Before (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L416-L418)

```diff
-       c: () => dT.c,
-       f: () => xT,
-       j: () => dT.g
+       c: () => zp
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L420-L447` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L845-L846) · [Before (L420-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L420-L447)

```diff
-     var dT = NT(37422);
-     class yT {
-       constructor(TT) {
-         this.load = TT, this.loaded = null, this.loading = null
-       }
-       run(TT) {
-         return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
-           throw this.loading = null, TT
-         })), this.loading.then(TT))
-       }
-     }
-     class rT {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205) … [truncated]
-       }
-       openMob(TT) {
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(106),
+       Tp = gp(843);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L449-L450` → after: `L848-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L848-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/270.js#L848-L870) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/270.js#L449-L450)

```diff
-     function xT(TT) {
-       return dT.g.openMobLineup(TT)
+     function zp(pp, op, gp) {
+       if ("webgpu" === pp) return gp ? ((0, Zp.seedGpuVendor)(gp), {
+         vendor: gp,
+         renderer: ""
+       }) : null;
+       try {
+         const gp = function(pp, op) {
+           if ("transferControlToOffscreen" in op) return "webgl" === pp ? op.getContext("webgl2") : op.getContext("webgl");
+           return op.getContext("webgl2")
+         }(pp, op);
+         "webgl" === pp && gp && (0, Tp.G)(gp);
+         const zp = null === gp || void 0 === gp ? void 0 : gp.getExtension("WEBGL_debug_renderer_info");
+         if (gp && zp) {
+           const pp = String(gp.getParameter(zp.UNMASKED_VENDOR_WEBGL)),
+             op = String(gp.getParameter(zp.UNMASKED_RENDERER_WEBGL));
+           return (0, Zp.seedGpuVendor)(pp), (0, Tp.J)(pp, op), {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L6)

```diff
-   40121: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => dw
+   40790: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Zp,
+       f: () => Tp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L12` → after: `L9-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L9-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L88) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L12)

```diff
-     var dT = NT(78);
-     const yT = "newPlayerDeal",
-       rT = 36e5,
-       xT = [4, 12, 20, 20, 30];
-     const YT = 12 * rT;
+     const Zp = "renderer",
+       Tp = "bloxdRenderer"
+   },
+   40781: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => to,
+       Ab: () => To,
+       C: () => Po,
+       Db: () => Qo,
+       E: () => Ho,
+       Gb: () => Ro,
+       H: () => ho,
+       Ib: () => Yp,
+       Kb: () => xp,
+       L: () => Eo,
+       M: () => pg,
+ ... (64 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L15` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L91) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L15)

```diff
-       return TT - YT
+       return pp.includes("Web page caused context loss and was blocked")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L18-L20` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L94-L106) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L18-L20)

```diff
-     function oT(TT, wT, NT) {
-       const dT = GT(NT);
-       return wT >= dT && wT < NT && (null === TT.lastShownAt || TT.lastShownAt < dT)
+     function Yp() {
+       const pp = document.createElement("canvas");
+       let op = "";
+       pp.addEventListener("webglcontextcreationerror", (pp => {
+         op = pp.statusMessage
+       }));
+       try {
+         var gp, Zp;
+         null === (gp = pp.getContext("webgl")) || void 0 === gp || null === (Zp = gp.getExtension("WEBGL_lose_context")) || void 0 === Zp || Zp.loseContext()
+       } catch (Tp) {
+         return String(Tp)
+       }
+       return op
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L24-L60` → after: `L145-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L145-L154) · [Before (L24-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L24-L60)

```diff
-       const {
-         arrival: NT,
-         now: dT,
-         endsAt: yT,
-         playedOnDevice: YT
-       } = wT;
-       return !(dT >= yT || !YT) && (!(!oT(TT, dT, yT) && 0 !== TT.shownCount && null !== TT.lastShownAt) || "open" === NT && dT - TT.lastShownAt >= (GT = TT.shownCount, xT[Math.min(Math.max(GT, 1), xT.length) - 1] * rT));
-       var GT
-     }
-     var hT = NT(425),
-       mT = NT(1860),
-       WT = NT(26),
-       BT = NT(2581),
-       FT = NT(4480),
-       RT = NT(4482),
-       ST = NT(2514),
- ... (21 more removed lines; see GitHub link above)
+       return Kp.has(op) || "chrome_os" === pp && Np.has(op)
+     }
+     const oo = new Map([
+       ["1636", ["gcn-5"]],
+       ["1638", ["gcn-5"]],
+       ["164c", ["rdna-2", "gcn-5"]],
+       ["15e7", ["rdna-2", "gcn-5"]]
+     ]);
+     const go = 2,
+       Zo = new Set(["powervr_rogue"]);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L62-L128` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L156-L159) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L62-L128)

```diff
-     function sT(TT) {
-       let {
-         shownView: wT,
-         close: NT,
-         shownAt: yT
-       } = TT;
-       const {
-         t: rT
-       } = (0, ET.G)(), xT = (0, eT.R)(), {
-         purchaseUnderWay: YT,
-         notice: GT,
-         needsLogin: oT,
-         buyPack: VT
-       } = (0, qT.d)("popup", (() => {
-         NT(!1)
-       })), hT = null === xT;
- ... (51 more removed lines; see GitHub link above)
+     function To(pp, op) {
+       if ("chrome_os" !== pp) return !1;
+       const gp = op();
+       return null !== gp && Zo.has((0, Op.p)(gp.vendor, gp.renderer))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L132-L138` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L163-L172) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L132-L138)

```diff
-       let {
-         arm: wT,
-         children: NT
-       } = TT;
-       return (0, dT.useEffect)((() => {
-         (0, eT.J)(!0)
-       }), []), (0, eT.U)(wT, "popup"), NT
+       return fp.has(pp)
+     }
+ 
+     function Oo(pp, op, gp) {
+       if ("android_qualcomm" === pp && op === tp && "mobileAndroid" === gp) return "adreno6_webgl2";
+       if (!Qp.has(pp)) return null;
+       if ("android_arm" === pp && op === hp) return "bifrost_webgl2";
+       if ("chromeos_intel" === pp && "intel_gen9" !== op) return "cros_intel_webgl2";
+       const Zp = "windows_intel_low" === pp ? ep.get(op) : void 0;
+       return void 0 !== Zp ? Zp : "android_arm" === pp && op === Ep && "mobileAndroid" !== gp ? "webgpu_default" : "webgl_default"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L142-L165` → after: `L176-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L176-L181) · [Before (L142-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L142-L165)

```diff
-       let wT = null;
-       const NT = {
-         current: 1 / 0
-       };
-       let dT = () => {};
-       MT.NotificationProvider.showCustomPopup({
-         body: yT => (dT = yT, (0, zT.jsx)(aT, {
-           arm: TT.arm,
-           children: (0, zT.jsx)(sT, {
-             shownView: TT,
-             close: TT => {
-               wT ??= TT, yT()
-             },
-             shownAt: NT
-           })
-         })),
- ... (8 more removed lines; see GitHub link above)
+       return Co((() => {
+         var op, gp, Zp, Tp;
+         const Dp = null !== (op = null === (gp = pp.info) || void 0 === gp ? void 0 : gp.vendor) && void 0 !== op ? op : "";
+         return "windows" === (0, jp.getOperatingSystem)() && "" !== Dp && "intel" !== (0, jp.normaliseGpuVendor)(Dp) ? null : ((0, jp.seedGpuVendor)(Dp), (0, Sp.h)() ? "webgl_default" : Oo((0, zp.m)(), function(pp, op, gp) {
+           return gp !== hp || "" !== pp && !(0, Op.t)(pp, hp) ? (0, Op.l)(pp, op) : hp
+         }(Dp, null !== (Zp = null === (Tp = pp.info) || void 0 === Tp ? void 0 : Tp.architecture) && void 0 !== Zp ? Zp : "", (0, Op.u)()), Cp.siteUsed))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L174-L179` → after: `L186-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L186-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L186-L202) · [Before (L174-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L174-L179)

```diff
-       const wT = Date.now() + OT;
-       return new Promise((NT => {
-         const dT = () => {
-           TT() ? (0, UT.e)() || MT.NotificationProvider.hasPopup() || (0, XT.j)() || (0, eT.q)() || null !== WT.b.get("openEverythingMenuName") ? Date.now() > wT ? NT(!1) : setTimeout(dT, JT) : NT(!0) : NT(!1)
-         };
-         dT()
+       return Co((() => {
+         var op;
+         const gp = function(pp, op, gp) {
+           const Zp = op.architecture.toLowerCase(),
+             Tp = pp => "" === Zp || pp.includes(Zp);
+           if ("windows" !== pp || "amd" !== (0, jp.normaliseGpuVendor)(op.vendor) || ![...oo.values()].some(Tp)) return !1;
+           const Op = gp(),
+             Dp = null === Op ? void 0 : (0, zp.r)(Op.renderer),
+             ap = void 0 === Dp ? void 0 : oo.get(Dp);
+           return void 0 !== ap && Tp(ap)
+         }(null !== (op = (0, jp.pageOperatingSystem)()) && void 0 !== op ? op : "other", pp, (() => {
+           var pp;
+           return null !== (pp = (0, Ap.n)()) && void 0 !== pp ? pp : (0, Ap.E)()
+         }));
+         if (!gp) return null;
+         const Tp = qp.c.vega_igpu_webgpu_v1;
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L186` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/271.js#L206) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/271.js#L186)

```diff
-     function QT(TT, wT) {
+     function Bo() {
```
