# Changed — Bundle Modifications Report (Part 005 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `5 / 82` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 79. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2380-L2393` → after: `L8545-L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8545-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8545-L8578) · [Before (L2380-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2380-L2393)

```diff
-             })), () => {
-               xx = !0
-             }
-           }), [Lx, vx.gameAnalyticsId, Qx, Wx, ox]);
-           const Mx = function(xx, px) {
-               const {
-                 userContext: gx,
-                 isUserContextUpdating: Px
-               } = (0, lx.c)(), [Ux, bx] = (0, Zx.useState)("loading"), [Fx, fx] = (0, Zx.useState)(null), zx = Xg(xx);
-               return (0, Zx.useEffect)((() => {
-                 if (Px) return;
-                 let xx = !1;
-                 return bx("loading"), fx(null), (null === zx ? Ox.d.getCustomGameBaselineCcu(gx, px).then(wg) : Ox.d.getGameCcu(gx, zx, px).then(Ng)).then((px => {
-                   xx || (fx(px), bx("loaded"))
+             })(PP)
+           } : void 0
+         }), qJ && (0, SP.jsx)(If, {
+           files: FP,
+           before: RR,
+           onWrite: qP ? (PP, JP, RP) => {
+             const AP = af.current.then((async () => {
+               var AP, fP, sP, SP;
+               const GP = GA.current,
+                 lP = Tf.current[PP],
+                 wP = void 0 !== lP && (null !== (AP = GP[PP]) && void 0 !== AP ? AP : "") === hf.current[PP] ? {
+                   ...GP,
+                   [PP]: lP
+                 } : GP,
+                 IP = nA(null !== (fP = wP[PP]) && void 0 !== fP ? fP : "", JP, RP);
+               if (null === IP) return !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2395-L2452` → after: `L8580-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8580-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8580-L8590) · [Before (L2395-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2395-L2452)

```diff
-                   console.error("Failed to load studio comparison ccu", px), xx || bx("error")
-                 })), () => {
-                   xx = !0
-                 }
-               }), [Px, zx, px, gx]), {
-                 ccuStatus: Ux,
-                 ccuPoints: Fx
-               }
-             }(qx, Qx),
-             Gx = "loaded" === Cx.status ? Cx.stats : null,
-             Sx = (0, Zx.useMemo)((() => Gx ? (0, Pp.db)(Gx) : []), [Gx]),
-             ux = hx.data,
-             ix = (0, Zx.useMemo)((() => {
-               const xx = (0, Pp.Q)(Sx, yx);
-               return {
-                 plays: Ig((0, Pp.Z)(xx, "plays"), cg(ux, yx, "plays")),
- ... (42 more removed lines; see GitHub link above)
+                   console.error("World Code AI: couldn't rename a version of the code", PP)
+                 }))
+               } else {
+                 JR.current = !0;
+                 const PP = Date.now();
+                 of.current = Ns.add(EP, yP, wP, PP).then((JP => {
+                   var RP;
+                   return mJ(JP), null === (RP = JP.find((JP => JP.at === PP && JP.label === yP))) || void 0 === RP ? void 0 : RP.id
+                 })).catch((PP => {
+                   console.error("World Code AI: couldn't keep a version of the code", PP)
+                 })), AR(wP)
```

#### 81. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2454-L2467` → after: `L8592-L8650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8592-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8592-L8650) · [Before (L2454-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2454-L2467)

```diff
-             },
-             lp = "customGamePercentiles" === qx.type ? nx("studio:comparisonCustomGamePercentiles") : qx.name,
-             Ip = null === ux ? void 0 : lp;
-           let cp = Ip;
-           void 0 !== Ip && "percentiles" === (null === ux || void 0 === ux ? void 0 : ux.kind) && (cp = nx("studio:comparisonCurrentWindow", {
-             label: lp,
-             days: kp
-           }));
-           const vp = (xx, px, gx) => {
-               if (null !== px && null !== px.p50) return {
-                 label: lp,
-                 formattedValue: gx(px.p50),
-                 placement: Yg(xx, px),
-                 change: (0, Pp.J)(xx, px.p50)
+               return Of.current.includes(gP) || Of.current.push(gP), hf.current[PP] = null !== (SP = wP[PP]) && void 0 !== SP ? SP : "", Tf.current[PP] = IP, SA.current = Date.now(), !0
+             }));
+             return af.current = AP.catch((() => !1)), AP
+           } : void 0,
+           onTryIt: RR ? () => {
+             PA(QP, Math.max(0, SA.current + 600 - Date.now()))
+           } : void 0,
+           onUndo: RR && qP ? () => {
+             Ff()
+           } : void 0
+         }), "settings" === dJ && (0, SP.jsx)(XR, {
+           allowEdits: VJ,
+           onAllowEditsChange: qP ? PP => {
+             EJ(PP),
+               function(PP) {
+                 try {
+ ... (43 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2469-L2496` → after: `L8652-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8652-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8652-L8739) · [Before (L2469-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2469-L2496)

```diff
-             },
-             dp = (xx, px) => {
-               var gx, Zx;
-               return vp(null !== (gx = null === Ax || void 0 === Ax ? void 0 : Ax[xx]) && void 0 !== gx ? gx : null, null !== (Zx = null === ux || void 0 === ux ? void 0 : ux.ranking[xx]) && void 0 !== Zx ? Zx : null, px)
-             };
-           return (0, Bx.jsx)("div", {
-             className: "StudioMetricsTab AnimFadeIn",
-             children: (0, Bx.jsxs)("div", {
-               className: "StudioMetricsTabBody",
-               children: [(0, Bx.jsx)(Og, {
-                 title: nx("studio:sectionCurrentPlayers"),
-                 id: qg.currentPlayers,
-                 children: (0, Bx.jsx)("div", {
-                   className: "StudioMetricsCharts",
-                   children: (0, Bx.jsx)(ep, {
-                     title: nx("studio:chartCcu"),
- ... (12 more removed lines; see GitHub link above)
+             });
+           var ZP;
+           return void 0 === PP.logTitle && (!PP.isNotice || "assistant" !== PP.role || "" === PP.text || void 0 !== PP.retry || PP.keyNotice || PP.undoFiles || PP.failedEdits || PP.cutShort || PP.question || PP.worldCode || 0 !== PP.changes.length) ? (0, SP.jsxs)(AP.Fragment, {
+             children: [pP && (0, SP.jsx)(SS, {
+               target: PP.target,
+               isOpen: zP
+             }), (0, SP.jsxs)("div", {
+               className: sP()("WorldCodeAiEntry", `WorldCodeAiEntry-${PP.role}`, {
+                 "WorldCodeAiEntry-elsewhere": !zP,
+                 WorldCodeAiNotice: PP.isNotice,
+                 "WorldCodeAiNotice-calm": PP.isNotice && PP.isCalm,
+                 "WorldCodeAiNotice-past": PP.isNotice && void 0 !== PP.retry && (PP.id !== ss || !!iA)
+               }),
+               children: [xP && HP, LP ? null : PP.isNotice && void 0 !== PP.retry && (PP.id !== ss || iA) ? (0, SP.jsx)("p", {
+                 children: IS(PP)
+               }) : PP.keyNotice ? (0, SP.jsxs)(SP.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2498` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8741) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2498)

```diff
-                         Kx(xx)
+                         nf(PP, !0)
```

#### 84. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2500-L2502` → after: `L8743-L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8743-L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8743-L8754) · [Before (L2500-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2500-L2502)

```diff
-                       children: nx(Wg[xx])
-                     }, xx)))
-                   })
+                       children: "Forget it"
+                     }), (0, SP.jsx)("button", {
+                       className: "WorldCodeAiLinkButton",
+                       onClick: () => {
+                         nf(PP, !1)
+                       },
+                       children: "Keep it"
+                     })]
+                   })]
+                 }) : (0, SP.jsx)("span", {
+                   className: "WorldCodeAiHint",
+                   children: "forgotten" === PP.forgetStatus ? "Taken out of AI notes." : "Kept in AI notes."
```

#### 85. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2504-L2511` → after: `L8756-L8834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8756-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8756-L8834) · [Before (L2504-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2504-L2511)

```diff
-               }), null !== vx.ranks && vx.ranks.length > 0 && (0, Bx.jsxs)(Og, {
-                 title: nx("studio:sectionRanks"),
-                 id: qg.ranks,
-                 children: [(0, Bx.jsx)("div", {
-                   className: "StudioMetricsBanner",
-                   children: (0, Bx.jsx)("div", {
-                     children: nx("studio:rankingMetricsBanner", {
-                       range: fp
+               }), PP.changes.length > 0 && (0, SP.jsx)(sS, {
+                 entry: PP,
+                 defaultOpen: !PP.byItself,
+                 elsewhere: zP ? void 0 : PP.target,
+                 isOutOfDate: zP && !VA.current.has(PP.id) && PP.changes.some((PP => {
+                   var JP;
+                   return (null !== (JP = FP[PP.path]) && void 0 !== JP ? JP : "") !== PP.before
+                 })),
+                 canEdit: zP ? qP : !!jJ && (!PP.target.codeBlock || PP.target.canChangePos),
+                 request: Rs(PP.id),
+                 onApply: JP => {
+                   zP ? EA(JP ? {
+                     id: PP.id,
+                     changes: JP,
+                     isPartial: !0
+                   } : PP, As(PP.id)) : ((PP, JP) => {
+ ... (63 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2514-L2535` → after: `L8860-L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8860-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8860-L8886) · [Before (L2514-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2514-L2535)

```diff
-                 }), (0, Bx.jsx)("div", {
-                   className: "StudioMetricsGrid",
-                   children: vx.ranks.map((xx => {
-                     let {
-                       rankCategory: px,
-                       rank: gx
-                     } = xx;
-                     const Zx = function(xx, px) {
-                         return "bloxd" === xx ? px("studio:rankCategoryAllGames") : "playerSchematic" === xx ? px("studio:rankCategoryCustomGames") : (0, zx._)(xx)
-                       }(px, nx),
-                       Px = null === gx ? void 0 : Dg.b[gx];
-                     return (0, Bx.jsx)(Sg, {
-                       icon: "trophy",
-                       iconImage: Px,
-                       className: void 0 !== Px ? `StudioMetricCardTopRank StudioMetricCardTopRank${gx}` : void 0,
-                       label: Zx,
- ... (6 more removed lines; see GitHub link above)
+                 }
+               }), zP && PP.offerExport && (0, SP.jsx)("button", {
+                 className: "WorldCodeAiSecondaryButton WorldCodeAiSaveGame",
+                 onClick: () => {
+                   rA(PP.id, {
+                     offerExport: !1
+                   }), Rf("offered" === PP.status && PP.changes.length > 0)
+                 },
+                 children: "Save my game"
+               }), PP.plan && (0, SP.jsx)(yA, {
+                 steps: PP.plan,
+                 built: null !== (lP = PP.planBuilt) && void 0 !== lP ? lP : 0,
+                 done: null !== (wP = PP.planDone) && void 0 !== wP ? wP : 0,
+                 onBuild: zP && !YJ && qP ? JP => {
+                   var RP;
+                   const AP = null !== (RP = PP.plan) && void 0 !== RP ? RP : [];
+ ... (11 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2537-L2575` → after: `L8888-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8888-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8888-L8930) · [Before (L2537-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2537-L2575)

```diff
-                 })]
-               }), (0, Bx.jsx)(Og, {
-                 title: nx("studio:sectionRankingMetrics", {
-                   days: Fp
-                 }),
-                 id: qg.rankingMetrics,
-                 children: (0, Bx.jsxs)("div", {
-                   className: "StudioMetricsGrid",
-                   children: [(0, Bx.jsx)(Sg, {
-                     icon: "joystick",
-                     label: nx("studio:metricAvgDailyPlays"),
-                     value: Ax && null !== Ax.avgDailyPlays ? (0, fx.S)(Math.round(Ax.avgDailyPlays)) : "-",
-                     hoverInfo: nx("studio:metricAvgDailyPlaysInfo", {
-                       range: fp
-                     }),
-                     change: Np("avgDailyPlays"),
- ... (23 more removed lines; see GitHub link above)
+                 } : void 0
+               }), zP && PP.note && PP.noteStatus && !(PP.wentBack && "saved" === PP.noteStatus) && (0, SP.jsx)(jA, {
+                 note: PP.note,
+                 status: PP.noteStatus,
+                 isPartLeftOut: "offered" === PP.status && gR.has(PP.id),
+                 defaultOpen: !PP.byItself || "asked" === PP.noteStatus,
+                 onAnswer: JP => {
+                   bf(PP, JP)
+                 }
+               }, "asked" === PP.noteStatus ? "asked" : "jg"), !xP && HP, PP.lookups && (0, SP.jsx)(wS, {
+                 lookups: PP.lookups.lookups,
+                 defaultOpen: !PP.lookedAt,
+                 isElsewhere: !zP
+               }), zP && PP.lookups && !PP.lookedAt && (0, SP.jsx)("div", {
+                 className: "WorldCodeAiLookups",
+                 children: (0, SP.jsx)("button", {
+ ... (27 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2577-L2583` → after: `L8932-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8932-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8932-L8948) · [Before (L2577-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2577-L2583)

```diff
-               }), (0, Bx.jsxs)(Og, {
-                 title: nx("studio:sectionHistoricalMetrics"),
-                 id: qg.historicalMetrics,
-                 children: [(0, Bx.jsx)("div", {
-                   className: "StudioMetricsRangeTabs",
-                   children: Jg.map((xx => (0, Bx.jsx)(dx.S, {
-                     active: yx === xx,
+               }), PP.worldCode && (0, SP.jsx)(GS, {
+                 code: PP.worldCode.join("\n"),
+                 defaultOpen: !PP.byItself,
+                 isElsewhere: !zP,
+                 onSwitch: zP && JJ ? () => {
+                   var JP;
+                   JJ(jS(null !== (JP = PP.worldCode) && void 0 !== JP ? JP : []))
+                 } : void 0
+               }), zP && "ask" === PP.trial && PP.id > Ss && dP <= (null !== (gP = PP.trialErrors) && void 0 !== gP ? gP : 0) && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial",
+                 children: [(0, SP.jsx)("span", {
+                   children: "Did your world do what you wanted?"
+                 }), (0, SP.jsxs)("div", {
+                   className: "WorldCodeAiTrialButtons",
+                   children: [(0, SP.jsx)("button", {
+                     ref: gA,
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2585` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8950) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2585)

```diff
-                       Dx(xx)
+                       zf(PP.id, "worked")
```

#### 90. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2587-L2597` → after: `L8952-L8954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8952-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8952-L8954) · [Before (L2587-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2587-L2597)

```diff
-                     children: nx("studio:lastNDays", {
-                       days: xx
-                     })
-                   }, xx)))
-                 }), "error" === Cx.status && (0, Bx.jsxs)("div", {
-                   className: "StudioMetricsChartsError",
-                   children: [(0, Bx.jsx)(Yx.b, {
-                     name: "face-dizzy"
-                   }), (0, Bx.jsx)("div", {
-                     children: Cx.message
-                   }), (0, Bx.jsx)(dx.g, {
+                     children: "Yes"
+                   }), (0, SP.jsx)("button", {
+                     className: "WorldCodeAiSecondaryButton",
```

#### 91. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2599` → after: `L8956-L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8956-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8956-L8957) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2599)

```diff
-                       Vx((xx => xx + 1))
+                       var JP;
+                       zf(PP.id, "notQuite"), sR("It didn't work because "), null === (JP = AA.current) || void 0 === JP || JP.focus()
```

#### 92. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2601-L2643` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8959) · [Before (L2601-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2601-L2643)

```diff
-                     children: nx("general:tryAgain")
-                   })]
-                 }), (0, Bx.jsxs)("div", {
-                   className: "StudioMetricsCharts",
-                   children: [(0, Bx.jsx)(ep, {
-                     title: nx("studio:metricTotalPlays"),
-                     hoverInfo: nx("studio:chartPlaysInfo"),
-                     anchorId: qg.totalPlays,
-                     status: Zp,
-                     points: ix.plays,
-                     interval: "1d",
-                     colour: gp.plays,
-                     formatValue: fx.S,
-                     markers: pp,
-                     seriesLabel: vx.name,
-                     comparisonLabel: Ip
- ... (27 more removed lines; see GitHub link above)
+                     children: "Not quite"
```

#### 93. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2646-L2653` → after: `L8962-L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8962-L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8962-L8982) · [Before (L2646-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2646-L2653)

```diff
-               }), (0, Bx.jsxs)(Og, {
-                 title: nx("studio:sectionSessionDropoff"),
-                 id: qg.sessionDropoff,
-                 children: [(0, Bx.jsx)("div", {
-                   className: "StudioMetricsBanner",
-                   children: (0, Bx.jsx)("div", {
-                     children: nx("studio:sessionDropoffBanner", {
-                       range: zp
+               }), zP && "worked" === PP.trial && PP.id > Ss && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial",
+                 children: [(0, SP.jsx)("span", {
+                   children: "Nice! What next?"
+                 }), (0, SP.jsx)(Ms, {
+                   requests: Qs,
+                   onPick: PP => {
+                     FA(PP, void 0, {
+                       asked: null
+                     })
+                   }
+                 })]
+               }), zP && "notQuite" === PP.trial && PP.id > Ss && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial WorldCodeAiTrial-wrong",
+                 children: [(0, SP.jsx)("span", {
+                   children: "What went wrong? Pick one, or say it in your own words below."
+ ... (5 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2656-L2693` → after: `L8992-L9033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8992-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8992-L9033) · [Before (L2656-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2656-L2693)

```diff
-                 }), (0, Bx.jsxs)("div", {
-                   className: "StudioMetricsGrid",
-                   children: [(0, Bx.jsx)(Sg, {
-                     icon: "door-open",
-                     label: nx("studio:metricStayedSessions", {
-                       minutes: Pp.m
-                     }),
-                     value: null === sp ? "-" : (0, Pp.t)(sp),
-                     hoverInfo: nx("studio:metricStayedSessionsInfo", {
-                       minutes: Pp.m,
-                       range: zp
-                     }),
-                     comparison: vp(sp, null !== (kx = null === Rx || void 0 === Rx ? void 0 : Rx.percentStayedSessions) && void 0 !== kx ? kx : null, Pp.t),
-                     isPlaceholder: null === sp
-                   }), (0, Bx.jsx)(Sg, {
-                     icon: "hourglass",
- ... (22 more removed lines; see GitHub link above)
+                 }
+               }), "assistant" === PP.role && "object" === typeof PP.answeredBy && 0 === PP.changes.length && !PP.worldCode && !PP.cutShort && PP.id === ss && !YJ && (0, WP.m)(PP.text) && (0, SP.jsx)(Ms, {
+                 requests: Bs,
+                 onPick: () => {
+                   FA("You said what you'd change but made no change. Make it now, with the code in full.", "Make the change", {
+                     asked: null
+                   })
+                 }
+               }), PP.keyNotice && void 0 !== PP.retry && PP.id === ss && !YJ && (0, SP.jsx)(ZR, {
+                 ...Ls(PP.id, PP.retry, PP.keyNotice)
+               }), void 0 !== PP.retry && !PP.keyNotice && PP.id === ss && !YJ && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiRetry",
+                 children: [PP.needsSafetyCheck && (0, SP.jsx)("button", {
+                   ...yR.e,
+                   className: "WorldCodeAiSecondaryButton",
+                   onClick: () => {
+ ... (26 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2695-L2696` → after: `L9035-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9035-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9035-L9036) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2695-L2696)

```diff
-                 }), (0, Bx.jsx)("div", {
-                   className: "StudioMetricsCharts",
+                 }), PP.chatGpt && (0, SP.jsx)("div", {
+                   className: "WorldCodeAiRetryChatGpt",
```

#### 96. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2698-L2709` → after: `L9038-L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9038-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9038-L9072) · [Before (L2698-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2698-L2709)

```diff
-                     title: nx("studio:chartSessionDropoff"),
-                     hoverInfo: nx("studio:chartSessionDropoffInfo", {
-                       range: zp
-                     }),
-                     anchorId: qg.playersStillPlaying,
-                     status: Up,
-                     curve: Ex,
-                     headerActions: wp,
-                     seriesLabel: vx.name,
-                     comparisonCurve: null !== (cx = null === ux || void 0 === ux ? void 0 : ux.dropoffCurve) && void 0 !== cx ? cx : null,
-                     comparisonLabel: Ip,
-                     onMinuteClick: null !== Tx && void 0 !== Tx ? Tx : void 0
+                     paste: PP.chatGpt,
+                     onChange: JP => {
+                       rA(PP.id, (PP => {
+                         let {
+                           chatGpt: RP
+                         } = PP;
+                         return {
+                           chatGpt: RP && JP(RP)
+                         }
+                       }))
+                     },
+                     request: () => {
+                       var JP;
+                       return {
+                         request: null !== (JP = PP.retry) && void 0 !== JP ? JP : "",
+                         files: GA.current,
+ ... (19 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2713-L2766` → after: `L9076-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9076-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9076-L9124) · [Before (L2713-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2713-L2766)

```diff
-             })
-           })
-         }
-         const ig = "_bloxd",
-           rg = {
-             eventsPerPlayerPerMinute: 20,
-             positionsPerPlayerPerMinute: 120,
-             maxEventTypeLength: 64,
-             maxEventValueLength: 128,
-             maxGameCategoryIdLength: 128,
-             maxGameCategories: 20,
-             maxEventTypesPerCategory: 20,
-             maxEventValuesPerType: 50,
-             maxGameDistinctPositions: 1e5,
-             maxRoomDistinctPositions: 2e4
-           };
- ... (38 more removed lines; see GitHub link above)
+             })]
+           }, PP.id) : (0, SP.jsxs)(AP.Fragment, {
+             children: [pP && (0, SP.jsx)(SS, {
+               target: PP.target,
+               isOpen: zP
+             }), PP.lookups && (0, SP.jsx)(wS, {
+               lookups: PP.lookups.lookups,
+               words: PP.text,
+               defaultOpen: !PP.lookedAt,
+               isElsewhere: !zP
+             }), !PP.lookups && (0, SP.jsx)(GP, {
+               title: null !== (ZP = PP.logTitle) && void 0 !== ZP ? ZP : PP.isCalm ? "Update" : "Problem",
+               summary: void 0 === PP.logTitle ? PP.text : void 0,
+               isCalm: PP.isCalm || "user" === PP.role,
+               isElsewhere: !zP,
+               children: (0, SP.jsx)("p", {
+ ... (33 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2768-L2809` → after: `L9126-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9126-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9126-L9155) · [Before (L2768-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2768-L2809)

```diff
-             })),
-             Ux = Object.keys(xx),
-             bx = [...new Set(Object.values(xx).flatMap((xx => Object.keys(xx))))].filter((xx => xx !== gx)),
-             Fx = Object.fromEntries(Object.entries(xx).map((xx => {
-               let [gx, Zx] = xx;
-               return [gx, Object.fromEntries(Object.entries(Zx).map((xx => {
-                 let [gx, Zx] = xx;
-                 const Px = Object.entries(Zx).sort(((xx, px) => {
-                   let [gx] = xx, [Zx] = px;
-                   return gx.localeCompare(Zx)
-                 }));
-                 return [gx, {
-                   labels: Px.map((xx => {
-                     let [px] = xx;
-                     return px
-                   })),
- ... (26 more removed lines; see GitHub link above)
+             }, PP)))]
+           }), (0, SP.jsxs)("p", {
+             className: "WorldCodeAiPrivacy",
+             children: [ps ? CJ ? `Bloxd's safety check first makes sure your request is about your game, then it goes with your code to ${ps.model.name} with your key.` : `Your request goes with your code to ${ps.model.name} with your key, without Bloxd's safety check.` : Hs ? "d … [truncated]
+           }), !ps && (0, SP.jsxs)("p", {
+             className: "WorldCodeAiPrivacy",
+             children: ["Want a stronger AI?", " ", (0, SP.jsx)("button", {
+               className: "WorldCodeAiKeyLearnMore",
+               onClick: zs,
+               children: "Add your own API key"
+             })]
+           })]
+         }), !os && YJ && (0, SP.jsx)("div", {
+           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
+           children: (0, SP.jsxs)("div", {
+             className: "WorldCodeAiBusy",
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2811-L2813` → after: `L9157-L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9157-L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9157-L9178) · [Before (L2811-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2811-L2813)

```diff
-             })).catch((xx => {
-               console.error(Px, xx), px || bx({
-                 status: "error"
+             }), (0, SP.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiStop",
+               onClick: TS,
+               children: "Stop"
+             })]
+           })
+         }), !os && !YJ && ER && (0, SP.jsx)("div", {
+           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
+           children: (0, SP.jsxs)("div", {
+             className: "WorldCodeAiBusy",
+             role: "status",
+             children: [(0, SP.jsx)("span", {
+               className: "WorldCodeAiSpinner"
+             }), (0, SP.jsx)("span", {
+               className: "WorldCodeAiBusyText",
+               children: (0, SP.jsx)(GP, {
+ ... (6 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2815-L2857` → after: `L9180-L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9180-L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9180-L9290) · [Before (L2815-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2815-L2857)

```diff
-             })), () => {
-               px = !0
-             }
-           }), [gx, ...px]), Ux
-         }
- 
-         function Ag() {
-           for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-           return px.some((xx => "error" === xx.status)) ? "error" : px.some((xx => "loading" === xx.status)) ? "loading" : "ready"
-         }
-         const xZ = .8;
- 
-         function pZ(xx, px) {
-           return xx > px ? "reached" : xx >= px * xZ ? "near" : null
-         }
- 
- ... (27 more removed lines; see GitHub link above)
+             }), (0, SP.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiStop",
+               onClick: Zf,
+               children: "Stop"
+             })]
+           })
+         }), !os && MA.map(((PP, JP) => {
+           var RP, AP;
+           return (0, SP.jsxs)("div", {
+             className: "WorldCodeAiEntry WorldCodeAiEntry-user WorldCodeAiQueued",
+             children: [(0, SP.jsx)("p", {
+               children: null !== (RP = PP.shown) && void 0 !== RP ? RP : PP.text
+             }), (0, SP.jsxs)("span", {
+               className: "WorldCodeAiQueuedNote",
+               children: [PP.id === QA ? "Pick Bot.xd to send it" : null !== (AP = Fs[JP]) && void 0 !== AP ? AP : "In line", (0, SP.jsx)("button", {
+                 className: "WorldCodeAiLinkButton",
+ ... (95 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2859-L2863` → after: `L9292-L9328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9292-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9292-L9328) · [Before (L2859-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2859-L2863)

```diff
-               gx = gZ(gx, pZ(px.size, rg.maxGameCategories));
-               for (const Px of px.values()) gx = gZ(gx, pZ(Px, rg.maxEventTypesPerCategory));
-               return {
-                 events: gx,
-                 positions: pZ(xx.distinctPositions, rg.maxGameDistinctPositions)
+             }), (0, SP.jsx)(gP.j, {
+               className: "WorldCodeAiSend",
+               ariaLabel: "Send",
+               disabled: "" === fR.trim() || !!YJ && SR.length >= 3,
+               onClick: qA,
+               children: (0, SP.jsx)(vP.b, {
+                 name: "arrow-up"
+               })
+             })]
+           })
+         })
+       }), (0, SP.jsx)(QR, {
+         step: "aiModelChip",
+         children: (0, SP.jsx)("div", {
+           className: sP()("WorldCodeAiLimit", YJ && "WorldCodeAiLimit-busy"),
+           children: (0, SP.jsx)(tR, {
+ ... (21 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2865-L2891` → after: `L9330-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9330-L9331) · [Before (L2865-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2865-L2891)

```diff
-             }(fx.data),
-             kx = [{
-               key: "events",
-               level: zx.events
-             }, {
-               key: "positions",
-               level: zx.positions
-             }].filter((xx => {
-               let {
-                 level: px
-               } = xx;
-               return null !== px
-             }));
-           return (0, Bx.jsx)(Bx.Fragment, {
-             children: kx.map((xx => {
-               let {
- ... (11 more removed lines; see GitHub link above)
+               return null
+             })()
```

#### 103. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2893-L2930` → after: `L9333-L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9333-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9333-L9467) · [Before (L2893-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2893-L2930)

```diff
-         }
-         const PZ = "All Game Categories",
-           UZ = 120,
-           bZ = 200,
-           FZ = 500;
- 
-         function fZ(xx) {
-           return JSON.stringify([xx.game_category_id, xx.event_type, xx.event_value])
-         }
- 
-         function zZ(xx, px) {
-           const gx = new Map,
-             Zx = new Map;
-           xx.forEach((xx => {
-             gx.set(xx, 0), Zx.set(xx, [])
-           })), px.forEach((xx => {
- ... (22 more removed lines; see GitHub link above)
+         })
+       })]
+     });
+     return (0, SP.jsx)(QR, {
+       step: ks,
+       onPrevious: "aiPanel" === ks ? UP : void 0,
+       children: hS
+     })
+   })),
+   LS = xS
+ }, 57527: (PP, JP, RP) => {
+   RP.d(JP, {
+     e: () => wP,
+     g: () => IP
+   });
+   var AP = RP(1826),
+ ... (119 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2932-L2946` → after: `L9469-L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9469-L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9469-L9495) · [Before (L2932-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2932-L2946)

```diff
-           return px = Math.imul(px ^ px >>> 16, 2246822507) ^ Math.imul(gx ^ gx >>> 13, 3266489909), gx = Math.imul(gx ^ gx >>> 16, 2246822507) ^ Math.imul(px ^ px >>> 13, 3266489909), (4294967296 * (2097151 & gx) + (px >>> 0)).toString(36)
-         }
-         var sZ = gx(1648),
-           aZ = gx(5872),
-           wZ = gx(1754),
-           NZ = gx(5164),
-           lZ = gx(8506),
-           IZ = gx(8513);
- 
-         function cZ(xx) {
-           return fZ(xx)
-         }
- 
-         function vZ(xx, px) {
-           return cZ(xx) === cZ(px)
+         }),
+         disableExitButton: !0,
+         middleScreenPopupContainerClassName: lP.b
+       })))
+     };
+     pP((() => sP.showCustomPopup({
+       body: sP => (0, wP.jsx)(SP, {
+         kind: PP,
+         typedGems: fP,
+         onGetHyperRank: () => {
+           sP(), vP("superRank")
+         },
+         onNotEnoughGems: IP,
+         onUseBotXd: () => {
+           sP(), AP.T.unpick(), null === JP || void 0 === JP || JP()
+         },
+ ... (11 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2948-L2954` → after: `L9497-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9497-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9497-L9771) · [Before (L2948-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2948-L2954)

```diff
- 
-         function dZ(xx) {
-           return {
-             game_category_id: xx.game_category_id,
-             event_type: xx.event_type,
-             event_value: xx.event_value
-           }
+       }),
+       middleScreenPopupContainerClassName: lP.b
+     })))
+   }
+ 
+   function LP() {
+     return null !== zP && (zP.tearDownNotification(), zP = null, !0)
+   }
+ 
+   function HP() {
+     xP("topUp", void 0).catch((PP => {
+       console.warn("AI Helper: the top-up popup couldn't be opened", PP)
+     }))
+   }
+   async function ZP(PP) {
+     if (yP) return !0;
+ ... (259 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2956-L2958` → after: `L9773-L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9773-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9773-L9827) · [Before (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2956-L2958)

```diff
- 
-         function YZ(xx) {
-           return "" === xx.event_value ? xx.event_type : `${xx.event_type}: ${xx.event_value}`
+         return JP
+       }
+     },
+     LP = ["simple", "qwenXml"];
+ 
+   function HP(PP) {
+     return "deepseek" === PP ? "simple" : PP
+   }
+ 
+   function ZP(PP) {
+     const JP = HP(PP),
+       RP = LP.filter((PP => PP !== JP));
+     return [xP[JP], ...PP === JP ? [] : [xP[PP]], ...RP.map((PP => xP[PP])), lP, IP]
+   }
+ }, 43917: (PP, JP, RP) => {
+   RP.d(JP, {
+ ... (39 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2960-L2963` → after: `L9829-L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9829-L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L9829-L10046) · [Before (L2960-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2960-L2963)

```diff
- 
-         function qZ(xx) {
-           var px;
-           return null !== (px = xx.alias) && void 0 !== px ? px : YZ(xx)
+         lP = wP + 1
+       }
+       fP.push(...sP.values()), sP = GP
+     }
+     return fP.push(...sP.values()), fP.sort(((PP, JP) => PP.z0 - JP.z0 || PP.x0 - JP.x0)).map((PP => `x${SP(PP.x0,PP.x1)} z${SP(PP.z0,PP.z1)} ${PP.name}`))
+   }
+ 
+   function lP(PP, JP, RP, fP) {
+     let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP;
+     const lP = [PP[0] + JP - 1, PP[1] + JP - 1, PP[2] + JP - 1],
+       wP = null !== fP && fP.every(((JP, RP) => Math.floor(JP) >= PP[RP] && Math.floor(JP) <= lP[RP])),
+       IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+     null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
+     const gP = [];
+     for (let AP = PP[1]; AP <= lP[1]; AP++) {
+       const fP = GP(PP, JP, AP, RP).join("; "),
+ ... (202 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2965-L2967` → after: `L10048-L10248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10048-L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10048-L10248) · [Before (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2965-L2967)

```diff
- 
-         function hZ(xx, px) {
-           return null === zZ(xx, px)
+         sP.forEach(AP)
+       };
+     return AP(JP), RP
+   }
+ 
+   function TP(PP, JP, RP, AP) {
+     const fP = JP.trim().includes("\n") ? null : nP(JP),
+       sP = RP.trim().includes("\n") ? null : nP(RP);
+     if (null === fP || null === sP || 0 === fP.length || fP.length !== sP.length) return null;
+     const SP = fP.flatMap(((PP, JP) => {
+         const RP = sP[JP];
+         return PP.text === RP.text ? [] : [{
+           at: JP,
+           token: PP,
+           into: RP
+         }]
+ ... (185 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2970-L2980` → after: `L10310-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10310-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10310-L10455) · [Before (L2970-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2970-L2980)

```diff
-             name: {
-               fontSize: 12,
-               fontWeight: 700
-             },
-             detail: {
-               fontSize: 11,
-               fontWeight: 400
-             },
-             value: {
-               fontSize: 11,
-               fontWeight: 400
+           ...PP,
+           question: AP
+         };
+         if (!/^[[{]/.test(AP)) return fP;
+         try {
+           const JP = JSON.parse(AP),
+             RP = Array.isArray(JP) ? JP[0] : JP;
+           if ("string" === typeof RP) {
+             const AP = Array.isArray(JP) ? JP.slice(1).filter((PP => "string" === typeof PP)) : [];
+             return {
+               ...PP,
+               question: RP,
+               ...AP.length > 0 && void 0 === PP.choices ? {
+                 choices: AP.join("\n")
+               } : {}
+             }
+ ... (130 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2983-L3026` → after: `L10458-L10611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10458-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10458-L10611) · [Before (L2983-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2983-L3026)

```diff
-           oZ = 3,
-           LZ = 10,
-           TZ = 8,
-           CZ = 64,
-           HZ = 200,
-           BZ = 11,
-           eZ = 700,
-           XZ = 6,
-           yZ = 18,
-           DZ = 3,
-           JZ = 2,
-           QZ = 14,
-           KZ = 3,
-           WZ = 8,
-           tZ = 2 * KZ + 2,
-           OZ = 8,
- ... (28 more removed lines; see GitHub link above)
+           RP = ZP ? {
+             ...JP,
+             call: ZP
+           } : JP;
+         OP.add(oP(RP)), qP(RP)
+       },
+       kP = [],
+       qP = PP => {
+         const JP = oP(PP);
+         kP.length < QP && !kP.some((PP => oP(PP) === JP)) && kP.push(PP)
+       },
+       CP = [],
+       MP = [],
+       bP = [],
+       EP = new Map,
+       RJ = new Map,
+ ... (138 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3028-L3058` → after: `L10613-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10613-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10613-L10631) · [Before (L3028-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3028-L3058)

```diff
-               return Zx.push(Px), Zx
-             }(xx, HZ, (xx => gx(xx, Zx, Px))).map((xx => ({
-               text: xx,
-               kind: px
-             })))
-           };
-           return [...Zx(qZ(xx), "name"), ...void 0 === xx.alias ? [] : Zx(YZ(xx), "detail"), ..."" === xx.game_category_id ? [] : Zx(xx.game_category_id, "detail"), {
-             text: px,
-             kind: "value"
-           }]
-         }
- 
-         function iZ(xx) {
-           if (0 === xx.length) return 0;
-           return xx.reduce(((xx, px) => xx + px), 0) + tZ * (xx.length - 1)
-         }
- ... (15 more removed lines; see GitHub link above)
+             }
+           } else nP(JP.name, void 0 === GP ? null : YP(GP), "missingArgs")
+         } else if ("replace_function" === JP.name || "insert_code" === JP.name) {
+           var kJ, qJ, eJ;
+           const PP = void 0 === GP ? null : YP(GP),
+             RP = "replace_function" === JP.name ? JP.args.name : JP.args.after,
+             AP = void 0 === RP ? void 0 : (0, IP.d)(RP),
+             fP = null === PP ? "" : null !== (kJ = zP[PP]) && void 0 !== kJ ? kJ : "",
+             sP = void 0 === HP ? "" : GJ(HP),
+             SP = null === PP ? void 0 : zJ.get(PP),
+             lP = "replace_function" === JP.name && void 0 !== SP && void 0 !== AP && fJ.test(AP) && (0, cP.s)(SP.prefab.code).has(AP),
+             wP = null === PP || void 0 === HP || void 0 === RP ? null : lP ? null !== (qJ = null === (eJ = (0, cP.h)(fP, sP, {
+               owner: "extra",
+               runsLast: !0
+             })) || void 0 === eJ ? void 0 : eJ.text) && void 0 !== qJ ? qJ : null : "replace_function" === JP.name ? (0, IP.p)(fP, RP, sP) : (0, IP.h)(fP, RP, sP);
+           null === PP || null === wP ? nP(JP.name, PP, (0, XP.g)(JP) ? "brokenCode" : "missingArgs") : uP(sP, fP) ? nP(JP.name, PP, "placeholder") : "replace_function" === JP.name && mP(PP) && (0, IP.r)(fP, null !== RP && void 0 !== RP ? RP : "", sP) ? (nP(JP.name, PP, "unread",  … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3060-L3118` → after: `L10633-L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10633-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10633-L10644) · [Before (L3060-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3060-L3118)

```diff
-           const Zx = function() {
-               const xx = document.createElement("canvas").getContext("2d"),
-                 px = getComputedStyle(document.body).fontFamily;
-               return (gx, Zx, Px) => null === xx ? gx.length * Zx * .65 : (xx.font = `${Px} ${Zx}px ${px}`, xx.measureText(gx).width)
-             }(),
-             Px = new Map;
-           xx.nodes.forEach((xx => {
-             const px = cZ(xx);
-             Px.has(px) && console.warn(`StudioEventGraph got two nodes for ${px}; drawing the last`), Px.set(px, xx)
-           }));
-           const Ux = [];
-           xx.edges.forEach((xx => {
-             const px = cZ(xx.from),
-               gx = cZ(xx.to);
-             Px.has(px) && Px.has(gx) ? px === gx ? console.warn(`StudioEventGraph got an edge from ${px} to itself, which it cannot draw`) : Ux.push({
-               edge: xx,
- ... (43 more removed lines; see GitHub link above)
+           const PP = !0 === (null === (dJ = hP._meta) || void 0 === dJ ? void 0 : dJ.appliesAtOnce) ? null !== lP && void 0 !== lP ? lP : SP : void 0 === GP ? null : YP(GP),
+             RP = null === PP ? "" : null !== (KJ = zP[PP]) && void 0 !== KJ ? KJ : "",
+             fP = (0, XP.g)(JP) && void 0 !== vP,
+             sP = fP ? (0, LP.j)(RP, vP) : null,
+             wP = null === sP && void 0 !== vP && vP.includes("\\n") ? (0, LP.j)(RP, (0, XP.r)(vP)) : null,
+             gP = null !== sP && void 0 !== sP ? sP : wP,
+             jP = null !== wP ? (0, XP.r)(null !== xP && void 0 !== xP ? xP : "") : null !== xP && void 0 !== xP ? xP : "",
+             yP = null !== wP && void 0 !== vP ? (0, XP.r)(vP) : null !== vP && void 0 !== vP ? vP : "",
+             HP = null === gP || void 0 === vP ? jP : (0, LP.t)(RP.slice(gP.from, gP.to), (0, LP.p)(RP, gP, yP, jP), (0, LP.n)(RP.slice(gP.to)));
+           if (null === PP || null === gP) nP(JP.name, PP, fP ? "noMatch" : "missingArgs", {
+             closest: fP ? (0, LP.h)(RP, vP) : null,
+             functions: WP(PP) ? (0, IP.s)(RP) : []
```

#### 113. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3120-L3137` → after: `L10646-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10646-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10646-L10650) · [Before (L3120-L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3120-L3137)

```diff
-           const Nx = [];
-           Px.forEach(((xx, px) => {
-             const gx = uZ(xx, xx.valueText, Zx),
-               Px = Math.max(...gx.map((xx => {
-                 let {
-                   text: px,
-                   kind: gx
-                 } = xx;
-                 return Zx(px, nZ[gx].fontSize, nZ[gx].fontWeight)
-               }))),
-               Ux = gx.reduce(((xx, px) => {
-                 let {
-                   kind: gx
-                 } = px;
-                 return xx + nZ[gx].fontSize
-               }), 0) + (gx.length - 1) * oZ;
- ... (2 more removed lines; see GitHub link above)
+           else if (uP(HP, RP.slice(gP.from, gP.to))) nP(JP.name, PP, "placeholder");
+           else {
+             var BJ;
+             const fP = WP(PP) ? (0, IP.m)(RP, gP.from, gP.to, null !== vP && void 0 !== vP ? vP : "", jP) : null,
+               sP = hJ.slice(AP + 1).every((PP => {
```

#### 114. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3139-L3140` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10652) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3139-L3140)

```diff
-                   text: px,
-                   kind: gx
+                   args: JP
```

#### 115. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3142-L3265` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10654) · [Before (L3142-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3142-L3265)

```diff
-                 const {
-                   fontSize: Zx
-                 } = nZ[gx], Px = bx + Zx / 2;
-                 return bx += Zx + oZ, {
-                   text: px,
-                   kind: gx,
-                   offsetY: Px
-                 }
-               })),
-               fx = iZ(ax(kx(px))),
-               zx = iZ(ax(sx(px))),
-               lx = {
-                 key: px,
-                 node: xx,
-                 textLines: Fx,
-                 centreX: 0,
- ... (108 more removed lines; see GitHub link above)
+                 return void 0 === JP.search
```

#### 116. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3267-L3294` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10656) · [Before (L3267-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3267-L3294)

```diff
-               const Nx = sx.centreX - sx.width / 2,
-                 Ix = Lx[px];
-               return wx.push({
-                 x1: sx.centreX - nx(sx.centreX) - WZ,
-                 x2: Nx - WZ + .5,
-                 y: Ix
-               }), {
-                 edge: bx,
-                 fromKey: fx,
-                 toKey: zx,
-                 strokeWidth: Fx[px],
-                 runs: wx,
-                 tipX: Nx,
-                 tipY: Ix,
-                 labelText: lx[px],
-                 labelCentreX: null !== (gx = ax.x) && void 0 !== gx ? gx : 0,
- ... (12 more removed lines; see GitHub link above)
+             zP[PP] = null !== (BJ = null !== fP && void 0 !== fP ? fP : sP ? TP(RP, yP, jP, gP) : null) && void 0 !== BJ ? BJ : RP.slice(0, gP.from) + HP + RP.slice(gP.to), pP.add(PP), sJ(PP, JP.args.why, HP)
```

#### 117. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3297-L3432` → after: `L10659-L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10659-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10659-L10694) · [Before (L3297-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3297-L3432)

```diff
-         const jZ = {
-           name: "StudioEventGraphNodeName",
-           detail: "StudioEventGraphNodeDetail",
-           value: "StudioEventGraphNodeValue"
-         };
- 
-         function RZ(xx) {
-           let {
-             layout: px,
-             view: gx,
-             hover: Zx,
-             edgeDraftFromKey: Px,
-             draftPath: Ux,
-             draftTarget: Fx,
-             isDraftTargetValid: fx,
-             onItemPointerEnter: zx,
- ... (120 more removed lines; see GitHub link above)
+         DP = DP.replace(JP.source, "")
+       }
+     }
+     if (ZP = void 0, DP = xP((0, XP.n)(DP), hJ.length > 0), 0 === hJ.length) {
+       var QJ, CJ;
+       const JP = [...PP.matchAll(JJ)],
+         RP = 1 === JP.length ? JP[0][1] : null,
+         AP = null !== (QJ = null !== lP && void 0 !== lP ? lP : SP) && void 0 !== QJ ? QJ : "index.js",
+         fP = null !== (CJ = zP[AP]) && void 0 !== CJ ? CJ : "";
+       if (null !== RP && ZJ(null, RP)) TJ(RP), DP = DP.replace(JP[0][0], "");
+       else if (null !== RP && SJ.test(RP) && !uP(RP, fP) && ! function(PP, JP) {
+           const RP = PJ(JP);
+           return RP.length >= 10 && 2 * (0, LP.d)(PJ(PP), RP) < RP.length
+         }(RP, fP)) {
+         const PP = dP(lJ(RP));
+         WP(AP) && DJ(AP, PP, void 0) || (zP[AP] = PP, pP.add(AP)), DP = DP.replace(JP[0][0], "")
+ ... (20 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3434-L3447` → after: `L10696-L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10696-L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10696-L10864) · [Before (L3434-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3434-L3447)

```diff
- 
-         function AZ(xx) {
-           let {
-             isFullscreen: px,
-             onClick: gx
-           } = xx;
-           const {
-             t: Zx
-           } = (0, Nx.D)();
-           return (0, wZ.j)() ? (0, Bx.jsx)(sp, {
-             icon: px ? "compress" : "expand",
-             label: Zx(px ? "Exit Fullscreen" : "Fullscreen"),
-             onClick: gx
-           }) : null
+       }
+       bP.push(...JP.renames)
+     }
+     for (const AP of yJ) {
+       const PP = AP.problems.length > 0 ? ` Kept as it was: ${AP.problems.join("; ")}.` : "",
+         JP = AP.fixed.length > 0 ? ` Names changed to real ones: ${AP.fixed.join(", ")}.` : "";
+       DP += `\n\nThis uses the ready-made ${AP.title}.${JP}${PP}${AP.setup?` ${AP.setup}`:""}`
+     }
+     for (const {
+         from: AP,
+         to: fP
+       }
+       of bP) DP += `\n\nI renamed \`${AP}\` to \`${fP}\`, the name World Code calls.`;
+     const bJ = [];
+     for (const AP of pP) {
+       var VJ;
+ ... (153 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3449-L3451` → after: `L10866-L11011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR10866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L10866-L11011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L10866-L11011) · [Before (L3449-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3449-L3451)

```diff
- 
-         function xP(xx, px, gx) {
-           return xx + (px - xx) * gx
+         fP().forEachChild(sP, (PP => {
+           AP(PP, !1)
+         }))
+       };
+     for (const fP of JP.statements) AP(fP, !0);
+     return {
+       functions: RP,
+       hasErrors: gP(JP)
+     }
+   }
+ 
+   function vP(PP) {
+     return jP(PP).functions
+   }
+ 
+   function yP(PP) {
+ ... (130 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3453-L3539` → after: `L11013-L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR11013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L11013-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L11013-L11985) · [Before (L3453-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3453-L3539)

```diff
- 
-         function pP(xx, px, gx) {
-           const Zx = px.nodes.map((px => {
-               var Zx;
-               const Px = null !== (Zx = xx.nodesByKey.get(px.key)) && void 0 !== Zx ? Zx : px;
-               return {
-                 ...px,
-                 centreX: xP(Px.centreX, px.centreX, gx),
-                 centreY: xP(Px.centreY, px.centreY, gx),
-                 width: xP(Px.width, px.width, gx),
-                 height: xP(Px.height, px.height, gx)
-               }
-             })),
-             Px = xx => JSON.stringify([xx.fromKey, xx.toKey]),
-             Ux = new Map(xx.edges.map((xx => [Px(xx), xx]))),
-             bx = px.edges.map((Zx => {
- ... (71 more removed lines; see GitHub link above)
+       }
+     }
+     return AP ? {
+       ...AP,
+       isOnly: !0
+     } : null
+   }
+ 
+   function lP(PP, JP) {
+     var RP;
+     if ("" === JP.trim()) return null;
+     const lP = AP(PP),
+       wP = function(PP) {
+         return PP.split("\n").map((PP => PP.trim())).filter(((PP, JP, RP) => "" !== PP || JP > 0 && JP < RP.length - 1))
+       }(JP),
+       IP = GP(lP, wP, (PP => PP.trim()));
+ ... (957 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3542-L3553` → after: `L11999-L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L11999-L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L11999-L12007) · [Before (L3542-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3542-L3553)

```diff
-         const gP = 12,
-           ZP = 4,
-           PP = 500;
- 
-         function UP(xx, px, gx, Zx, Px) {
-           const Ux = Math.min(ZP, Math.max(Px, xx.scale * px)),
-             bx = Ux / xx.scale;
-           return {
-             x: gx - (gx - xx.x) * bx,
-             y: Zx - (Zx - xx.y) * bx,
-             scale: Ux
-           }
+       }
+       const lP = fP().isVariableStatement(RP) ? RP.declarationList.declarations.flatMap((PP => yP(PP.name))) : [];
+       if (zP(RP)) {
+         return {
+           kind: "config",
+           names: ["CONFIG", ...lP.filter((PP => "CONFIG" !== PP))],
+           from: sP,
+           to: RP.getEnd(),
+           node: RP
```

#### 122. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3555-L3559` → after: `L12009-L12160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12009-L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12009-L12160) · [Before (L3555-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3555-L3559)

```diff
- 
-         function bP(xx, px) {
-           return {
-             x: (xx.x - px.x) / px.scale,
-             y: (xx.y - px.y) / px.scale
+       }
+       if (fP().isVariableStatement(RP)) return {
+         kind: "variable",
+         names: lP,
+         from: sP,
+         to: RP.getEnd(),
+         node: RP
+       };
+       if (fP().isClassDeclaration(RP) && RP.name) return {
+         kind: "function",
+         names: [RP.name.text],
+         from: sP,
+         to: RP.getEnd(),
+         node: RP
+       };
+       const wP = null === (AP = vP(RP)) || void 0 === AP ? void 0 : AP.name.text;
+ ... (136 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3561-L3580` → after: `L12162-L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12162-L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12162-L12173) · [Before (L3561-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3561-L3580)

```diff
-         }
- 
-         function FP(xx, px) {
-           const [gx, Px] = (0, Zx.useState)(null), [Ux, bx] = (0, Zx.useState)(null), [Fx, fx] = (0, Zx.useState)(1), zx = (0, Zx.useRef)(null), kx = (0, Zx.useRef)({
-             layout: null,
-             view: null
-           });
-           (0, Zx.useLayoutEffect)((() => {
-             const px = kx.current,
-               gx = zx.current;
-             if (zx.current = null, null === px.layout || null === px.view || null === xx || ! function(xx, px) {
-                 return px.nodes.some((px => xx.nodesByKey.has(px.key)))
-               }(px.layout, xx)) return Px(null), void bx(null);
-             const Zx = null === gx ? void 0 : px.layout.nodesByKey.get(gx),
-               Ux = null === gx ? void 0 : xx.nodesByKey.get(gx);
-             let Fx = px.view;
- ... (4 more removed lines; see GitHub link above)
+           return RP
+         }(vP, AP),
+         sP = PP => {
+           if (!fP().isFunctionLike(PP) && ! function(PP, JP, RP) {
+               if (!fP().isIfStatement(PP) || !fP().isReturnStatement(PP.thenStatement) || !PP.thenStatement.expression) return !1;
+               const AP = PP.thenStatement.expression;
+               return fP().isIdentifier(AP) && JP.has(AP.text) && PP.expression.getText(RP).startsWith(`${AP.text} `)
+             }(PP, RP, JP)) {
+             if (fP().isReturnStatement(PP) && !PP.expression) yP.push({
+               from: PP.getStart(JP),
+               to: PP.getEnd(),
+               text: `return ${YP}`
```

#### 124. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3582-L3624` → after: `L12175-L12181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12175-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12175-L12181) · [Before (L3582-L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3582-L3624)

```diff
-             const sx = px.layout,
-               ax = xx.nodes.length === sx.nodes.length && xx.nodes.every((xx => sx.nodesByKey.has(xx.key)));
-             Px((xx => null === xx && null === gx && ax ? null : Fx)), bx({
-               from: px.layout,
-               fromView: px.view,
-               startMs: performance.now()
-             }), fx(0)
-           }), [xx]), (0, Zx.useEffect)((() => {
-             if (null === Ux) return;
-             let xx = 0;
-             const px = () => {
-               const gx = (performance.now() - Ux.startMs) / PP;
-               gx >= 1 ? bx(null) : (fx(gx), xx = requestAnimationFrame(px))
-             };
-             return xx = requestAnimationFrame(px), () => {
-               cancelAnimationFrame(xx)
- ... (27 more removed lines; see GitHub link above)
+             else if (fP().isReturnStatement(PP) && PP.expression) {
+               const AP = WP(PP.expression, RP);
+               AP && yP.push({
+                 from: AP.getStart(JP),
+                 to: AP.getEnd(),
+                 text: `${AP.text} !== undefined ? ${AP.text} : ${YP}`
+               })
```

#### 125. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3626-L3639` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12183) · [Before (L3626-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3626-L3639)

```diff
-           })), {
-             view: ax,
-             minScale: wx,
-             isFitted: null === gx,
-             drawnLayout: Ix,
-             drawnView: cx,
-             moveView: Px,
-             fitView: () => {
-               Px(null)
-             },
-             zoomAboutCentre: xx => {
-               null !== ax && Px(UP(ax, xx, px.width / 2, px.height / 2, wx))
-             },
-             editAnchorKey: zx
+             fP().forEachChild(PP, sP)
```

#### 126. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3641-L3645` → after: `L12185-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12185-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12185-L12272) · [Before (L3641-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3641-L3645)

```diff
-         }
-         const fP = .002,
-           zP = 4;
- 
-         function kP(xx) {
+         };
+       vP.statements.forEach(sP);
+       const SP = vP.statements[vP.statements.length - 1];
+       if (!SP || !fP().isReturnStatement(SP) && !fP().isThrowStatement(SP)) {
+         const RP = vP.getEnd() - 1,
+           AP = SP ? HP(PP, SP.getStart(JP)) : `${PP.slice(LP(PP,jP.getStart(JP)),jP.getStart(JP)).replace(/\S.*$/,"")}\t`,
+           fP = PP.slice(LP(PP, RP), RP),
+           sP = /^\s*$/.test(fP) ? `${AP}return ${YP}\n${fP}` : `\n${AP}return ${YP}\n`;
+         yP.push({
+           from: /^\s*$/.test(fP) ? LP(PP, RP) : RP,
+           to: RP,
+           text: sP
+         })
+       }
+     }
+     const oP = fP().isBlock(vP) ? [...vP.statements] : [],
+ ... (72 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3647-L3692` → after: `L12274-L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12274-L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12274-L12321) · [Before (L3647-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3647-L3692)

```diff
-           let {
-             layout: gx,
-             viewState: Px,
-             svgElement: Ux,
-             isEditing: bx,
-             onAddEdge: Fx,
-             onRemoveEdge: fx,
-             onRemoveNode: zx
-           } = xx;
-           const {
-             view: kx,
-             minScale: sx,
-             drawnLayout: ax,
-             drawnView: wx,
-             moveView: Nx,
-             editAnchorKey: lx
- ... (30 more removed lines; see GitHub link above)
+           const RP = "config" === PP.kind ? zP(PP.node) : null;
+           return (null !== (JP = null === RP || void 0 === RP ? void 0 : RP.properties) && void 0 !== JP ? JP : []).flatMap((PP => {
+             const JP = xP(PP);
+             return null === JP ? [] : [JP]
+           }))
+         }))
+       }
+     }
+     const IP = wP(PP),
+       jP = wP(JP);
+     if (IP.hasErrors || jP.hasErrors) return null;
+     const vP = pP(PP, IP.file),
+       yP = pP(JP, jP.file),
+       HP = new Set(vP.flatMap((PP => PP.names))),
+       iP = new Set(HP),
+       WP = [],
+ ... (32 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3694-L3711` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12323) · [Before (L3694-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3694-L3711)

```diff
-             },
-             yx = null === ax || null === Yx ? null : function(xx, px, gx) {
-               var Zx;
-               return null !== (Zx = xx.nodes.find((xx => Math.abs(px - xx.centreX) <= xx.width / 2 && Math.abs(gx - xx.centreY) <= xx.height / 2))) && void 0 !== Zx ? Zx : null
-             }(ax, Yx.toX, Yx.toY),
-             Dx = null !== yx && yx.key !== (null === Yx || void 0 === Yx ? void 0 : Yx.fromKey) ? yx : null,
-             Jx = null !== gx && null !== Yx && null !== Dx && function(xx, px, gx) {
-               return px !== gx && (!xx.edges.some((xx => xx.fromKey === px && xx.toKey === gx)) && !hZ(xx.nodes.map((xx => xx.key)), [...xx.edges, {
-                 fromKey: px,
-                 toKey: gx
-               }]))
-             }(gx, Yx.fromKey, Dx.key);
-           let Qx = null;
-           const Kx = null === Yx || null === ax || void 0 === ax ? void 0 : ax.nodesByKey.get(Yx.fromKey);
-           if (null !== Yx && void 0 !== Kx) {
-             const xx = Kx.centreX + Kx.width / 2,
- ... (2 more removed lines; see GitHub link above)
+             } else gP.push(ZP(AP, LP, sP)), IP.push(PP)
```

#### 129. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3713-L3728` → after: `L12325-L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12325-L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12325-L12327) · [Before (L3713-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3713-L3728)

```diff
-           const Wx = (xx, px) => {
-             var Zx, Px;
-             hx.current.delete(xx.pointerId);
-             const Ux = (null === (Zx = ox.current) || void 0 === Zx ? void 0 : Zx.pointerId) === xx.pointerId ? null === gx || void 0 === gx ? void 0 : gx.nodesByKey.get(ox.current.key) : void 0;
-             if ((null === (Px = ox.current) || void 0 === Px ? void 0 : Px.pointerId) === xx.pointerId && (ox.current = null), px && void 0 !== Ux && null !== gx && (lx.current = function(xx, px) {
-                 var gx;
-                 const Zx = xx.edges.find((xx => xx.toKey === px));
-                 if (void 0 !== Zx) return Zx.fromKey;
-                 const Px = xx.edges.find((xx => xx.fromKey === px));
-                 return null !== (gx = null === Px || void 0 === Px ? void 0 : Px.toKey) && void 0 !== gx ? gx : null
-               }(gx, Ux.key), null === zx || void 0 === zx || zx(dZ(Ux.node))), null !== Yx && Yx.pointerId === xx.pointerId) {
-               const xx = null === gx || void 0 === gx ? void 0 : gx.nodesByKey.get(Yx.fromKey);
-               return px && Jx && void 0 !== xx && null !== Dx && (lx.current = xx.key, null === Fx || void 0 === Fx || Fx(dZ(xx.node), dZ(Dx.node))), void qx(null)
-             }
-             const bx = nx.current;
-             null !== bx && bx.pointerId === xx.pointerId && (nx.current = null, px && (lx.current = cZ(bx.from), null === fx || void 0 === fx || fx(dZ(bx.from), dZ(bx.to)))), 0 === hx.current.size && dx(!1)
+           if (0 === gP.length) return {
+             edits: wP,
+             settings: IP
```

#### 130. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3730-L3819` → after: `L12329-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12329-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12329-L12342) · [Before (L3730-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3730-L3819)

```diff
-           return {
-             hover: Ix,
-             isPanning: vx,
-             edgeDraftFromKey: null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.fromKey) && void 0 !== px ? px : null,
-             draftTarget: Dx,
-             isDraftTargetValid: Jx,
-             draftPath: Qx,
-             canAddEdges: Lx,
-             canRemoveEdges: Tx,
-             canRemoveNodes: Cx,
-             cancelGesture: Hx,
-             onItemPointerEnter: xx => {
-               vx || cx(xx)
-             },
-             onItemPointerLeave: () => {
-               cx(null)
- ... (74 more removed lines; see GitHub link above)
+           const vP = RP.getEnd() - 1,
+             yP = RP.properties[RP.properties.length - 1];
+           if (!PP.slice(RP.getStart(JP), vP).includes("\n")) {
+             const PP = RP.properties.map((PP => {
+               const RP = jP.get(PP);
+               return fP().isPropertyAssignment(PP) && void 0 !== RP ? `\t${PP.name.getText(JP)}: ${RP},` : `\t${PP.getText(JP)},`
+             }));
+             return {
+               edits: [{
+                 from: RP.getStart(JP),
+                 to: RP.getEnd(),
+                 text: `{\n${[...PP,...gP].join("\n")}\n}`
+               }],
+               settings: IP
```

#### 131. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3822-L3858` → after: `L12345-L12355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12345-L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12345-L12355) · [Before (L3822-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3822-L3858)

```diff
-         }
-         const sP = 1.4;
- 
-         function aP(xx) {
-           let {
-             title: px,
-             hoverInfo: gx,
-             status: Px,
-             graph: Ux,
-             headerActions: Fx,
-             filters: fx,
-             onAddEdge: zx,
-             onRemoveEdge: kx,
-             onRemoveNode: sx,
-             emptyMessage: ax,
-             emptyEditingMessage: wx = ax,
- ... (21 more removed lines; see GitHub link above)
+           const zP = void 0 !== yP && !RP.properties.hasTrailingComma,
+             pP = LP(PP, vP),
+             HP = PP.slice(pP, vP);
+           if ("" === HP.trim()) return zP && wP.push({
+             from: yP.getEnd(),
+             to: yP.getEnd(),
+             text: ","
+           }), wP.push({
+             from: pP,
+             to: pP,
+             text: `${gP.join("\n")}\n`
```

#### 132. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3860-L3999` → after: `L12357-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12357-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12357-L12407) · [Before (L3860-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L3860-L3999)

```diff
-             hover: Ox,
-             isPanning: Vx
-           } = tx;
-           (0, Zx.useLayoutEffect)((() => {
-             yx(null)
-           }), [qx]), (0, Zx.useEffect)((() => {
-             if (null === hx) return;
-             const xx = new ResizeObserver((xx => {
-               const px = xx[0].contentRect;
-               Cx({
-                 width: px.width,
-                 height: px.height
-               })
-             }));
-             return xx.observe(hx), () => {
-               xx.disconnect()
- ... (124 more removed lines; see GitHub link above)
+             edits: wP,
+             settings: IP
+           };
+           const nP = pP + HP.trimEnd().length,
+             DP = zP && yP.getEnd() === nP;
+           return zP && !DP && wP.push({
+             from: yP.getEnd(),
+             to: yP.getEnd(),
+             text: ","
+           }), wP.push({
+             from: nP,
+             to: vP,
+             text: `${DP?",":""}\n${gP.join("\n")}\n`
+           }), {
+             edits: wP,
+             settings: IP
+ ... (35 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4001-L4003` → after: `L12409-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L12409-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L12409-L14900) · [Before (L4001-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4001-L4003)

```diff
-         const wP = {
-           nodes: [],
-           edges: []
+         if (!SP && !0 !== RP.chainCallbacks) {
+           iP.has(JP) || (kP(AP, fP), rP.push(JP), iP.add(JP));
+           continue
+         }
+         const lP = `${TP(sP)}${DP(JP)}`,
+           yP = gP(wP.node);
+         if (null === yP || void 0 === yP || !yP.nameNode) continue;
+         if (!iP.has(lP)) {
+           const PP = yP.nameNode.getStart(jP.file) - wP.from,
+             JP = yP.nameNode.getEnd() - wP.from;
+           kP(AP.slice(0, PP) + lP + AP.slice(JP), fP), rP.push(lP), iP.add(lP)
+         }
+         const zP = aP(yP.pg).map(((PP, JP) => null !== PP && void 0 !== PP ? PP : `arg${JP}`));
+         if (!SP) {
+           const PP = `${lP}(${zP.join(", ")})`,
+             RP = `${TP(sP)}Result`;
+ ... (2476 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4005-L4021` → after: `L14902-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L14902-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L14902-L14934) · [Before (L4005-L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4005-L4021)

```diff
- 
-         function NP(xx, px) {
-           return xx.nodes.length < UZ && !lP(px) && !xx.nodes.some((xx => vZ(xx, px)))
-         }
- 
-         function lP(xx) {
-           return [xx.game_category_id, xx.event_type, xx.event_value].some((xx => xx.length > FZ))
-         }
- 
-         function IP(xx, px) {
-           let gx = xx;
-           return px.forEach((xx => {
-             NP(gx, xx) && (gx = {
-               ...gx,
-               nodes: [...gx.nodes, xx]
-             })
- ... (1 more removed lines; see GitHub link above)
+       for (const GP of [...SP].reverse()) {
+         var zP;
+         const PP = null !== (zP = gP(GP)) && void 0 !== zP ? zP : "",
+           JP = AP(RP, PP),
+           fP = null === JP ? yP(GP) : void 0;
+         if (fP) {
+           const JP = fP.named ? `item: ${JSON.stringify(fP.item)}` : `item: ${JSON.stringify(fP.item)}, name: ${JSON.stringify(PP)}`;
+           IP.unshift(`"${PP}" isn't an item, so it is a ${fP.item}${fP.named?"":` named "${PP}"`}`), wP = `${wP.slice(0,fP.property.getStart()-lP)}${JP}${wP.slice(fP.property.getEnd()-lP)}`
+         } else null === JP ? jP.unshift(`"${PP}"`) : JP !== PP && (IP.unshift(`"${PP}" is "${JP}"`), wP = `${wP.slice(0,GP.getStart()-lP)}${JSON.stringify(JP)}${wP.slice(GP.getEnd()-lP)}`)
+       }
+       if (jP.length > 0) return {
+         problem: `${jP.join(", ")} ${1===jP.length?"item"===RP?"isn't an":"isn't a":"aren't"} ${RP} name${1===jP.length?"":"s"}, so ${PP.key} kept ${PP.value}`
+       };
+       return {
+         value: wP,
+         ...IP.length > 0 ? {
+ ... (17 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4023-L4025` → after: `L14936-L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L14936-L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L14936-L14992) · [Before (L4023-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4023-L4025)

```diff
- 
-         function cP(xx) {
-           return xx.nodes.filter((px => !xx.edges.some((xx => vZ(xx.from, px) || vZ(xx.to, px)))))
+       }
+     }
+     return {
+       value: fP.getText()
+     }
+   }
+   const zP = AP,
+     pP = new Map([
+       ["parkour", "parkour, obbies and races to a finish"],
+       ["pvp", "fighting other players: arenas, kills, last one standing"],
+       ["teams", "teams against each other"],
+       ["survival", "surviving mobs, zombies and waves"],
+       ["tag", "tag, infection, hide and seek: one side chases the other"],
+       ["economy", "coins, shops, upgrades and saved progress"],
+       ["rounds", "lobbies, countdowns and rounds that start and end"],
+       ["building", "building and changing blocks"],
+ ... (41 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4027-L4028` → after: `L14994-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR14994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L14994-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L14994-L15018) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4027-L4028)

```diff
- 
-         function vP(xx) {
+       };
+     for (const fP of PP) AP(fP);
+     return JP
+   }
+   const DP = 200,
+     TP = 60,
+     hP = 4;
+ 
+   function aP(PP, JP) {
+     const RP = PP => PP.replace(/\s+/g, ""),
+       AP = new RegExp(`function ${JP.name}\\s*\\([^)]*\\)\\s*\\{`).exec(PP);
+     return !!AP && RP(JP.code).includes(RP(PP.slice(AP.index, AP.index + DP)).slice(0, TP))
+   }
+ 
+   function YP(PP) {
+     let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set;
+ ... (9 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4030-L4032` → after: `L15020-L15086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15020-L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15020-L15086) · [Before (L4030-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4030-L4032)

```diff
-           return {
-             ...xx,
-             nodes: xx.nodes.filter((xx => !px.includes(xx)))
+           return null !== fP && !JP.has(AP) && (!PP.has(AP) || aP(RP, fP))
+         }));
+       let GP = !1;
+       for (const JP of nP(SP)) {
+         const lP = (0, sP.h)(RP, JP.code, {
+           owner: JP.group,
+           chainCallbacks: !0
+         });
+         lP && lP.text !== RP && (RP = lP.text, GP = !0, PP.has(JP.name) || AP.push(...fP.c.filter((PP => PP.group === JP.group && SP.includes(PP.name))).map((PP => PP.name))))
+       }
+       if (!GP) break
+     }
+     return {
+       text: RP,
+       added: [...new Set(AP)]
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4035-L4047` → after: `L15092-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15092-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15092-L15213) · [Before (L4035-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4035-L4047)

```diff
- 
-         function dP(xx) {
-           if ("object" !== typeof xx || null === xx) return null;
-           const {
-             game_category_id: px,
-             event_type: gx,
-             event_value: Zx
-           } = xx;
-           return "string" !== typeof px || "string" !== typeof gx || "string" !== typeof Zx ? null : {
-             game_category_id: px,
-             event_type: gx,
-             event_value: Zx
-           }
+         return {
+           values: AP,
+           problems: fP,
+           fixed: sP
+         }
+       }({
+         ...JP,
+         settings: [...JP.settings, ...fP]
+       }, RP, AP),
+       GP = fP.filter((PP => SP.values.has(PP.key))),
+       lP = (0, sP.h)(PP, ZP({
+         ...JP,
+         settings: [...JP.settings, ...GP]
+       }, SP.values), {
+         owner: JP.name,
+         overrides: new Set(SP.values.keys()),
+ ... (106 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4049-L4059` → after: `L15215-L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15215-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15215-L15711) · [Before (L4049-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4049-L4059)

```diff
- 
-         function YP(xx, px) {
-           const gx = xx => ({
-             shape: null,
-             error: xx
-           });
-           let Zx;
-           try {
-             Zx = JSON.parse(xx)
-           } catch {
-             return gx(px("This file isn't an event flow layout: it isn't valid JSON."))
+       })),
+       lP = new Set(GP.flatMap((PP => {
+         let {
+           own: JP
+         } = PP;
+         return JP.flatMap(IP)
+       })));
+     for (const {
+         text: SP,
+         found: IP,
+         own: jP
+       }
+       of GP) {
+       for (const sP of (0, AP.s)(SP)) JP.has(sP) ? RP.add(sP) : fP.add(sP);
+       const PP = [...jP, ...IP.filter((PP => "playerCommand" !== PP.name && lP.has(PP.name))).map((PP => SP.slice(PP.from, PP.to)))],
+         GP = PP.length > 0 || !/\bplayerCommand\b/.test(SP) ? PP : [SP];
+ ... (481 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4061-L4079` → after: `L15713-L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15713-L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15713-L15740) · [Before (L4061-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4061-L4079)

```diff
-           const {
-             nodes: Px,
-             edges: Ux
-           } = "object" === typeof Zx && null !== Zx ? Zx : {};
-           if (!Array.isArray(Px) || !Array.isArray(Ux)) return gx(px("This file isn't an event flow layout: it has no events or arrows."));
-           const bx = [],
-             Fx = new Set;
-           for (const kx of Px) {
-             const xx = dP(kx);
-             if (null === xx) return gx(px("This file isn't an event flow layout: an event is missing its category, type or value."));
-             if (lP(xx)) return gx(px("studioEventFlow:importNameTooLong"));
-             const Zx = kx.alias;
-             if (void 0 !== Zx && "string" !== typeof Zx) return gx(px("This file isn't an event flow layout: an event's alias isn't text."));
-             const Px = cZ(xx);
-             if (Fx.has(Px)) return gx(px("This file isn't an event flow layout: it holds the same event twice."));
-             Fx.add(Px), bx.push("string" === typeof Zx ? {
- ... (3 more removed lines; see GitHub link above)
+         },
+         required: ["path", "content"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "edit_file",
+       title: "Change part of a file",
+       description: "Changes one part of a file: the lines in search become the lines in replace",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4081-L4100` → after: `L15742-L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15742-L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15742-L15769) · [Before (L4081-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4081-L4100)

```diff
-           const fx = [],
-             zx = [];
-           for (const kx of Ux) {
-             const {
-               from: xx,
-               to: Zx
-             } = "object" === typeof kx && null !== kx ? kx : {}, Px = dP(xx), Ux = dP(Zx);
-             if (null === Px || null === Ux) return gx(px("This file isn't an event flow layout: an arrow is missing its start or end."));
-             const bx = cZ(Px),
-               sx = cZ(Ux);
-             if (!Fx.has(bx) || !Fx.has(sx)) return gx(px("This file isn't an event flow layout: an arrow leads to or from an event that isn't in it."));
-             if (bx === sx) return gx(px("This file isn't an event flow layout: an arrow leads from an event to itself."));
-             if (zx.some((xx => xx.fromKey === bx && xx.toKey === sx))) return gx(px("This file isn't an event flow layout: it holds the same arrow twice."));
-             fx.push({
-               from: Px,
-               to: Ux
- ... (4 more removed lines; see GitHub link above)
+         },
+         required: ["path", "search", "replace"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !1,
+         openWorldHint: !1
+       }
+     }, {
+       name: "replace_function",
+       title: "Replace a function",
+       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4102-L4110` → after: `L15771-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15771-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15771-L15798) · [Before (L4102-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4102-L4110)

```diff
-           return bx.length > UZ || fx.length > bZ ? gx(px("studioEventFlow:importTooLarge", {
-             maxNodes: UZ,
-             maxEdges: bZ
-           })) : hZ(Array.from(Fx), zx) ? gx(px("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
-             shape: {
-               nodes: bx,
-               edges: fx
-             },
-             error: null
+         },
+         required: ["path", "name", "code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "insert_code",
+       title: "Add new code",
+       description: "Adds new code to a file without changing any code already there",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4112-L4139` → after: `L15800-L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15800-L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15800-L15847) · [Before (L4112-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4112-L4139)

```diff
-         }
-         const qP = {
-           sketchError: .02,
-           minPlayers: 10,
-           minDominance: .85,
-           minLeadDeviations: 3,
-           maxTieShare: .5,
-           minWeight: .05,
-           minShareOfStrongest: .1,
-           minSharedSuccessorShare: .8,
-           nextNameMinDominance: .6,
-           nextNameMinLeadDeviations: 1,
-           similarNameMinDominance: .75,
-           similarNameMinLeadDeviations: 2
-         };
- 
- ... (12 more removed lines; see GitHub link above)
+         },
+         required: ["path", "after", "code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !1,
+         openWorldHint: !1
+       }
+     }, {
+       name: "use_prefab",
+       title: "Use a ready-made game",
+       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (32 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4141-L4225` → after: `L15849-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15849-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15849-L15872) · [Before (L4141-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4141-L4225)

```diff
-           const bx = (px, gx) => Math.min(LP(xx.before, px, gx), Ux[px][gx]),
-             Fx = Px.map((xx => xx >= gx.minPlayers)),
-             fx = (xx, px) => {
-               const Zx = Ux[xx][px],
-                 Px = Math.max(0, Zx - bx(px, xx)),
-                 Fx = Math.max(0, Zx - bx(xx, px)),
-                 fx = Math.max(0, bx(xx, px) + bx(px, xx) - Zx);
-               return Px + Fx < gx.minPlayers || fx > gx.maxTieShare * Math.max(Zx, 1) ? null : {
-                 pairPlayers: Zx,
-                 strictlyBefore: Px,
-                 strictlyAfter: Fx
-               }
-             },
-             zx = (xx, gx) => {
-               const Zx = px[xx],
-                 Px = px[gx];
- ... (69 more removed lines; see GitHub link above)
+         },
+         required: ["code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "edit_code_in_place",
+       title: "Change my code now",
+       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (8 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4227-L4238` → after: `L15874-L15910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15874-L15910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15874-L15910) · [Before (L4227-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4227-L4238)

```diff
-         }
- 
-         function oP(xx, px) {
-           return "next" === xx ? {
-             minDominance: px.nextNameMinDominance,
-             minLeadDeviations: px.nextNameMinLeadDeviations
-           } : "similar" === xx ? {
-             minDominance: px.similarNameMinDominance,
-             minLeadDeviations: px.similarNameMinLeadDeviations
-           } : {
-             minDominance: px.minDominance,
-             minLeadDeviations: px.minLeadDeviations
+         },
+         required: ["search", "replace"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !1,
+         openWorldHint: !1
+       },
+       _meta: {
+         appliesAtOnce: !0
+       }
+     }, {
+       name: "export_game",
+       title: "Save my game",
+       description: "Saves the world and its code as the creator's custom game, by sending //export in chat. Only this call saves: an answer that says it saved without it saves nothing",
+ ... (21 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4240-L4255` → after: `L15912-L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15912-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15912-L15938) · [Before (L4240-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4240-L4255)

```diff
-         }
- 
-         function LP(xx, px, gx) {
-           var Zx, Px;
-           return Math.max(0, null !== (Zx = null === (Px = xx[px]) || void 0 === Px ? void 0 : Px[gx]) && void 0 !== Zx ? Zx : 0)
-         }
- 
-         function TP(xx, px, gx) {
-           const Zx = new Set([px]),
-             Px = [px];
-           for (; Px.length > 0;) {
-             const px = Px.pop();
-             if (px === gx) return !0;
-             xx[px].forEach((xx => {
-               Zx.has(xx) || (Zx.add(xx), Px.push(xx))
-             }))
+         },
+         required: []
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "ask_creator",
+       title: "Ask you a question",
+       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (11 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4257-L4293` → after: `L15940-L15958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15940-L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15940-L15958) · [Before (L4257-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4257-L4293)

```diff
-           return !1
-         }
- 
-         function CP(xx, px, gx) {
-           const Zx = xx.map(((px, gx) => function(xx, px) {
-               const gx = new Set,
-                 Zx = [px];
-               for (; Zx.length > 0;) xx[Zx.pop()].forEach((xx => {
-                 gx.has(xx) || (gx.add(xx), Zx.push(xx))
-               }));
-               return gx
-             }(xx, gx))),
-             Px = xx.map((xx => {
-               const px = Array.from(xx);
-               return new Set(px.filter((xx => !px.some((px => px !== xx && Zx[px].has(xx))))))
-             }));
- ... (21 more removed lines; see GitHub link above)
+         },
+         required: ["question", "choices"]
+       },
+       annotations: {
+         readOnlyHint: !0,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "plan",
+       title: "Plan a big request in steps",
+       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4295-L4333` → after: `L15960-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR15960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L15960-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L15960-L15978) · [Before (L4295-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4295-L4333)

```diff
-           return null === Ux ? null : Ux.arrow
-         }
- 
-         function HP(xx, px, gx) {
-           const Zx = px.nodes.map(dZ),
-             Px = px.edges.map((xx => ({
-               from: dZ(xx.from),
-               to: dZ(xx.to)
-             }))),
-             Ux = Zx.map(fZ),
-             bx = function(xx, px) {
-               const gx = new Map;
-               xx.forEach((xx => {
-                 gx.set(xx, [])
-               })), px.forEach((xx => {
-                 var px;
- ... (23 more removed lines; see GitHub link above)
+         },
+         required: ["steps"]
+       },
+       annotations: {
+         readOnlyHint: !0,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "remember",
+       title: "Remember something about your game",
+       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4336-L4358` → after: `L16240-L16626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16240-L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16240-L16626) · [Before (L4336-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4336-L4358)

```diff
- 
-         function BP(xx, px) {
-           const gx = new Map;
-           return px.nodes.forEach((px => {
-             const Zx = xx.resultKeys[px.nodeIndex];
-             void 0 !== Zx && gx.set(Zx, {
-               playerCount: px.playerCount,
-               relativeError: px.relativeError,
-               medianFirstPlaytimeMs: px.medianFirstPlaytimeMs,
-               incomingEdges: new Map(px.incomingEdges.map((px => [xx.nodeKeys[px.fromNodeIndex], {
-                 playerCount: px.playerCount,
-                 relativeError: px.relativeError,
-                 medianDeltaMs: px.medianDeltaMs
-               }])))
-             })
-           })), gx
- ... (7 more removed lines; see GitHub link above)
+       }(RP.args)) return;
+     const AP = null === (JP = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(RP.args)) || void 0 === JP ? void 0 : JP[1];
+     return {
+       name: RP.name || "write_file",
+       path: AP
+     }
+   }
+   const zP = 1e4,
+     pP = 3e5,
+     xP = 16e3;
+   async function LP(PP, JP, RP, AP) {
+     if ("custom" !== PP && !(0, sP.g)(JP)) throw new Error(`AI key request to an unknown host for ${PP}`);
+     const fP = await fetch(JP, {
+       ...RP,
+       credentials: "omit",
+       referrerPolicy: "no-referrer",
+ ... (371 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4361-L4375` → after: `L16652-L16668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16652-L16668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16652-L16668) · [Before (L4361-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4361-L4375)

```diff
- 
-         function XP(xx, px, gx) {
-           const Zx = new Map;
-           return xx.nodeKeys.forEach(((Px, Ux) => {
-             const bx = px.get(xx.resultKeys[Ux]);
-             if (void 0 !== bx) return void Zx.set(Px, {
-               ...bx,
-               isStale: !1
-             });
-             const Fx = gx.get(Px);
-             void 0 !== Fx && Zx.set(Px, {
-               ...Fx,
-               isStale: !0
-             })
-           })), Zx
+     }
+   }
+   class lP {
+     constructor(PP, JP, RP) {
+       this.provider = PP, this.baseUrl = JP, this.key = RP
+     }
+     async check(PP) {
+       return (0, sP.C)(sP.n, PP, (async PP => {
+         var JP;
+         const RP = await (0, sP.r)(this.provider, `${this.baseUrl}/models`, {
+           headers: this.headers()
+         }, PP);
+         return {
+           models: (null !== (JP = (await RP.json()).data) && void 0 !== JP ? JP : []).map((PP => ({
+             id: PP.id,
+             name: PP.name
+ ... (1 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4377-L4382` → after: `L16670-L16700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16670-L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16670-L16700) · [Before (L4377-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4377-L4382)

```diff
- 
-         function yP(xx) {
-           const px = new Set(xx.nodes.map((xx => xx.game_category_id)));
-           return xx => {
-             const gx = YZ(xx);
-             return px.size > 1 ? `${xx.game_category_id} / ${gx}` : gx
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       return (0, sP.C)(sP.k, RP.signal, (async AP => {
+         var SP;
+         const lP = await (0, sP.r)(this.provider, `${this.baseUrl}/chat/completions`, {
+           method: "POST",
+           headers: this.headers(),
+           body: JSON.stringify({
+             model: PP,
+             messages: JP,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: sP.u,
+             stream: !0,
+             ...GP("openai", RP)
+           })
+ ... (15 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4385-L4391` → after: `L16756-L16799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16756-L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16756-L16799) · [Before (L4385-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4385-L4391)

```diff
- 
-         function DP(xx, px) {
-           const gx = xx => {
-             const gx = px.get(fZ(xx));
-             return void 0 === gx || gx.isStale ? null : gx
-           };
-           return xx.edges.map((xx => {
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = JP.filter((PP => "system" === PP.role)).map((PP => PP.content)).join("\n\n"),
+         SP = (0, sP.i)(JP).map((PP => ({
+           role: PP.role,
+           content: PP.content
+         })));
+       return (0, sP.C)(sP.k, RP.signal, (async JP => {
+         var lP;
+         const wP = await (0, sP.r)("anthropic", `${this.baseUrl}/messages`, {
+           method: "POST",
+           headers: this.headers(),
+           body: JSON.stringify({
+             model: PP,
+ ... (28 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4393-L4422` → after: `L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16801) · [Before (L4393-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4393-L4422)

```diff
-             return {
-               edge: xx,
-               fromCounts: gx(xx.from),
-               edgeCounts: null !== (px = null === (Zx = gx(xx.to)) || void 0 === Zx ? void 0 : Zx.incomingEdges.get(fZ(xx.from))) && void 0 !== px ? px : null
-             }
-           }))
-         }
-         const JP = 300;
- 
-         function QP(xx, px) {
-           return "" === xx ? px("general:default") : xx === ig ? px("studioBloxdCategory:label") : xx
-         }
-         const KP = {
-           gameCategory: null,
-           eventType: null,
-           eventValue: null
- ... (14 more removed lines; see GitHub link above)
+             jP ||= "refusal" === (null === (TP = SP.delta) || void 0 === TP ? void 0 : TP.stop_reason), vP ||= "max_tokens" === (null === (hP = SP.delta) || void 0 === hP ? void 0 : hP.stop_reason)
```

#### 154. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4424-L4429` → after: `L16803-L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16803-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16803-L16844) · [Before (L4424-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4424-L4429)

```diff
-         }
- 
-         function tP(xx, px) {
-           return null === xx ? [] : Object.keys(xx).sort().map((xx => ({
-             value: xx,
-             label: px(xx)
+           null === (fP = RP.onProgress) || void 0 === fP || fP.call(RP, {
+             model: PP,
+             answer: IP,
+             isCalling: yP.size > 0
+           })
+         }));
+         const zP = [...yP.values()];
+         return (0, sP.h)(PP, {
+           answer: IP,
+           reasoning: gP,
+           uwP: jP,
+           isCutShort: vP,
+           nativeCalls: zP
+         }, RP.callFormat, RP.continueFrom)
+       }))
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4432-L4465` → after: `L16847-L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16847-L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16847-L16896) · [Before (L4432-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4432-L4465)

```diff
- 
-         function OP(xx, px, gx, Zx) {
-           var Px;
-           const Ux = xx.find((xx => xx.value === px));
-           return void 0 !== Ux ? Ux : gx && null !== px ? {
-             value: px,
-             label: Zx(px)
-           } : null !== (Px = xx[0]) && void 0 !== Px ? Px : null
-         }
- 
-         function VP(xx) {
-           var px, gx;
-           let {
-             events: Px,
-             picks: Ux,
-             onPicksChange: bx,
- ... (18 more removed lines; see GitHub link above)
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = JP.filter((PP => "system" === PP.role)).map((PP => ({
+           text: PP.content
+         }))),
+         SP = (0, sP.i)(JP).map((PP => ({
+           role: "assistant" === PP.role ? "model" : "user",
+           parts: [{
+             text: PP.content
+           }]
+         })));
+       return (0, sP.C)(sP.k, RP.signal, (async JP => {
+         var lP;
+         const wP = await (0, sP.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(PP)}:streamGenerateContent?alt=sse`, {
+ ... (34 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4468-L4552` → after: `L16899-L16902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16899-L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16899-L16902) · [Before (L4468-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4468-L4552)

```diff
-           const qx = Fx || null !== wx,
-             hx = (0, Zx.useMemo)((() => tP(Px, vx)), [Px, vx]),
-             nx = (0, Zx.useMemo)((() => OP(hx, Yx.gameCategory, qx, vx)), [hx, Yx.gameCategory, qx, vx]),
-             ox = null === nx ? null : null !== (px = null === Px || void 0 === Px ? void 0 : Px[nx.value]) && void 0 !== px ? px : null,
-             Lx = (0, Zx.useMemo)((() => tP(ox, cx)), [ox, cx]),
-             Tx = (0, Zx.useMemo)((() => OP(Lx, Yx.eventType, qx, cx)), [Lx, Yx.eventType, qx, cx]),
-             Cx = null === Tx ? null : null !== (gx = null === ox || void 0 === ox ? void 0 : ox[Tx.value]) && void 0 !== gx ? gx : null,
-             Hx = (0, Zx.useMemo)((() => tP(Cx, cx)), [Cx, cx]),
-             ex = (0, Zx.useMemo)((() => OP(Hx, Yx.eventValue, Fx, cx)), [Hx, Yx.eventValue, Fx, cx]);
-           let Xx = null;
-           null !== nx && null !== Tx && null !== ex && (Xx = {
-             gameCategory: nx.value,
-             eventType: Tx.value,
-             eventValue: ex.value
-           });
-           const yx = null === nx || null === Tx ? [] : Hx.map((xx => ({
- ... (69 more removed lines; see GitHub link above)
+           jP ||= void 0 !== (null === (fP = SP.promptFeedback) || void 0 === fP ? void 0 : fP.blockReason) || "SAFETY" === (null === GP || void 0 === GP ? void 0 : GP.finishReason) || "PROHIBITED_CONTENT" === (null === GP || void 0 === GP ? void 0 : GP.finishReason), vP ||= "MAX_ … [truncated]
+             model: PP,
+             answer: IP,
+             isCalling: yP.length > 0
```

#### 157. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4554-L4556` → after: `L16904-L17058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16904-L17058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L16904-L17058) · [Before (L4554-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4554-L4556)

```diff
-         }
- 
-         function MP(xx) {
+         })), (0, sP.h)(PP, {
+           answer: IP,
+           reasoning: gP,
+           uwP: jP,
+           isCutShort: vP,
+           nativeCalls: yP
+         }, RP.callFormat, RP.continueFrom)
+       }))
+     }
+     headers() {
+       return {
+         "x-goog-api-key": this.key,
+         "Content-Type": "application/json"
+       }
+     }
+   }
+ ... (139 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4558-L4560` → after: `L17060-L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17060-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L17060-L17066) · [Before (L4558-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4558-L4560)

```diff
-             game_category_id: xx.gameCategory,
-             event_type: xx.eventType,
-             event_value: xx.eventValue
+             ...PP,
+             ...!1 === (null === JP || void 0 === JP ? void 0 : JP.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== JP && void 0 !== JP && JP.typed ? {
+               typed: !0
+             } : {}
```

#### 159. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4562-L4569` → after: `L17068-L17342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17068-L17342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L17068-L17342) · [Before (L4562-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4562-L4569)

```diff
-         }
-         const GP = .01,
-           SP = .1;
- 
-         function uP(xx) {
-           return Math.min(1, xx).toLocaleString(void 0, {
-             style: "percent",
-             maximumFractionDigits: 0
+         })), ...AP.models.filter((PP => PP.typed && !JP.some((JP => JP.id === PP.id))))],
+         sP = this.state.selected,
+         SP = (null === sP || void 0 === sP ? void 0 : sP.keyId) === PP && !fP.some((PP => PP.id === sP.modelId)),
+         GP = (0, vP.c)(fP);
+       return this.update({
+         keys: this.state.keys.map((JP => JP.id === PP ? {
+           ...JP,
+           models: fP
+         } : JP)),
+         selected: SP ? GP ? {
+           keyId: PP,
+           modelId: GP.id
+         } : null : sP
+       }), !0
+     }
+     stopNativeTools(PP, JP) {
+ ... (259 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4571-L4665` → after: `L17344-L17351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17344-L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L17344-L17351) · [Before (L4571-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4571-L4665)

```diff
-         }
- 
-         function iP(xx) {
-           let {
-             gameName: px,
-             gameAnalyticsId: gx,
-             enabled: Px,
-             playerTotalsState: Ux,
-             includesPlayersFromBeforeTracking: bx,
-             setIncludesPlayersFromBeforeTracking: Fx,
-             shape: zx,
-             setShape: kx,
-             picks: sx,
-             onPicksChange: ax,
-             openedEvent: wx = null
-           } = xx;
- ... (79 more removed lines; see GitHub link above)
+         }, JP);
+       case "table":
+         return (0, sP.jsxs)("table", {
+           children: [(0, sP.jsx)("thead", {
+             children: (0, sP.jsx)("tr", {
+               children: PP.header.map(((PP, JP) => (0, sP.jsx)("th", {
+                 children: lP(PP)
+               }, JP)))
```

#### 161. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4667-L5112` → after: `L17353-L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17353-L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L17353-L17358) · [Before (L4667-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4667-L5112)

```diff
-           }), [gx]);
-           const Lx = zx.nodes[0],
-             Tx = void 0 === Lx ? null : {
-               gameCategory: Lx.game_category_id,
-               eventType: Lx.event_type,
-               hoverInfo: Ix("studioEventFlow:lockedInfo")
-             },
-             Cx = null !== Tx && zx.nodes.some((xx => xx.game_category_id !== Tx.gameCategory || xx.event_type !== Tx.eventType)),
-             Hx = zx.nodes.some((xx => xx.game_category_id === PZ)),
-             ex = VP({
-               events: (0, Zx.useMemo)((() => "loaded" !== Ux.status ? null : Object.fromEntries(Object.entries(Ux.data).filter((xx => {
-                 let [px] = xx;
-                 return px !== PZ && px !== ig
-               })))), [Ux]),
-               picks: sx,
-               onPicksChange: ax,
- ... (430 more removed lines; see GitHub link above)
+           }), (0, sP.jsx)("tbody", {
+             children: PP.rows.map(((PP, JP) => (0, sP.jsx)("tr", {
+               children: PP.map(((PP, JP) => (0, sP.jsx)("td", {
+                 children: lP(PP)
+               }, JP)))
+             }, JP)))
```

#### 162. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5114-L32742` → after: `L17360-L17797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17360-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L17360-L17797) · [Before (L5114-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L5114-L32742)

```diff
-         }
- 
-         function dU(xx, px) {
-           return [px, xx("Median"), xx("25th percentile"), xx("75th percentile")]
-         }
- 
-         function YU(xx) {
-           var px, gx, Zx;
-           return [null !== (px = null === xx || void 0 === xx ? void 0 : xx.median) && void 0 !== px ? px : null, null !== (gx = null === xx || void 0 === xx ? void 0 : xx.p25) && void 0 !== gx ? gx : null, null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.p75) && void 0  … [truncated]
-         }
- 
-         function qU(xx) {
-           const px = xx.flatMap((xx => null === xx.point ? [] : [xx.point]));
-           return function(xx, px) {
-             var gx, Zx;
-             const Px = Math.min(...px),
- ... (27613 more removed lines; see GitHub link above)
+         }, JP);
+       case "rule":
+         return (0, sP.jsx)("hr", {}, JP)
+     }
+   }
+ 
+   function gP(PP) {
+     let {
+       markdown: JP
+     } = PP, RP = 0;
+     return (0, sP.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, fP.F)(JP).map(((PP, JP) => {
+         if ("list" !== PP.kind || !PP.ordered) return RP = 0, IP(PP, JP);
+         const fP = RP + 1;
+         return RP += PP.items.length, (0, sP.jsx)(AP.Fragment, {
+ ... (422 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L4576` → after: `L4-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/113.js#L4-L32742) · [Before (L4-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/113.js#L4-L4576)

```diff
-   6793: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Zx
-     });
-     const Zx = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4557 more removed lines; see GitHub link above)
+     8567: (PP, JP, RP) => {
+       RP.d(JP, {
+         d: () => LP
+       });
+       var AP = RP(71),
+         fP = RP(1784),
+         sP = RP(1843),
+         SP = RP(2753),
+         GP = RP(1357),
+         lP = RP(1797),
+         wP = RP(1673),
+         IP = RP(1706),
+         gP = RP(1337),
+         jP = RP.n(gP),
+         vP = RP(8562),
+         yP = RP(1536);
+ ... (32723 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/114.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   40015: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ip
+   6815: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => AP
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L28611` → after: `L8-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L8-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/114.js#L8-L4572) · [Before (L8-L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/114.js#L8-L28611)

```diff
-     var Zx = gx(74),
-       Px = gx(2406),
-       Ux = gx(40023),
-       bx = gx.n(Ux),
-       Fx = gx(6105),
-       fx = gx(2357),
-       zx = gx(1764),
-       kx = gx(110),
-       sx = gx(806),
-       ax = gx(488),
-       wx = gx(1352),
-       Nx = gx.n(wx),
-       lx = gx(24),
-       Ix = gx(1693),
-       cx = gx(1980),
-       vx = gx(2157),
- ... (28588 more removed lines; see GitHub link above)
+     const AP = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4549 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L4)

```diff
-   6805: (xx, px, gx) => {
+   40264: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L6-L7)

```diff
-       e: () => Yx,
-       i: () => cx
+       b: () => bP
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9-L50` → after: `L8-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L8-L43) · [Before (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L9-L50)

```diff
-     var Zx = gx(1616),
-       Px = gx(32);
-     var Ux = gx(488);
-     var bx = gx(757);
-     var Fx = gx(3846),
-       fx = gx(6814),
-       zx = gx(6832),
-       kx = gx(6843);
-     class sx {
-       constructor(xx, px, gx, Zx, Px, Ux) {
-         this.id = xx, this.type = px, this.parameters = gx, this.tearDownNotification = Zx, this.onDonePromise = Px, this.resolveRequest = Ux
-       }
-     }
-     const ax = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class wx {
-       constructor(xx, px, gx, Zx, Px, Ux) {
- ... (26 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(2404),
+       sP = RP(40267),
+       SP = RP.n(sP),
+       GP = RP(6177),
+       lP = RP(2359),
+       wP = RP(1781),
+       IP = RP(115),
+       gP = RP(805),
+       jP = RP(457),
+       vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(16),
+       pP = RP(1706),
+       xP = RP(1993),
+       LP = RP(2160),
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L52-L53` → after: `L45-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L45-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L45-L58) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L52-L53)

```diff
-       async waitUntilDone() {
-         await this.onDonePromise
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+           };
+           for (const PP of oP) window.addEventListener(PP, this.countTouches, {
+             capture: !0,
+             passive: !0
+           })
+         }
+         this.due = !1, this.settled = !1
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L56` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L60-L61) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L55-L56)

```diff
-       getState() {
-         return this.implementation.getState()
+       keyboardDown() {
+         this.putBack()
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L58-L59` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L63-L64) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L58-L59)

```diff
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       keyboardSettled() {
+         this.saved && (this.settled = !0, this.putBack())
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L61-L97` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L66-L80) · [Before (L61-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L61-L97)

```diff
-     }
-     const Nx = new Zx.b,
-       lx = new Map;
-     let Ix = null;
-     const cx = {
-       progressBar: class {
-         constructor(xx, px, gx) {
-           var Zx, Px, Ux, bx;
-           this.resolveRequest = px, this.tearDownNotification = gx, this.progress = 0, this.lg = void 0, this.Ig = void 0, this.cg = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const Fx = xx;
-           this.lg = null !== (Zx = Fx.lg) && void 0 !== Zx ? Zx : .075, this.Ig = null !== (Px = Fx.Ig) && void 0 !== Px ? Px : 1, this.progress = null !== (Ux = Fx.Ng) && void 0 !== Ux ? Ux : 30, this.cg = null !== (bx = Fx.cg) && void 0 !== bx && bx, this.parameters = Fx
-         }
-         handleMouseInput(xx) {
-           xx && !this.isCompleted && (this.clickCount++, this.progress += this.Ig, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
- ... (21 more removed lines; see GitHub link above)
+       putBack() {
+         if (!this.saved) return;
+         if (this.touchesDown > 0) return void(this.due = !0);
+         this.due = !1;
+         const {
+           x: PP,
+           y: JP,
+           viewportTop: RP,
+           viewportLeft: AP
+         } = this.saved, fP = window.visualViewport;
+         if (window.scrollX === PP && window.scrollY === JP && fP.offsetTop === RP && fP.offsetLeft === AP || window.scrollTo(PP, JP), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const PP of oP) window.removeEventListener(PP, this.countTouches, {
+             capture: !0
+           })
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L99-L101` → after: `L82-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L82-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L82-L100) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L99-L101)

```diff
-       },
-       timedClick: class {
-         constructor(xx, px, gx) {
+       }
+     };
+     rP.d.onRelease((() => {
+       NP.keyboardSettled()
+     }));
+     var cP = RP(11127),
+       FP = RP(11125),
+       kP = RP(1219),
+       qP = RP(1536);
+     const eP = 8,
+       dP = 256;
+ 
+     function KP() {
+       const {
+         t: PP
+       } = (0, mP.A)(), [JP, RP] = (0, AP.useState)(!1), [fP, sP] = (0, AP.useState)(0), [SP, GP] = (0, AP.useState)(null), lP = (0, AP.useRef)(null), wP = (0, AP.useRef)(null), IP = (0, cP.o)();
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L103` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L102-L110) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L103)

```diff
-           this.resolveRequest = px, this.tearDownNotification = gx, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = xx, this.timeWindowMs = null !== (Zx = this.parameters.Yg) && void … [truncated]
+           PP.target instanceof Node && null !== (JP = lP.current) && void 0 !== JP && JP.contains(PP.target) || RP(!1)
+         };
+         return document.addEventListener("pointerdown", PP, {
+           capture: !0,
+           passive: !0
+         }), () => {
+           document.removeEventListener("pointerdown", PP, {
+             capture: !0
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L105-L107` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L112-L119) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L105-L107)

```diff
-         handleMouseInput(xx) {
-           if (!xx || this.isCompleted) return;
-           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+       }), [JP]), (0, AP.useEffect)((() => {
+         const PP = fP - performance.now();
+         if (!JP || PP <= 0) return;
+         const RP = setTimeout((() => {
+           sP(0)
+         }), PP);
+         return () => {
+           clearTimeout(RP)
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L109-L111` → after: `L121-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L121-L141) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L109-L111)

```diff
-         handleTick() {
-           if (this.isCompleted) return;
-           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+       }), [JP, fP]), (0, AP.useLayoutEffect)((() => {
+         var PP;
+         const RP = wP.current,
+           AP = lP.current;
+         if (!JP || !RP || !AP) return void GP(null);
+         const fP = () => {
+           const PP = AP.getBoundingClientRect(),
+             JP = window.innerWidth - eP - PP.left;
+           RP.style.maxWidth = `${JP>=dP?JP:window.innerWidth-2*eP}px`;
+           const fP = Math.max(eP, Math.min(PP.left, window.innerWidth - eP - RP.offsetWidth));
+           GP({
+             above: PP.bottom + RP.offsetHeight + eP > window.innerHeight && PP.top > window.innerHeight - PP.bottom,
+             shiftPx: fP - PP.left
+           })
+         };
+         fP();
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L113-L114` → after: `L143-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L143-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L143-L242) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L113-L114)

```diff
-         complete(xx) {
-           this.isCompleted = !0, this.resolveRequest(xx)
+       }), [JP]);
+       const gP = fP > performance.now();
+       return (0, qP.jsxs)("div", {
+         ref: lP,
+         className: "QuickChat",
+         children: [(0, qP.jsx)("button", {
+           type: "button",
+           className: yP()("QuickChatIconWrapper SmallTextLight", {
+             Open: JP
+           }),
+           "aria-label": PP("touchKeys:quickChat"),
+           "aria-expanded": JP,
+           ...(0, iP.f)((() => {
+             RP(!JP), sP(FP.f.nextClaimMs())
+           }), "pointerup"),
+           children: (0, qP.jsx)(pP.b, {
+ ... (84 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L116-L124` → after: `L244-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L244-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L244-L300) · [Before (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L116-L124)

```diff
-         getState() {
-           const xx = Date.now() - this.startTime,
-             px = Math.max(0, this.timeWindowMs - xx);
-           return {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               timeRemaining: px,
-               Yg: this.timeWindowMs
+       }), [EP]);
+       const [uP, PJ] = (0, AP.useState)(!1), [JJ, RJ] = (0, AP.useState)(!1), AJ = (0, AP.useRef)(uP), fJ = (0, AP.useRef)(null), sJ = (0, AP.useRef)(!1), SJ = (0, AP.useRef)(null), GJ = (0, AP.useRef)(null), lJ = (0, AP.useRef)(null), wJ = (0, AP.useRef)(vJ);
+       wJ.current = vJ;
+       const IJ = (0, WP.j)();
+ 
+       function gJ() {
+         DP.current = !1, nP(!1), GJ.current.blur()
+       }
+ 
+       function jJ(PP) {
+         AJ.current = PP, PJ(PP)
+       }
+ 
+       function vJ() {
+         const PP = GJ.current.value;
+         GJ.current.value = "", yJ(PP)
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L126-L187` → after: `L302-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L302-L305) · [Before (L126-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L126-L187)

```diff
-             isActive: !0
-           }
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       gravityBar: class {
-         constructor(xx, px, gx) {
-           var Zx;
-           this.resolveRequest = px, this.tearDownNotification = gx, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
-           const Px = xx;
-           this.parameters = {
-             ...Px,
-             og: Ux.d.clamp(Px.og, .05, 1)
-           }, this.progress = null !== (Zx = Px.Ng) && void 0 !== Zx ? Zx : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
- ... (46 more removed lines; see GitHub link above)
+             AP = () => {
+               clearTimeout(fJ.current), fJ.current = setTimeout((() => {
+                 jJ(!1), pJ()
+               }), 4e3)
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L189` → after: `L307-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L307-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L307-L371) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L189)

```diff
-             isActive: !0
+             sP = () => {
+               document.pointerLockElement ? (nP(!1), RJ(!0), sJ.current = !1, jJ(!1), pJ()) : RJ(!1)
+             };
+           bP.current.addEventListener("pointermove", (PP => {
+             "touch" === PP.pointerType || sJ.current || document.pointerLockElement || (sJ.current = !0, clearTimeout(fJ.current))
+           })), bP.current.addEventListener("pointerleave", (PP => {
+             "touch" !== PP.pointerType && (sJ.current = !1, AJ.current && AP())
+           })), bP.current.addEventListener("pointerdown", (PP => {
+             "touch" === PP.pointerType || document.pointerLockElement || (sJ.current = !0, RP())
+           })), bP.current.addEventListener("wheel", (PP => {
+             document.pointerLockElement || PP.deltaY >= 0 && Math.abs(bP.current.scrollTop) < 1 || (RP(), sJ.current || (fJ.current = setTimeout((() => {
+               jJ(!1)
+             }), 4e3)))
+           }), {
+             passive: !0
+           }), bP.current.addEventListener("touchstart", RP), bP.current.addEventListener("touchend", AP), bP.current.addEventListener("touchcancel", AP), document.addEventListener("pointerlockchange", sP);
+ ... (49 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L191-L217` → after: `L373-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L373-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L373-L390) · [Before (L191-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L191-L217)

```diff
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       precisionBar: class {
-         constructor(xx, px, gx) {
-           var Zx, Px, bx, Fx, fx;
-           this.resolveRequest = px, this.tearDownNotification = gx, this.startTime = void 0, this.speed = void 0, this.yg = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
-           const zx = xx;
-           this.parameters = {
-             ...zx,
-             speed: null !== (Zx = zx.speed) && void 0 !== Zx ? Zx : .5,
-             yg: Ux.d.clamp(zx.yg, .05, 1),
-             label: null !== (Px = zx.label) && void 0 !== Px ? Px : [{
-               str: "Click when the marker is within the green zone."
- ... (11 more removed lines; see GitHub link above)
+         }), []), (0, HP.o)(GJ, {
+           open: () => {
+             nP(!0)
+           },
+           close: () => {
+             gJ()
+           },
+           submit: () => {
+             "" !== GJ.current.value && vJ(), gJ()
+           },
+           stepHistory: () => {
+             zJ(1, !0)
+           },
+           sendLine: PP => {
+             yJ(PP), gJ()
+           },
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L220-L235` → after: `L571-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L571-L580) · [Before (L220-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L220-L235)

```diff
-         handleTick() {
-           this.isCompleted || this.updateMarkerPosition()
-         }
-         updateMarkerPosition() {
-           const xx = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
-           this.markerPosition = xx <= .5 ? 2 * xx : 2 - 2 * xx
-         }
-         complete(xx) {
-           this.isCompleted = !0, this.resolveRequest(xx)
-         }
-         getState() {
-           return this.updateMarkerPosition(), {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               markerPosition: this.markerPosition
+       }), null !== oP && eP.push({
+         icon: "flag",
+         text: qP ? "general:reportGameMessage" : "general:report",
+         onClick: () => {
+           GP.m.lg("OpenReportMenu", {
+             playerEId: null,
+             playerName: void 0,
+             GI: {
+               text: (0, SP.e)(RP.content),
+               hiddenFromReplay: RP.hiddenFromReplay
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L237-L264` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L582-L583) · [Before (L237-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L237-L264)

```diff
-             isActive: !0
-           }
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       rhythmClick: class {
-         constructor(xx, px, gx) {
-           this.resolveRequest = px, this.tearDownNotification = gx, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = xx, this.shrinkStartT … [truncated]
-         }
-         handleMouseInput(xx) {
-           if (!xx || this.isCompleted) return;
-           const px = this.getOuterCircleProgress();
-           if (px <= this.parameters.Kg && px >= -this.parameters.Kg) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Jg) return void this.complete(!0)
- ... (12 more removed lines; see GitHub link above)
+             serverChatMsgId: oP
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L266-L278` → after: `L585-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L585-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L585-L632) · [Before (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L266-L278)

```diff
-         complete(xx) {
-           this.isCompleted = !0, this.resolveRequest(xx)
-         }
-         getState() {
-           return {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               outerCircleProgress: this.getOuterCircleProgress(),
-               successes: this.successes,
-               Jg: this.parameters.Jg,
-               misses: this.misses,
-               lastClickResult: this.lastClickResult
+       });
+       const dP = XP && void 0 !== mP ? (0, HP.c)(FP, mP, cP) : [];
+       return (0, TP.jsxs)("div", {
+         ref: aP,
+         className: sP()("MessageWrapper", {
+           ChatMsgSelectWrapper: WP,
+           Still: YP
+         }),
+         "data-replay-hidden": RP.hiddenFromReplay ? "" : void 0,
+         onContextMenu: NP ? PP => {
+           (0, pP.c)(aP, PP, {
+             ...(0, zP.j)(WP, mP),
+             showLocation: !1,
+             status: null,
+             extraActions: eP,
+             moderationActions: (0, ZP.d)(mP),
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L280` → after: `L634-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L634-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L634-L756) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L280)

```diff
-             isActive: !0
+             show: NP && "blocked" !== FP
+           }]
+         }), (0, TP.jsx)(jP.d, {
+           text: RP.content,
+           friendBadgeFor: OP ? mP : void 0
+         }, RP.clientChatMsgId)]
+       }, RP.clientChatMsgId)
+     }))
+   },
+   40760: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => gP,
+       f: () => IP
+     });
+     var AP = RP(71),
+       fP = RP(1337),
+ ... (107 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L283-L284` → after: `L759-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L759-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L759-L798) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L283-L284)

```diff
-         tearDown() {
-           this.tearDownNotification()
+       });
+     async function lP() {
+       return null !== await SP.refresh() ? SP.get() : null === SP.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await GP.ask(), SP.get())
+     }
+   },
+   40742: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40709);
+     class fP {
+       constructor(PP, JP) {
+         this.accept = PP, this.popup = JP, this.isAsking = !1, this.closePopup = null
+       }
+       async ask() {
+         if (this.isAsking) return !1;
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L289-L294` → after: `L817-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L817-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L817-L856) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L289-L294)

```diff
-     function vx() {
-       (0, kx.i)(Fx.y.Qte, Ix ? Fx.y.Qte : 0), Ix ? Px.m.Ak("qteStateUpdated", Ix.getState()) : Px.m.Ak("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+     function fP(PP, JP, RP) {
+       return {
+         key: PP,
+         label: `Code block at ${JP.join(", ")}`,
+         codeBlock: !0,
+         pos: JP,
+         canChangePos: RP
+       }
+     }
+   },
+   40795: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP,
+       d: () => sP,
+       f: () => SP,
+       h: () => fP
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L297-L298` → after: `L859-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L859-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L859-L885) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L297-L298)

```diff
-       constructor(xx, px) {
-         this.resultPromise = xx, this.tearDownQTE = px
+       constructor(PP) {
+         this.storageKey = PP, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = PP => (this.listen(), this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
+         })
+       }
+       get() {
+         var PP, JP;
+         return null === this.player ? null : null !== (PP = null !== (JP = this.unsaved.get(this.player)) && void 0 !== JP ? JP : this.readAnswers()[this.player]) && void 0 !== PP ? PP : null
+       }
+       getPlayer() {
+         return this.player
+       }
+       async refresh() {
+         this.listen();
+         const PP = this.accountChanges,
+           JP = await GP().catch((PP => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, PP), null)));
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L300-L302` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L887-L892) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L300-L302)

```diff
-       static create(xx, px, gx) {
-         const Zx = Promise.race([xx, px]);
-         return new dx(Zx, gx)
+       listen() {
+         this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
+           this.notify()
+         })), fP.m.subscribe("userContextUpdated", (() => {
+           this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
+         })))
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L304-L305` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L894-L895) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L304-L305)

```diff
-       async getResult() {
-         return await this.resultPromise
+       notify() {
+         for (const PP of this.listeners) PP()
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L309-L333` → after: `L928-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L928-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L928-L937) · [Before (L309-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L309-L333)

```diff
-       static queueQTE(xx, px, gx) {
-         let Zx, Px;
-         const Ux = new Promise((xx => {
-             Zx = xx
-           })),
-           bx = new Promise((xx => {
-             Px = () => {
-               xx("qteTornDown")
-             }
-           })),
-           Fx = Promise.race([Ux, bx]).then((() => {})),
-           fx = new sx(xx, px, gx, Px, Fx, Zx);
-         return lx.set(xx, fx), Nx.enqueue(fx), Ix || this.processNextQTE(), dx.create(Ux, bx, Px)
-       }
-       static async processNextQTE() {
-         if (Ix || Nx.ds()) return void(Nx.ds() && Ix && (Ix = null, vx()));
- ... (9 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP) {
+         let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this.storageKey = PP, this.defaultValue = JP, this.parse = RP, this.canChange = AP, this.value = null, this.listeners = new Set, this.get = () => {
+           if (!this.canChange) return this.defaultValue;
+           var PP;
+           null === this.value && (this.value = null !== (PP = this.parse(fP.h.getItem(this.storageKey))) && void 0 !== PP ? PP : this.defaultValue);
+           return this.value
+         }, this.set = PP => {
+           this.value = PP, fP.h.setItem(this.storageKey, PP);
+           for (const JP of this.listeners) JP(PP)
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L342-L347` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L940-L942) · [Before (L342-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L342-L347)

```diff
-       static getCurrentState() {
-         return Ix ? Ix.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L350-L354` → after: `L945-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L945-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L945-L997) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L350-L354)

```diff
-       static reset() {
-         Ix && (Ix.tearDown(), Ix = null), lx.forEach(((xx, px) => {
-           this.cancelQTE(px)
-         })), Nx.emptyQueue(), lx.clear(), vx()
-       }
+     }
+ 
+     function GP(PP) {
+       return "boolean" === typeof PP ? PP : null
+     }
+     const lP = new SP("codeEditorLightMode", !1, GP),
+       wP = new SP("codeEditorAiHints", !0, GP),
+       IP = new SP("codeEditorAiKeySafetyCheck", !0, GP, sP.featureFlags.isOwnTopLevelSite);
+ 
+     function gP(PP) {
+       const [JP, RP] = (0, AP.useState)(PP.get);
+       return (0, AP.useEffect)((() => {
+         const JP = PP.subscribe(RP);
+         return RP(PP.get()), JP
+       }), [PP]), [JP, PP.set]
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L357` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L1000) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L357)

```diff
-   6814: (xx, px, gx) => {
+   40725: (PP, JP, RP) => {
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L360-L361` → after: `L1003-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L1003-L1005) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L360-L361)

```diff
-       B: () => Cx,
-       E: () => Hx,
+       D: () => XP,
+       G: () => hP,
+       H: () => aP,
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L363-L365` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L1007) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L363-L365)

```diff
-       K: () => bx,
-       L: () => Fx,
-       N: () => Lx,
+       b: () => yP,
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L367-L368` → after: `L1009-L28356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1009-L28356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L1009-L28356) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L367-L368)

```diff
-       f: () => Yx,
-       h: () => ex,
+       e: () => zP,
+       i: () => iP,
+       k: () => GP,
+       l: () => IP,
+       o: () => vP,
+       r: () => pP,
+       u: () => ZP,
+       v: () => WP,
+       w: () => YP
+     });
+     var AP = RP(3859),
+       fP = RP(40718);
+     const sP = "bloxd-world-code-directory-sync",
+       SP = "handles",
+       GP = "[INVALID SCHEMATIC PLACEHOLDER]";
+ 
+ ... (27332 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L371-L373` → after: `L28360-L28361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28360-L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28360-L28361) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L371-L373)

```diff
-       r: () => hx,
-       t: () => dx,
-       x: () => qx
+       q: () => xP,
+       s: () => yP
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L375-L381` → after: `L28363-L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28363-L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28363-L28390) · [Before (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L375-L381)

```diff
-     var Zx = gx(6816);
-     const Px = {
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let Ux = Px;
+     const AP = 30,
+       fP = 4;
+     let sP = 0,
+       SP = [],
+       GP = !1,
+       lP = !1,
+       wP = Number.NEGATIVE_INFINITY,
+       IP = [];
+ 
+     function gP() {
+       0 === sP && (GP = !1, lP = !1), sP++;
+       let PP = !1;
+       return () => {
+         PP || (PP = !0, sP--)
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L384` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28393) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L384)

```diff
-       Ux = null !== xx && void 0 !== xx ? xx : Px
+       PP && (lP = !0)
```

#### 36. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L401-L402` → after: `L28401-L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28401-L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28401-L28414) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L401-L402)

```diff
-       return fx.add(xx), () => {
-         fx.delete(xx)
+       GP = PP
+     }
+ 
+     function pP() {
+       return sP > 0
+     }
+ 
+     function xP(PP) {
+       return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
+     }
+ 
+     function LP(PP) {
+       return IP.push(PP), () => {
+         IP = IP.filter((JP => JP !== PP))
```

#### 37. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L406` → after: `L28418-L28421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28418-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28418-L28421) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L406)

```diff
-     function vx(xx, px) {
+     function HP() {
+       if (0 === IP.length) return;
+       const PP = IP;
+       IP = [];
```

#### 38. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L408` → after: `L28423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28423) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L408)

```diff
-         Zx(xx)
+         RP()
```

#### 39. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L410` → after: `L28425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28425) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L410)

```diff
-         px(gx)
+         console.warn("[bloxd-previews] an after-draw callback threw", JP)
```

#### 40. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L413` → after: `L28428-L28429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28428-L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28428-L28429) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L413)

```diff
- 
+   },
+   39837: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L415-L417` → after: `L28431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28431) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L415-L417)

```diff
-       return zx.add(xx), () => {
-         zx.delete(xx)
-       }
+       return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
```

#### 42. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L426` → after: `L28446-L28469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28446-L28469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28446-L28469) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L421-L426)

```diff
-       const gx = kx < 0 ? 0 : xx - kx;
-       kx = xx;
-       for (const Px of zx) try {
-         Px(gx)
-       } catch (Zx) {
-         px(Zx)
+       return "download" === PP ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === PP || "noContext" === PP || "graphicsLost" === PP ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L430-L432` → after: `L28473-L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28473-L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28473-L28476) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L430-L432)

```diff
-     function qx(xx) {
-       return sx.add(xx), () => {
-         sx.delete(xx)
+     function SP(PP, JP) {
+       return {
+         ...sP(PP, JP),
+         help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
```

#### 44. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L437-L438` → after: `L28481-L28488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28481-L28488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28481-L28488) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L437-L438)

```diff
-       return ax.add(xx), () => {
-         ax.delete(xx)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 45. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L443-L444` → after: `L28492-L28503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28492-L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28492-L28503) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L443-L444)

```diff
-     function ox(xx) {
-       nx += xx
+     function lP(PP, JP) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: JP ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: PP.code
+         },
+         discordLink: JP,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L448-L449` → after: `L28507-L28515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28507-L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28507-L28515) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L448-L449)

```diff
-       const xx = nx;
-       return nx = 0, xx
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

#### 47. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L452-L454` → after: `L28518-L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28518-L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28518-L28528) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L452-L454)

```diff
-     function Tx(xx) {
-       return lx.add(xx), () => {
-         lx.delete(xx)
+     function IP(PP, JP, RP) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: RP ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: PP.reason
+         },
+         discordLink: null === PP.name,
+         confirm: JP ? "general:reconnect" : PP.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 48. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L459-L460` → after: `L28550-L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28550-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28550-L28553) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L459-L460)

```diff
-       return Ix.add(xx), () => {
-         Ix.delete(xx)
+       const JP = {};
+       for (const RP of SP) {
+         const AP = PP[RP];
+         void 0 !== AP && GP(RP, AP) && (JP[RP] = AP)
```

#### 49. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L464-L465` → after: `L28558-L28559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28558-L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28558-L28559) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L464-L465)

```diff
-     function Hx() {
-       wx = 0, Nx = 0, kx = -1
+     function wP(PP) {
+       return 0 === Object.keys(PP).length
```

#### 50. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L469-L472` → after: `L28563-L28566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28563-L28566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28563-L28566) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L469-L472)

```diff
-       if ("paced" === xx) return Nx += px, null;
-       if ("drawn" !== xx && "skipped" !== xx) return null;
-       const gx = px + Nx;
-       return Nx = 0, gx
+       return Object.entries(PP).every((PP => {
+         let [RP, AP] = PP;
+         return JP[RP] === AP
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L475-L505` → after: `L28569-L28574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28569-L28574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28569-L28574) · [Before (L475-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L475-L505)

```diff
-     function ex(xx, px, gx, Px) {
-       const Ux = (0, Zx.g)(px),
-         bx = xx > 0 ? performance.now() : 0;
-       for (let Zx = 0; Zx < xx; Zx++)
-         for (const xx of lx) try {
-           xx()
-         } catch (Fx) {
-           Px(Fx)
-         }
-       if (xx > 0 && ox(performance.now() - bx), null !== gx) {
-         for (const xx of sx) try {
-           xx(gx)
-         } catch (Fx) {
-           Px(Fx)
-         }
-         wx += gx
- ... (15 more removed lines; see GitHub link above)
+     function gP(PP, JP) {
+       return IP(PP, JP) && IP(JP, PP)
+     }
+ 
+     function jP(PP, JP, RP) {
+       return PP.some(((PP, AP) => AP !== RP && !wP(PP) && gP(PP, JP)))
```

#### 52. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L508` → after: `L28577-L28584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28577-L28584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28577-L28584) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L508)

```diff
-   6832: (xx, px, gx) => {
+   40778: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
+     }
+ 
+     function fP(PP) {
+       return [PP[0] + .5, PP[1] + .5, PP[2] + .5]
+     }
```

#### 53. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L510-L511` → after: `L28586-L28595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28586-L28595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28586-L28595) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L510-L511)

```diff
-       c: () => fx,
-       g: () => Ux,
+       d: () => fP,
+       e: () => AP
+     })
+   },
+   8554: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => lP,
+       e: () => fP,
+       h: () => sP,
+       i: () => SP,
```

#### 54. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L514-L515` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28598) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L514-L515)

```diff
-     var Zx = gx(3846),
-       Px = gx(6839);
+     const AP = "cf-";
```

#### 55. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L518-L522` → after: `L28601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28601) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L518-L522)

```diff
-       let {
-         action: px,
-         flags: gx
-       } = xx;
-       return "mid-fire" === px && 0 !== (gx & Zx.c.AltLeftClick)
+       return `${AP}${PP}`
```

#### 56. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L527-L529` → after: `L28605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28605) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L527-L529)

```diff
-       return bx.add(xx), () => {
-         bx.delete(xx)
-       }
+       return PP.slice(AP.length)
```

#### 57. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L533-L542` → after: `L28609-L28613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28609-L28613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28609-L28613) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L533-L542)

```diff
-       const px = Px.d[255 & xx];
-       if (void 0 === px) return;
-       const gx = xx >>> 8 & 255,
-         Ux = {
-           action: px,
-           down: 0 !== (gx & Zx.c.Down),
-           flags: gx,
-           press: xx >>> 16
-         };
-       for (const Zx of bx) Zx(Ux)
+       return PP.startsWith(fP("game-server-"))
+     }
+ 
+     function GP(PP) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(PP)
```

#### 58. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L545` → after: `L28617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28617) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L545)

```diff
-   6839: (xx, px, gx) => {
+   40188: (PP, JP, RP) => {
```

#### 59. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L547-L551` → after: `L28619-L28631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28619-L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28619-L28631) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L547-L551)

```diff
-       d: () => Px,
-       h: () => Ux,
-       j: () => bx,
-       k: () => Zx,
-       n: () => Fx
+       b: () => fP
+     });
+     var AP = RP(143);
+ 
+     function fP(PP) {
+       var JP, RP;
+       return null !== (JP = null === (RP = (0, AP.n)(PP)) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : PP
+     }
+   },
+   40704: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => lP,
+       e: () => GP
```

#### 60. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L554-L825` → after: `L28634-L28733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28634-L28733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28634-L28733) · [Before (L554-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L554-L825)

```diff
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
-         F8: 8,
-         F9: 9,
-         Digit0: 10,
-         Digit1: 11,
-         Digit2: 12,
-         Digit3: 13,
-         Digit4: 14,
-         Digit5: 15,
-         Digit6: 16,
- ... (256 more removed lines; see GitHub link above)
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       fP = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+ ... (84 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L828-L829` → after: `L28736-L28743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28736-L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28736-L28743) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L828-L829)

```diff
-       f: () => bx,
-       i: () => zx
+       e: () => GP,
+       g: () => SP,
+       i: () => sP,
+       j: () => wP,
+       n: () => IP,
+       q: () => yP,
+       s: () => vP,
+       u: () => jP
```

#### 62. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L831-L833` → after: `L28745-L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28745-L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28745-L28746) · [Before (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L831-L833)

```diff
-     var Zx = gx(3846),
-       Px = gx(3851);
-     const Ux = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var AP = RP(795);
+     const fP = ["quickjs", "ses"];
```

#### 63. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L836` → after: `L28749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28749) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L836)

```diff
-       return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !Ux.has(xx.type))
+       return fP.includes(PP)
```

#### 64. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L840-L843` → after: `L28753-L28841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28753-L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28753-L28841) · [Before (L840-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L840-L843)

```diff
-       let px = null;
-       const gx = gx => {
-           const Px = bx(gx);
-           Px !== px && (px = Px, xx(Zx.i.UiCapture, Zx.y.Keyboard, 0, 0, Px ? Zx.y.Keyboard : 0))
+       return PP === AP.f || PP === AP.i
+     }
+ 
+     function GP(PP, JP) {
+       return PP === AP.f && JP === AP.i || PP === AP.i && JP === AP.f
+     }
+ 
+     function lP(PP) {
+       const JP = AP.i in PP,
+         RP = AP.f in PP;
+       return JP && RP ? null : JP ? AP.i : RP ? AP.f : null
+     }
+ 
+     function wP(PP, JP, RP) {
+       const AP = `${JP}/`;
+       return PP.filter((PP => PP.startsWith(AP))).map((PP => [PP, `${RP}/${PP.slice(AP.length)}`]))
+ ... (73 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L845-L846` → after: `L28843-L28858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28843-L28858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28843-L28858) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L845-L846)

```diff
-         Px = xx => {
-           gx(xx.target)
+         regular: {
+           waveform: "triangle",
+           pitchHz: 195,
+           glideSemitones: -.6,
+           durationMs: 70,
+           attackMs: 2,
+           releaseMs: 12,
+           lowpassHz: null,
+           volume: 1,
+           intonation: {
+             variationSemitones: 1.5,
+             declineSemitones: 2,
+             questionRiseSemitones: 4,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 52
```

#### 66. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L848-L849` → after: `L28860-L28875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28860-L28875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28860-L28875) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L848-L849)

```diff
-         Ux = xx => {
-           gx(xx.relatedTarget)
+         dark: {
+           waveform: "sawtooth",
+           pitchHz: 80,
+           glideSemitones: -.6,
+           durationMs: 85,
+           attackMs: 6,
+           releaseMs: 16,
+           lowpassHz: 420,
+           volume: 1.05,
+           intonation: {
+             variationSemitones: 1,
+             declineSemitones: 3.5,
+             questionRiseSemitones: 2.5,
+             exclaimLiftSemitones: 1
+           },
+           syllableMs: 64
```

#### 67. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L851-L852` → after: `L28877-L28892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28877-L28892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28877-L28892) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L851-L852)

```diff
-         Fx = () => {
-           gx(document.activeElement)
+         "high-pitched": {
+           waveform: "triangle",
+           pitchHz: 300,
+           glideSemitones: -.8,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: null,
+           volume: .8,
+           intonation: {
+             variationSemitones: 2.2,
+             declineSemitones: 2,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3
+           },
+           syllableMs: 44
```

#### 68. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L854-L860` → after: `L28894-L28965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28894-L28965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28894-L28965) · [Before (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L854-L860)

```diff
-         fx = {
-           capture: !0,
-           passive: !0
-         };
-       return document.addEventListener("focusin", Px, fx), document.addEventListener("focusout", Ux, fx), document.addEventListener("keydown", Fx, fx), gx(document.activeElement), () => {
-         document.removeEventListener("focusin", Px, fx), document.removeEventListener("focusout", Ux, fx), document.removeEventListener("keydown", Fx, fx)
-       }
+         gruff: {
+           waveform: "sawtooth",
+           pitchHz: 105,
+           glideSemitones: -.8,
+           durationMs: 75,
+           attackMs: 4,
+           releaseMs: 14,
+           lowpassHz: 900,
+           volume: .85,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 3,
+             questionRiseSemitones: 3,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 58
+ ... (56 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L864-L870` → after: `L28968-L28994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28968-L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/115.js#L28968-L28994) · [Before (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/115.js#L864-L870)

```diff
-     function zx(xx, px) {
-       var gx;
-       let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
-       let Ux = 0;
-       for (const Px of fx.values()) Ux |= Px;
-       return (0, Px.J)(xx, Ux & xx)
+     function GP(PP, JP, RP) {
+       return Math.min(RP, Math.max(JP, PP))
+     }
+ 
+     function lP(PP) {
+       const JP = GP(PP.durationMs, 10, 500),
+         RP = GP(PP.attackMs, 0, JP),
+         {
+           intonation: fP
+         } = PP;
+       return {
+         waveform: AP.includes(PP.waveform) ? PP.waveform : "sine",
+         pitchHz: GP(PP.pitchHz, 20, 4e3),
+         glideSemitones: GP(PP.glideSemitones, -24, 24),
+         durationMs: JP,
+         attackMs: RP,
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 116];
+ export const ids = [116];
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5-L265` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L5-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L5-L265)

```diff
-   43510: () => {
-     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
-   },
-   43529: (xx, px, gx) => {
-     var Zx = [],
-       Px = [],
-       Ux = [],
-       bx = [],
-       Fx = [],
-       fx = [],
-       zx = [],
-       kx = [],
-       sx = [],
-       ax = [],
-       wx = [],
-       Nx = [],
- ... (245 more removed lines; see GitHub link above)
+   6825: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L268-L783` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L7) · [Before (L268-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L268-L783)

```diff
-       g: () => Px
-     });
-     const Zx = "The world isn't loaded, so no blocks can be seen.",
-       Px = "The world isn't loaded, so nothing in it can be seen."
-   },
-   11287: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Px
-     });
-     var Zx = gx(74);
- 
-     function Px(xx, px) {
-       (0, Zx.useEffect)((() => {
-         var gx;
-         null === (gx = xx.current) || void 0 === gx || gx.toggleAttribute("inert", px)
-       }), [xx, px])
- ... (500 more removed lines; see GitHub link above)
+       h: () => xP
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L785-L860` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L9-L16) · [Before (L785-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L785-L860)

```diff
-     var Zx = gx(3886),
-       Px = gx(2431);
- 
-     function Ux(xx) {
-       return (0, Zx.h)(Px.d.get("_spectatorHud"), xx, Px.d.get(xx))
-     }
-     var bx = gx(32),
-       Fx = gx(2448);
-     const fx = (0, Fx.k)((function() {
-         var xx, px, gx, Zx;
-         return {
-           health: null !== (xx = Ux("_health")) && void 0 !== xx ? xx : null,
-           maxHealth: null !== (px = Ux("_totalMaxHealth")) && void 0 !== px ? px : null,
-           shield: null !== (gx = Ux("_shield")) && void 0 !== gx ? gx : null,
-           maxShield: null !== (Zx = Ux("maxShield")) && void 0 !== Zx ? Zx : null
-         }
- ... (60 more removed lines; see GitHub link above)
+     var AP = RP(1627),
+       fP = RP(23);
+     var sP = RP(457);
+     var SP = RP(766);
+     var GP = RP(3827),
+       lP = RP(6833),
+       wP = RP(6859),
+       IP = RP(6872);
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L862-L1235` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L18-L19) · [Before (L862-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L862-L1235)

```diff
-       constructor() {
-         this.shown = null, this.needed = null, this.neededSince = 0
-       }
-       update(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const gx = this.shown;
-         return xx !== this.needed && (this.needed = xx, this.neededSince = px, null === xx && (this.shown = null)), this.shown !== this.needed && px - this.neededSince > 200 && (this.shown = this.needed), this.shown !== gx
-       }
-     }
- 
-     function Ix(xx) {
-       return [{
-         translationKey: `touchKeys:${xx}`
-       }]
-     }
-     const cx = {
- ... (358 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.id = PP, this.type = JP, this.parameters = RP, this.tearDownNotification = AP, this.onDonePromise = fP, this.resolveRequest = sP
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L1238-L1268` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L22) · [Before (L1238-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L1238-L1268)

```diff
- 
-     function sp(xx) {
-       return xx.flatMap((xx => {
-         var px;
-         return "string" === typeof xx ? [xx] : [xx.nodeName, ...sp(null !== (px = xx.children) && void 0 !== px ? px : [])]
-       }))
-     }
- 
-     function ap(xx, px, gx) {
-       px.name = `${gx}SkeletalVehicleMat`;
-       const Zx = (0, Tx.db)(px);
-       (0, Tx.K)(Zx), (0, Pp.b)(px, (() => {
-         (0, Zp.b)(Zx, xx), (0, Gx.e)(Zx, !0)
-       })), (0, Pp.e)(px)
-     }
-     const wp = {
- ... (15 more removed lines; see GitHub link above)
+     const jP = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L1270-L2326` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L24-L25) · [Before (L1270-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L1270-L2326)

```diff
-       constructor() {
-         this.bloxd = void 0, this.Va = void 0
-       }
-       static sourcesFor(xx) {
-         const px = lp.sourcesByScene.get(xx);
-         if (px) return px;
-         const gx = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return lp.sourcesByScene.set(xx, gx), (0, ix.e)(xx, (() => {
-           for (const xx of [...gx.boxes.values(), gx.particleEmitter]) null === xx || void 0 === xx || xx._rebuild()
-         })), gx
-       }
-       init(xx) {
-         this.bloxd = xx, this.Va = xx.Va;
- ... (1041 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.id = PP, this.type = JP, this.parameters = RP, this.resolveRequest = AP, this.onDonePromise = fP, this.tearDownNotification = sP, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L2328-L27586` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L27-L30) · [Before (L2328-L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L2328-L27586)

```diff
-         for (let xx = 0; xx < 6; xx++)
-           if (!Object.is(Zx[xx], px[6 * gx + xx])) return !1
-       }
-       return !0
-     }
- 
-     function rg(xx, px) {
-       px.length = 0;
-       for (const gx of xx)
-         for (let xx = 0; xx < 6; xx++) px.push(gx[xx])
-     }
- 
-     function mg(xx) {
-       return xx === (0 | xx)
-     }
-     const Eg = new Uint8Array(0);
- ... (25243 more removed lines; see GitHub link above)
+         if (!SP) throw console.error(`No QTE implementation registered for type: ${JP}`), new Error(`No QTE implementation registered for type: ${JP}`);
+         this.implementation = new SP(RP, (PP => {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }), this.tearDownNotification), this.setupInputHandlers()
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27588-L27590` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L32-L46) · [Before (L27588-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27588-L27590)

```diff
-       dropQueuedBoost() {
-         var xx;
-         clearTimeout(null === (xx = this.queuedBoost) || void 0 === xx ? void 0 : xx.timer), this.queuedBoost = null
+       setupInputHandlers() {
+         this.mouseSub = fP.m.subscribe("QTEMouseState", (PP => {
+           let {
+             isDown: JP
+           } = PP;
+           this.isCompleted || this.implementation.handleMouseInput(JP)
+         })), this.stopInputActions = (0, wP.g)((PP => {
+           this.isCompleted || !jP.has(PP.action) && !(0, wP.f)(PP) || this.implementation.handleMouseInput(PP.down)
+         })), this.tickSub = fP.m.subscribe("noaTick", (PP => {
+           if (this.isCompleted) return;
+           const JP = PP / 1e3;
+           this.implementation.handleTick(JP)
+         })), this.stopShellTicks = (0, lP.u)((() => {
+           this.isCompleted || this.implementation.handleTick(GP.n / 1e3)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27592-L27600` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L48-L50) · [Before (L27592-L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27592-L27600)

```diff
-       boost() {
-         var xx;
-         const px = lZ.e.getCurrentState().isActive;
-         (0, cZ.i)(!0);
-         const gx = (0, Tx.g)();
-         if (px || 0 === (0, zp.c)(gx)) return;
-         const Zx = gx.ZH.pPx(gx.rM),
-           Px = Zx.gliderFuelCooldownEnd;
-         (0, zp.e)(gx, Zx) > 0 && (Px === this.boostCooldownEnd || Px === (null === (xx = this.queuedBoost) || void 0 === xx ? void 0 : xx.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(Zx))
+       cleanup() {
+         var PP, JP;
+         this.mouseSub && (fP.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (PP = this.stopInputActions) || void 0 === PP || PP.call(this), this.stopInputActions = null, null === (JP = this.stopShellTicks) || void 0 === JP || JP.call(this), this.stopShellTicks = nu … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27602-L27618` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L52-L53) · [Before (L27602-L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27602-L27618)

```diff
-       boostOnceCooled(xx) {
-         const px = (0, zp.e)((0, Tx.g)(), xx);
-         if (px <= 0) return function() {
-           var xx;
-           null === (xx = YZ()) || void 0 === xx || xx._performGliderBoost(), nZ()
-         }(), void(this.boostCooldownEnd = xx.gliderFuelCooldownEnd);
-         const gx = xx.gliderFuelCooldownEnd,
-           Zx = setTimeout((() => {
-             this.queuedBoost = null;
-             const xx = (0, Tx.g)(),
-               px = xx.ZH.pPx(xx.rM);
-             0 !== (0, zp.c)(xx) && px.gliderFuelCooldownEnd === gx && (this.aimAtCentre(), this.boostOnceCooled(px))
-           }), px);
-         this.queuedBoost = {
-           timer: Zx,
-           cooldownEnd: gx
- ... (1 more removed lines; see GitHub link above)
+       async waitUntilDone() {
+         await this.onDonePromise
```

#### 12. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27620-L27622` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L55-L56) · [Before (L27620-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27620-L27622)

```diff
-       interact() {
-         var xx;
-         void 0 !== wp(ap((0, Tx.g)())) && (this.aimAtCentre(), null === (xx = YZ()) || void 0 === xx || xx._performAltAction(), nZ())
+       getState() {
+         return this.implementation.getState()
```

#### 13. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27624-L27681` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L58-L59) · [Before (L27624-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27624-L27681)

```diff
-     }
-     var LZ = gx(40063);
-     var TZ = gx(11221);
-     let CZ = null,
-       HZ = !1,
-       BZ = !1,
-       eZ = null,
-       XZ = !1,
-       yZ = !1,
-       DZ = !1;
- 
-     function JZ() {
-       (0, aZ.q)(QZ), CZ ??= Gx.m.kY("leaveGame", (() => {
-         CZ = null,
-           function() {
-             CZ && (Gx.m.unsubscribe(CZ), CZ = null);
- ... (42 more removed lines; see GitHub link above)
+       tearDown() {
+         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
```

#### 14. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27689-L27859` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L62-L71) · [Before (L27689-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27689-L27859)

```diff
- 
-     function WZ(xx, px) {
-       const gx = (0, Tx.g)().ZH.mPx();
-       gx.joystickHeading = -zZ.d.fastATan2(px, xx), gx.joyStickMoveVec = {
-         x: xx,
-         y: px
-       }, (0, wZ.updateTouchMoveSpeed)((0, Tx.g)())
-     }
- 
-     function tZ(xx, px) {
-       xx === XZ && px === yZ || (XZ = xx, yZ = px, OZ())
-     }
- 
-     function OZ() {
-       const xx = (0, Tx.g)(),
-         px = XZ || yZ;
- ... (155 more removed lines; see GitHub link above)
+     const yP = new AP.c,
+       zP = new Map;
+     let pP = null;
+     const xP = {
+       progressBar: class {
+         constructor(PP, JP, RP) {
+           var AP, fP, sP, SP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.progress = 0, this.af = void 0, this.Yf = void 0, this.Wf = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const GP = PP;
+           this.af = null !== (AP = GP.af) && void 0 !== AP ? AP : .075, this.Yf = null !== (fP = GP.Yf) && void 0 !== fP ? fP : 1, this.progress = null !== (sP = GP.hf) && void 0 !== sP ? sP : 30, this.Wf = null !== (SP = GP.Wf) && void 0 !== SP && SP, this.parameters = GP
```

#### 15. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27861-L27927` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L73-L74) · [Before (L27861-L27927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27861-L27927)

```diff
-       }((() => BZ));
-       BZ && (0, Tx.g)().XZx(!0);
-       const Zx = vp.d.subscribe("canCrouch", (xx => {
-           !1 === xx && tZ(!1, !1)
-         })),
-         Px = (0, Gx.n)(TZ.b, (() => {
-           (0, wZ.updateTouchMoveSpeed)((0, Tx.g)())
-         }));
-       eZ = () => {
-         gx(), Zx(), Px(), WZ(0, 0);
-         const xx = (0, Tx.g)();
-         px.touchJump = !1, xx.ZH.YPx(xx.rM).jumping = !1, tZ(!1, !1), VZ(!1), px.isTouchscreen = !1
-       }
-     }
-     var SZ, uZ;
-     const iZ = [1, 185, 0, 25, 3, 124, 7, "e", 6, "d", 8, 255, "length", "undefined", void 0, "c", 4, 63, "fromCodePoint", 12, "push", "a", null, 86, 9, 91, 53, 8191, 88, 13, 14, 2, 30, 167, !1, !0, "h", 59, "i", 117, 50, "b", 96, 75, "g", 36, 23, 95, "f", 166, 209, 10, 155, 69,  … [truncated]
- ... (51 more removed lines; see GitHub link above)
+         handleMouseInput(PP) {
+           PP && !this.isCompleted && (this.clickCount++, this.progress += this.Yf, this.progress >= 100 && this.complete(!0))
```

#### 16. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27929-L27943` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L76-L80) · [Before (L27929-L27943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27929-L27943)

```diff
-     }()), rZ(94) + "S" in EZ && function(...xx) {
-       xx[iZ[12]] = iZ[2]
-     }(), (() => {
-       if (iZ[35]) {
-         function xx(...xx) {
-           for (jZ(xx[iZ[12]] = iZ[0], xx[iZ[21]] = 'G~OSAFDfXC;QURd1j!|&[u5IZ8q]/t47m@^E%3*9(,}oxeb6_an=$0Jsv<Wi.r:"lKh+{BY>ckLMyPwg?zpHTN2`)V#', xx[iZ[31]] = "" + (xx[iZ[2]] || ""), xx[-iZ[37]] = xx[iZ[31]].length, xx[iZ[16]] = [], xx[iZ[39]] = iZ[2], xx[-iZ[40]] = iZ[2], xx[iZ[ … [truncated]
-             if (xx[iZ[38]] = xx[iZ[21]].indexOf(xx[iZ[31]][xx[iZ[36]]]), xx[iZ[38]] !== -iZ[0])
-               if (xx[iZ[6]] < iZ[2]) xx[iZ[6]] = xx[iZ[38]];
-               else {
-                 jZ(xx[iZ[6]] += xx[iZ[38]] * iZ[25], xx[iZ[39]] |= xx[iZ[6]] << xx[-iZ[40]], xx[-iZ[40]] += (xx[iZ[6]] & iZ[27]) > iZ[28] ? iZ[29] : iZ[30]);
-                 do {
-                   jZ(xx[iZ[16]].push(xx[iZ[39]] & iZ[11]), xx[iZ[39]] >>= iZ[10], xx[-iZ[40]] -= iZ[10])
-                 } while (xx[-iZ[40]] > iZ[6]);
-                 xx[iZ[6]] = -iZ[0]
-               } return xx[iZ[6]] > -iZ[0] && xx[iZ[16]].push((xx[iZ[39]] | xx[iZ[6]] << xx[-iZ[40]]) & iZ[11]), mZ(xx[iZ[16]])
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.af, this.Wf && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
```

#### 17. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27945-L27947` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L82-L83) · [Before (L27945-L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27945-L27947)

```diff
- 
-         function px(px) {
-           return typeof SZ[px] === iZ[13] ? SZ[px] = xx(uZ[px]) : SZ[px]
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
```

#### 18. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27949-L27999` → after: `L85-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L85-L93) · [Before (L27949-L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L27949-L27999)

```diff
-         let gx = iZ[34];
-         jZ(setInterval(((...xx) => {
-           if (xx[iZ[12]] = iZ[2], function(...xx) {
-               return xx[iZ[12]] = iZ[0], typeof SZ[xx[iZ[2]]] === iZ[13] ? SZ[xx[iZ[2]]] = function(...xx) {
-                 for (jZ(xx[iZ[12]] = iZ[0], xx[iZ[43]] = 'AKr2XG<}b_OQ$^WBu3oMJmlYh8Tk)v`~n!j{9:ptNawH&Z7c;|gCd%0xLSqz/DI5(?,yE>sRi4e#"P+VFf]*6[=1@U.', xx[iZ[41]] = "" + (xx[iZ[2]] || ""), xx[iZ[4]] = xx[iZ[41]].length, xx[-iZ[46]] = [], xx[iZ[45]] = iZ[2], xx[iZ[8]] = iZ[2], xx[ … [truncated]
-                   if (xx[iZ[24]] = xx[iZ[43]].indexOf(xx[iZ[41]][xx[-iZ[42]]]), xx[iZ[24]] !== -iZ[0])
-                     if (xx[iZ[44]] < iZ[2]) xx[iZ[44]] = xx[iZ[24]];
-                     else {
-                       jZ(xx[iZ[44]] += xx[iZ[24]] * iZ[25], xx[iZ[45]] |= xx[iZ[44]] << xx[iZ[8]], xx[iZ[8]] += (xx[iZ[44]] & iZ[27]) > iZ[28] ? iZ[29] : iZ[30]);
-                       do {
-                         jZ(xx[-iZ[46]].push(xx[iZ[45]] & iZ[11]), xx[iZ[45]] >>= iZ[10], xx[iZ[8]] -= iZ[10])
-                       } while (xx[iZ[8]] > iZ[6]);
-                       xx[iZ[44]] = -iZ[0]
-                     } return xx[iZ[44]] > -iZ[0] && xx[-iZ[46]].push((xx[iZ[45]] | xx[iZ[44]] << xx[iZ[8]]) & iZ[11]), mZ(xx[-iZ[46]])
-               }(uZ[xx[iZ[2]]]) : SZ[xx[iZ[2]]]
-             }(iZ[42]) + "x" in EZ && function(...xx) {
- ... (35 more removed lines; see GitHub link above)
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               progress: this.progress,
+               clickCount: this.clickCount
+             },
+             isActive: !0
```

#### 19. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28019-L28021` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L96-L97) · [Before (L28019-L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28019-L28021)

```diff
- 
-         function px(...px) {
-           return px[iZ[12]] = iZ[0], typeof SZ[px[iZ[2]]] === iZ[13] ? SZ[px[iZ[2]]] = xx(uZ[px[iZ[2]]]) : SZ[px[iZ[2]]]
+         tearDown() {
+           this.tearDownNotification()
```

#### 20. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28023-L28024` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L99-L101) · [Before (L28023-L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28023-L28024)

```diff
- 
-         function gx(...xx) {
+       },
+       timedClick: class {
+         constructor(PP, JP, RP) {
```

#### 21. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28026-L28037` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L103) · [Before (L28026-L28037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28026-L28037)

```diff
-           jZ(xx[iZ[12]] = iZ[2], px = function(...xx) {
-             jZ(xx[iZ[12]] = iZ[0], this.capacity = xx[iZ[2]], this.length = iZ[2], this.map = {}, this.head = iZ[22], this.tail = iZ[22])
-           }, px.prototype.get = function(...xx) {
-             var px;
-             return jZ(xx[iZ[12]] = iZ[0], px = this.map[xx[iZ[2]]]), px ? (this.remove(px), this.insert(px.key, px.val), px.val) : -iZ[0]
-           }, px.prototype.put = function(xx, px) {
-             this.map[xx] ? (this.remove(this.map[xx]), this.insert(xx, px)) : this.length === this.capacity ? (this.remove(this.head), this.insert(xx, px)) : (this.insert(xx, px), this.length++)
-           }, px.prototype.remove = function(...xx) {
-             jZ(xx[iZ[12]] = iZ[0], xx[iZ[16]] = xx[iZ[2]].prev, xx[iZ[41]] = xx[iZ[2]].next), xx[iZ[41]] && (xx[iZ[41]].prev = xx[iZ[16]]), xx[iZ[16]] && (xx[iZ[16]].next = xx[iZ[41]]), this.head === xx[iZ[2]] && (this.head = xx[iZ[41]]), this.tail === xx[iZ[2]] && (this.tail = x … [truncated]
-           }, px.prototype.insert = function(...xx) {
-             jZ(xx[iZ[12]] = iZ[31], xx[iZ[21]] = new List(xx[iZ[2]], xx[iZ[0]]), this.tail ? (this.tail.next = xx[iZ[21]], xx[iZ[21]].prev = this.tail, this.tail = xx[iZ[21]]) : (this.tail = xx[iZ[21]], this.head = xx[iZ[21]]), this.map[xx[iZ[2]]] = xx[iZ[21]])
-           }, console.log(px))
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = PP, this.timeWindowMs = null !== (AP = this.parameters.rf) && void … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28039-L28097` → after: `L105-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L105-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L105-L126) · [Before (L28039-L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28039-L28097)

```diff
-         rZ(iZ[60]) + "A" in EZ && gx();
-         let Zx = iZ[34];
-         jZ(setInterval((() => {
-           if (!Zx && (iZ[2], Tx[iZ[44]])()) {
-             function xx(...xx) {
-               for (jZ(xx[iZ[12]] = iZ[0], xx[iZ[62]] = 'v;0+T>I6nq4csR*{gA@Qj^"%Df(#ZEuLX8oB[~?zU,!)$Yx1Ctk&yFlM|N.S:9aWb]5pGJh_<V}3m2/di7H`KO=Prew', xx[iZ[41]] = "" + (xx[iZ[2]] || ""), xx[iZ[15]] = xx[iZ[41]].length, xx[iZ[9]] = [], xx[iZ[7]] = iZ[2], xx[iZ[48]] = iZ[2], xx[iZ[ … [truncated]
-                 if (xx[iZ[38]] = xx[iZ[62]].indexOf(xx[iZ[41]][xx[-iZ[61]]]), xx[iZ[38]] !== -iZ[0])
-                   if (xx[iZ[63]] < iZ[2]) xx[iZ[63]] = xx[iZ[38]];
-                   else {
-                     jZ(xx[iZ[63]] += xx[iZ[38]] * iZ[25], xx[iZ[7]] |= xx[iZ[63]] << xx[iZ[48]], xx[iZ[48]] += (xx[iZ[63]] & iZ[27]) > iZ[28] ? iZ[29] : iZ[30]);
-                     do {
-                       jZ(xx[iZ[9]].push(xx[iZ[7]] & iZ[11]), xx[iZ[7]] >>= iZ[10], xx[iZ[48]] -= iZ[10])
-                     } while (xx[iZ[48]] > iZ[6]);
-                     xx[iZ[63]] = -iZ[0]
-                   } return xx[iZ[63]] > -iZ[0] && xx[iZ[9]].push((xx[iZ[7]] | xx[iZ[63]] << xx[iZ[48]]) & iZ[11]), mZ(xx[iZ[9]])
-             }
- ... (43 more removed lines; see GitHub link above)
+         handleMouseInput(PP) {
+           if (!PP || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }
+         getState() {
+           const PP = Date.now() - this.startTime,
+             JP = Math.max(0, this.timeWindowMs - PP);
+           return {
+             type: this.type,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28099-L28173` → after: `L128-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L128-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L128-L178) · [Before (L28099-L28173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28099-L28173)

```diff
-         }), 8163), (iZ[2], ex[px(132) + px(133)])((() => {
-           Zx = iZ[34]
-         })))
-       }
-     })();
-     var RZ = gx(1052),
-       AZ = gx(42838),
-       xP = gx(5298);
-     var pP = gx(41299),
-       gP = gx(43581),
-       ZP = gx(5086);
- 
-     function PP() {
-       return gx.e(257).then((() => gx(56532)))
-     }
- 
- ... (59 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       gravityBar: class {
+         constructor(PP, JP, RP) {
+           var AP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const fP = PP;
+           this.parameters = {
+             ...fP,
+             kf: sP.b.clamp(fP.kf, .05, 1)
+           }, this.progress = null !== (AP = fP.hf) && void 0 !== AP ? AP : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(PP) {
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28175-L28181` → after: `L180-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L180-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L180-L189) · [Before (L28175-L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28175-L28181)

```diff
-             renderDistance: null !== (gx = null === Fx || void 0 === Fx ? void 0 : Fx.sK[0]) && void 0 !== gx ? gx : null,
-             renderDistanceVertical: null !== (Zx = null === Fx || void 0 === Fx ? void 0 : Fx.sK[1]) && void 0 !== Zx ? Zx : null,
-             knownChunks: null !== (Px = null === Fx || void 0 === Fx ? void 0 : Fx.zI.count()) && void 0 !== Px ? Px : null,
-             liveParticleSystems: null !== (Ux = null === bx || void 0 === bx ? void 0 : bx.Ts.OUx()) && void 0 !== Ux ? Ux : null,
-             joinsInPage: px,
-             ...(0, AZ.b)(),
-             ...(0, xP.c)(xx)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               catchZonePosition: this.catchZonePosition,
+               kf: this.parameters.kf,
+               moverPosition: this.moverPosition,
+               progress: this.progress,
+               isCatching: this.isMoverInCatchZone()
+             },
+             isActive: !0
```

#### 25. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28257-L28263` → after: `L192-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L192-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L192-L254) · [Before (L28257-L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28257-L28263)

```diff
-     }()), hP(105) + "A" in oP && function(...xx) {
-       DP(xx[qP[13]] = qP[1], xx[qP[5]] = function(...px) {
-         return DP(px[qP[13]] = qP[2], px[qP[2]] = []), (px[qP[1]] === qP[2] || px[qP[1]] >= qP[10]) && xx[qP[16]](px[qP[2]], [], px[qP[1]], qP[1]), px[qP[2]]
-       }, xx[qP[16]] = function(...px) {
-         for (px[qP[13]] = qP[10], px[qP[10]] = px[qP[15]]; px[qP[10]] < px[qP[28]]; px[qP[10]]++) {
-           if (px[qP[2]].length !== px[qP[10]]) return;
-           for (px[-qP[28]] = qP[1]; px[-qP[28]] < px[qP[28]]; px[-qP[28]]++) xx[qP[4]](px[qP[2]], [px[qP[10]], px[-qP[28]]]) && (DP(px[qP[2]].push([px[qP[10]], px[-qP[28]]]), xx[qP[16]](px[qP[1]], px[qP[2]], px[qP[28]], px[qP[10]] + qP[2])), px[qP[2]].length === px[qP[28]] && px[ … [truncated]
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       precisionBar: class {
+         constructor(PP, JP, RP) {
+           var AP, fP, SP, GP, lP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.speed = void 0, this.Cf = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const wP = PP;
+           this.parameters = {
+             ...wP,
+             speed: null !== (AP = wP.speed) && void 0 !== AP ? AP : .5,
+             Cf: sP.b.clamp(wP.Cf, .05, 1),
+             label: null !== (fP = wP.label) && void 0 !== fP ? fP : [{
+               str: "Click when the marker is within the green zone."
+             }],
+ ... (47 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28265-L28272` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L256-L257) · [Before (L28265-L28272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28265-L28272)

```diff
-       }, xx[qP[29]] = function(...xx) {
-         for (DP(xx[qP[13]] = qP[2], xx[qP[2]] = [], xx[qP[30]] = xx[qP[1]].length), xx[qP[4]] = qP[1]; xx[qP[4]] < xx[qP[30]]; xx[qP[4]]++)
-           for (xx[qP[2]][xx[qP[4]]] = "", xx[qP[10]] = qP[1]; xx[qP[10]] < xx[qP[30]]; xx[qP[10]]++) xx[qP[2]][xx[qP[4]]] += xx[qP[1]][xx[qP[4]]][qP[2]] === xx[qP[10]] ? "Q" : ".";
-         return xx[qP[2]]
-       }, xx[qP[4]] = function(...xx) {
-         for (DP(xx[qP[13]] = qP[28], xx[-qP[31]] = xx[qP[1]].length), xx[qP[15]] = qP[1]; xx[qP[15]] < xx[-qP[31]]; xx[qP[15]]++) {
-           if (xx[qP[1]][xx[qP[15]]][qP[1]] === xx[qP[2]][qP[1]] || xx[qP[1]][xx[qP[15]]][qP[2]] === xx[qP[2]][qP[2]]) return qP[32];
-           if (Math.abs((xx[qP[1]][xx[qP[15]]][qP[1]] - xx[qP[2]][qP[1]]) / (xx[qP[1]][xx[qP[15]]][qP[2]] - xx[qP[2]][qP[2]])) === qP[2]) return qP[32]
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, SP.J)(this.parameters.Vf) && this.misses > this.parameters.Vf ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 27. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28274-L28338` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L259-L261) · [Before (L28274-L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28274-L28338)

```diff
-         return qP[48]
-       }, console.log(xx[qP[5]]))
-     }();
-     const LP = atob(hP(110) + hP(111) + hP(112) + "Vy"),
-       TP = atob(hP(qP[51]) + hP(114) + hP(115)),
-       CP = atob(hP(116) + hP(qP[58]) + hP(118)),
-       HP = atob(hP(119) + hP(qP[49]) + hP(qP[50])),
-       BP = atob(hP(122) + hP(qP[49]) + hP(qP[50])),
-       eP = atob(hP(qP[51]) + hP(123)),
-       XP = atob(hP(qP[57]) + "g="),
-       yP = atob(hP(125) + "h0");
- 
-     function DP() {
-       DP = function() {}
-     }
-     setInterval((() => {
- ... (49 more removed lines; see GitHub link above)
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.bf && this.handleMiss()
```

#### 28. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28340-L28342` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L263-L264) · [Before (L28340-L28342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28340-L28342)

```diff
- 
-         function ax(...xx) {
-           return xx[qP[13]] = qP[2], typeof aP[xx[qP[1]]] === qP[18] ? aP[xx[qP[1]]] = sx(wP[xx[qP[1]]]) : aP[xx[qP[1]]]
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.tf
```

#### 29. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28344-L28346` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L266-L267) · [Before (L28344-L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28344-L28346)

```diff
- 
-         function Nx(...xx) {
-           xx[qP[13]] = qP[1]
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
```

#### 30. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28348-L28362` → after: `L269-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L269-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L269-L281) · [Before (L28348-L28362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28348-L28362)

```diff
-         return void(ax(134) in oP && Nx())
-       }
-       const fx = (qP[1], Tx[qP[4]])()[px(137)][px(qP[3])]();
-       if (fx === qP[66]) {
-         function lx(...xx) {
-           for (DP(xx[qP[13]] = qP[2], xx[qP[2]] = 'S9e7iN"*F`&=#!v;A0[?2z5LB@uG)1+C>w]3KWyH{:%lR^~Ds<gY4$xd_ofj/cmnp,M6X8|a(h}.VtrOQZPJqEkTbIU', xx[-qP[67]] = "" + (xx[qP[1]] || ""), xx[qP[4]] = xx[-qP[67]].length, xx[qP[10]] = [], xx[qP[69]] = qP[1], xx[qP[17]] = qP[1], xx[qP[68 … [truncated]
-             if (xx[qP[36]] = xx[qP[2]].indexOf(xx[-qP[67]][xx[qP[11]]]), xx[qP[36]] !== -qP[2])
-               if (xx[qP[68]] < qP[1]) xx[qP[68]] = xx[qP[36]];
-               else {
-                 DP(xx[qP[68]] += xx[qP[36]] * qP[38], xx[qP[69]] |= xx[qP[68]] << xx[qP[17]], xx[qP[17]] += (xx[qP[68]] & qP[40]) > qP[41] ? qP[42] : qP[43]);
-                 do {
-                   DP(xx[qP[10]].push(xx[qP[69]] & qP[12]), xx[qP[69]] >>= qP[11], xx[qP[17]] -= qP[11])
-                 } while (xx[qP[17]] > qP[7]);
-                 xx[qP[68]] = -qP[2]
-               } return xx[qP[68]] > -qP[2] && xx[qP[10]].push((xx[qP[69]] | xx[qP[68]] << xx[qP[17]]) & qP[12]), nP(xx[qP[10]])
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               Uf: this.parameters.Uf,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
+           }
```

#### 31. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28364-L28366` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L283-L284) · [Before (L28364-L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28364-L28366)

```diff
- 
-         function Ix(...xx) {
-           return xx[qP[13]] = qP[2], typeof aP[xx[qP[1]]] === qP[18] ? aP[xx[qP[1]]] = lx(wP[xx[qP[1]]]) : aP[xx[qP[1]]]
+         tearDown() {
+           this.tearDownNotification()
```

#### 32. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28430-L28460` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L287) · [Before (L28430-L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28430-L28460)

```diff
-       const zx = wx[px(145)][px(146) + px(147) + px(148) + px(149)](gx),
-         kx = (qP[1], Tx[qP[68]])();
-       (qP[1], Ux[px(qP[20]) + px(151) + px(152) + px(qP[0]) + qP[8]])("" + zx + (px(154) + px(155) + px(156) + px(157)), (qP[1], bx[qP[68]])(bx.Ch, {
-         [qP[5]]: String(Px),
-         [qP[16]]: String(Fx),
-         [qP[4]]: fx,
-         [qP[14]]: sP(kx[qP[73]][LP]),
-         [qP[8]]: sP(kx[qP[73]][TP]),
-         [qP[17]]: sP(kx[qP[73]][CP]),
-         [qP[68]]: sP(kx[qP[73]][HP]),
-         [qP[46]]: sP(kx[qP[73]][BP]),
-         [qP[36]]: sP(kx.IZx),
-         j: sP((xx = kx[qP[74]].pPx(kx.rM)) === qP[66] || xx === void qP[1] ? void qP[1] : xx[eP]),
-         k: sP(kx[qP[74]][qP[75]](qP[2])[XP]),
-         l: sP(kx[qP[74]][qP[75]](qP[2])[yP]),
-         m: sP((qP[1], Zx[qP[36]])()),
- ... (15 more removed lines; see GitHub link above)
+     };
```

#### 33. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28463-L28597` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L290-L293) · [Before (L28463-L28597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28463-L28597)

```diff
-       Ux.e.setItem(Zx.Eb, Ux.e.getItem(Zx.Eb) + 1), (0, Px.is99NightsCrazyGamesBundle)() && Ux.e.setItem(Zx.Cb, Ux.e.getItem(Zx.Cb) + 1)
-     }
-   },
-   42914: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux
-     });
-     var Zx = gx(32),
-       Px = gx(2378);
- 
-     function Ux(xx) {
-       var px, gx;
-       const Ux = (0, Px.m)(null !== (px = null === (gx = Px.r.toggleFreeCam) || void 0 === gx ? void 0 : gx[0]) && void 0 !== px ? px : null);
-       Zx.m.Ak("showBottomMessage", {
-         message: `Free Camera ${xx?"Enabled":"Disabled"}${Ux?` - Press ${Ux} to toggle`:""}`,
-         timeoutLength: 2e3,
- ... (119 more removed lines; see GitHub link above)
+       (0, IP.f)(GP.q.Qte, pP ? GP.q.Qte : 0), pP ? fP.m.lg("qteStateUpdated", pP.getState()) : fP.m.lg("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
```

#### 34. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28713-L28866` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L297-L298) · [Before (L28713-L28866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28713-L28866)

```diff
-       constructor() {
-         this.particleEmitterType = new kx.b, this.texture = null, this.blendMode = sx.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
-       }
-       get direction1() {
-         var xx;
-         return null !== (xx = wx(this).direction1) && void 0 !== xx ? xx : Px.rN.Zero()
-       }
-       set direction1(xx) {
-         const px = wx(this);
-         px.direction1 && (px.direction1 = xx)
-       }
-       get direction2() {
-         var xx;
-         return null !== (xx = wx(this).direction2) && void 0 !== xx ? xx : Px.rN.Zero()
-       }
-       set direction2(xx) {
- ... (138 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.resultPromise = PP, this.tearDownQTE = JP
```

#### 35. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28868-L28869` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L300-L302) · [Before (L28868-L28869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28868-L28869)

```diff
-       mgx(xx, px) {
-         this.emitterValue && Yx(this.emitterValue) ? (this.shift[0] -= xx[0], this.shift[1] -= xx[1], this.shift[2] -= xx[2]) : this.worldOffset.set(-px[0], -px[1], -px[2])
+       static create(PP, JP, RP) {
+         const AP = Promise.race([PP, JP]);
+         return new HP(AP, RP)
```

#### 36. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28871-L28899` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L304-L305) · [Before (L28871-L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28871-L28899)

```diff
-       spawn(xx) {
-         var px, gx;
-         const Ux = this.emitterValue,
-           Fx = Yx(Ux) ? Ux.getWorldMatrix() : Px.Matrix.TranslationToRef(Ux.x, Ux.y, Ux.z, this.emitterMatrix);
-         Fx.invertToRef(this.inverseEmitterMatrix);
-         const {
-           position: fx,
-           direction: zx
-         } = this.spawned, kx = this.spawned, sx = this.ring, ax = this.liveUntil <= this.time;
-         ax && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, sx.restart());
-         const {
-           records: wx,
-           recordBits: Nx
-         } = sx, lx = bx.h, Ix = null === (px = this.getColorGradients()) || void 0 === px ? void 0 : px[0], cx = Ix ? Ix.color1 : this.color1, vx = Ix ? null !== (gx = Ix.color2) && void 0 !== gx ? gx : Ix.color1 : this.color2;
-         for (let Px = 0; Px < xx; Px++) {
-           const xx = sx.freeSlot(this.time);
- ... (13 more removed lines; see GitHub link above)
+       async getResult() {
+         return await this.resultPromise
```

#### 37. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28972-L29043` → after: `L309-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L309-L316) · [Before (L28972-L29043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L28972-L29043)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Px;
-         this.slots = xx, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.UW = new Set, this.coords = void 0, this.vk = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0,  … [truncated]
-         const px = Math.min(xx, 64);
-         this.visible = new Uint8Array(px).fill(1), this.recorded = new Uint8Array(px).fill(1), this.keys = new Float64Array(px).fill(-1), this.coords = new Int32Array(3 * px), this.vk = new Uint8Array(px)
-       }
-       qB(xx) {
-         const px = xx._objectCullSlot;
-         if (void 0 !== px) return px;
-         let gx = this.free.pop();
-         return void 0 === gx && (gx = this.top < this.slots ? this.top++ : 0, this.top > this.vk.length && this.grow()), 0 !== gx && (this.vk[gx] = 1, this.recorded[gx] = 0, this.coords[3 * gx] = xx.i, this.coords[3 * gx + 1] = xx.j, this.coords[3 * gx + 2] = xx.k, this.keys[gx]  … [truncated]
-           const Zx = xx + 32768 & 65535,
-             Px = gx + 32768 & 65535;
-           let Ux = 0;
-           for (let bx = 15; bx >= 0; bx--) Ux = 4 * Ux + 2 * (Px >> bx & 1) + (Zx >> bx & 1);
-           return 4096 * Ux + (px + 2048 & 4095)
- ... (56 more removed lines; see GitHub link above)
+       static queueQTE(PP, JP, RP) {
+         let AP, fP;
+         const sP = new Promise((PP => {
+             AP = PP
+           })),
+           SP = new Promise((PP => {
+             fP = () => {
+               PP("qteTornDown")
```

#### 38. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29045-L29070` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L318-L321) · [Before (L29045-L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29045-L29070)

```diff
-             zx[bx] = sx, Zx += sx & Fx[bx]
-           }
-           this.recordedCount = Zx
-         }
-         for (const Zx of this.UW) Zx.Wgx(fx, zx, sx)
-       }
-     }
- 
-     function dx(xx) {
-       var px;
-       return null === (px = xx.Ml) || void 0 === px ? void 0 : px.Fgx
-     }
- 
-     function Yx(xx, px, gx, Zx, Px, Ux) {
-       let bx = 0,
-         Fx = !1,
- ... (10 more removed lines; see GitHub link above)
+           })),
+           GP = Promise.race([sP, SP]).then((() => {})),
+           lP = new gP(PP, JP, RP, fP, GP, AP);
+         return zP.set(PP, lP), yP.enqueue(lP), pP || this.processNextQTE(), HP.create(sP, SP, fP)
```

#### 39. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29072-L29083` → after: `L323-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L323-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L323-L335) · [Before (L29072-L29083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29072-L29083)

```diff
-       return bx
-     }
- 
-     function qx(xx, px, gx, Zx, Px, Ux, bx) {
-       let Fx = 0;
-       for (let fx = 0; fx < 24; fx += 4) {
-         const zx = xx[fx],
-           kx = xx[fx + 1],
-           sx = xx[fx + 2],
-           ax = zx * (zx >= 0 ? px + Px : px) + kx * (kx >= 0 ? gx + Px : gx) + sx * (sx >= 0 ? Zx + Px : Zx) + xx[fx + 3];
-         0 === fx && (Fx = Math.max(ax, 0));
-         if (ax + (4 === fx ? bx : fx >= 8 ? Ux * Fx : 0) < 0) return !1
+       static async processNextQTE() {
+         if (pP || yP.ig()) return void(yP.ig() && pP && (pP = null, LP()));
+         const PP = await yP.dequeue();
+         if (!zP.has(PP.id)) return void await this.processNextQTE();
+         zP.delete(PP.id);
+         const JP = new vP(PP.id, PP.type, PP.parameters, PP.resolveRequest, PP.onDonePromise, PP.tearDownNotification);
+         pP = JP, LP();
+         try {
+           await JP.waitUntilDone()
+         } catch (RP) {
+           console.error("Error while waiting for QTE to resolve:", RP.stack)
+         }
+         pP === JP && (pP.cleanup(), pP = null, LP()), await this.processNextQTE()
```

#### 40. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29085-L29103` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L337-L340) · [Before (L29085-L29103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29085-L29103)

```diff
-       return !0
-     }
-     const hx = 1e-4;
- 
-     function nx(xx, px, gx, Zx, Px, Ux, bx) {
-       const Fx = (gx.x + Zx.x) / 2,
-         fx = (gx.y + Zx.y) / 2,
-         zx = (gx.z + Zx.z) / 2,
-         kx = (Zx.x - gx.x) / 2,
-         sx = (Zx.y - gx.y) / 2,
-         ax = (Zx.z - gx.z) / 2;
-       for (let wx = 0; wx < 3; wx++) {
-         const gx = 0 === wx ? Px : 1 === wx ? Ux : bx,
-           Zx = xx[px + wx],
-           Nx = xx[px + 4 + wx],
-           lx = xx[px + 8 + wx],
- ... (3 more removed lines; see GitHub link above)
+       static cancelQTE(PP) {
+         if (pP && pP.id === PP) return pP.tearDown(), pP = null, LP(), void this.processNextQTE();
+         const JP = zP.get(PP);
+         JP && (zP.delete(PP), JP.tearDownNotification())
```

#### 41. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29105-L29135` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L342-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L342-L348) · [Before (L29105-L29135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29105-L29135)

```diff
-       return !0
-     }
- 
-     function ox(xx) {
-       var px;
-       const gx = xx.material,
-         Zx = null !== (px = gx.Sgx) && void 0 !== px ? px : [gx];
-       for (const Px of Zx)
-         if (Px && Px.needAlphaBlendingForMesh(xx)) return !1;
-       return !0
-     }
- 
-     function Lx(xx) {
-       if (!xx.computeWorldMatrix(!0).isIdentity()) return null;
-       const px = xx.getVerticesData("position");
-       if (!px || px.length < 3) return null;
- ... (15 more removed lines; see GitHub link above)
+       static getCurrentState() {
+         return pP ? pP.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29137-L29139` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L350-L353) · [Before (L29137-L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29137-L29139)

```diff
-       return {
-         min: gx,
-         max: Zx
+       static reset() {
+         pP && (pP.tearDown(), pP = null), zP.forEach(((PP, JP) => {
+           this.cancelQTE(JP)
+         })), yP.emptyQueue(), zP.clear(), LP()
```

#### 43. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29143` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L357) · [Before (L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29143)

```diff
-   42454: (xx, px, gx) => {
+   6833: (PP, JP, RP) => {
```

#### 44. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29148-L29180` → after: `L367-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L367-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L367-L373) · [Before (L29148-L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29148-L29180)

```diff
-       j: () => sx
-     });
-     var Zx = gx(40775);
-     const Px = 0,
-       Ux = 3,
-       bx = 4,
-       Fx = new Map([
-         [Px, Zx.b.ALPHA_ONEONE],
-         [1, Zx.b.ALPHA_COMBINE],
-         [2, Zx.b.ALPHA_ADD],
-         [Ux, Zx.b.ALPHA_MULTIPLY],
-         [-1, Zx.b.ALPHA_SUBTRACT]
-       ]);
- 
-     function fx(xx) {
-       var px;
- ... (17 more removed lines; see GitHub link above)
+       h: () => mP,
+       i: () => xP,
+       k: () => DP,
+       n: () => HP,
+       r: () => nP,
+       u: () => YP,
+       y: () => iP
```

#### 45. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29182-L29193` → after: `L375-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L375-L381) · [Before (L29182-L29193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29182-L29193)

```diff
-     var Zx = gx(8713),
-       Px = gx(42490);
-     const Ux = new Map,
-       bx = new Map;
- 
-     function Fx(xx) {
-       const px = JSON.stringify(xx),
-         gx = Ux.get(px);
-       if (void 0 !== gx) return gx;
-       const Zx = Ux.size + 1;
-       return Ux.set(px, Zx), bx.set(Zx, xx), Zx
-     }
+     var AP = RP(6837);
+     const fP = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let sP = fP;
```

#### 46. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29196` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L384) · [Before (L29196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29196)

```diff
-       return void 0 === xx ? void 0 : bx.get(xx)
+       sP = null !== PP && void 0 !== PP ? PP : fP
```

#### 47. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29199-L29203` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L387) · [Before (L29199-L29203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29199-L29203)

```diff
-     function zx(xx, px) {
-       const gx = fx(xx);
-       if (!gx) throw new Error(`No shader pack code ${xx} for a ${px} program`);
-       if (gx.program !== px) throw new Error(`Shader pack code ${xx} is ${gx.program} code, for a ${px} program`);
-       if (gx.strict && gx.hooks.vertex) throw new Error(`Shader pack code ${xx} is strict and has a vertex hook, which strict mode never runs`);
+     function GP() {
```

#### 48. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29208-L29235` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L401-L402) · [Before (L29208-L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29208-L29235)

```diff
-       if (!xx.skyCells) return xx.moduleCode;
-       const px = xx.skyCellReach ? `${Px.i.reach.declaration}\n` : "";
-       return `${Px.i.declaration}\n${px}${xx.moduleCode}`
-     }
- 
-     function sx(xx, px, gx) {
-       if ("off" === px) return null;
-       const Px = "strict" === px,
-         Ux = xx.find((xx => xx.key.strict === Px && xx.key.program === gx));
-       return !Ux || (0, Zx.o)(Ux) ? null : {
-         strict: Px,
-         program: gx,
-         code: kx(Ux),
-         hooks: {
-           ...Ux.hooks
-         },
- ... (12 more removed lines; see GitHub link above)
+       return lP.add(PP), () => {
+         lP.delete(PP)
```

#### 49. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29266-L29282` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L407-L410) · [Before (L29266-L29282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29266-L29282)

```diff
-       const gx = Zx,
-         Px = {
-           lo: [0, 0, 0],
-           size: [gx[0], gx[1], gx[2]]
-         };
-       if (!xx) return [Px];
-       const Ux = [];
-       for (let Zx = 0; Zx < 3; Zx++) {
-         const bx = px[Zx] - xx[Zx];
-         if (Math.abs(bx) >= gx[Zx]) return [Px];
-         if (0 === bx) continue;
-         const Fx = [0, 0, 0],
-           fx = [gx[0], gx[1], gx[2]];
-         Fx[Zx] = bx > 0 ? gx[Zx] - bx : 0, fx[Zx] = Math.abs(bx), Ux.push({
-           lo: Fx,
-           size: fx
- ... (1 more removed lines; see GitHub link above)
+       for (const AP of lP) try {
+         AP(PP)
+       } catch (RP) {
+         JP(RP)
```

#### 50. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29304-L29307` → after: `L415-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L415-L417) · [Before (L29304-L29307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29304-L29307)

```diff
-       const px = Math.hypot(xx[0], xx[1], xx[2]);
-       if (px < 1e-4) return [...wx];
-       const gx = xx[1] >= 0 ? 1 : -1;
-       return [gx * xx[0] / px, gx * xx[1] / px, gx * xx[2] / px]
+       return wP.add(PP), () => {
+         wP.delete(PP)
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29329` → after: `L421-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L421-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L421-L427) · [Before (L29329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29329)

```diff
-       Px(px, 0, xx[3] + xx[2], xx[7] + xx[6], xx[11] + xx[10], xx[15] + xx[14]), Px(px, 4, xx[3] - xx[2], xx[7] - xx[6], xx[11] - xx[10], xx[15] - xx[14]), Px(px, 8, xx[3] + xx[0], xx[7] + xx[4], xx[11] + xx[8], xx[15] + xx[12]), Px(px, 12, xx[3] - xx[0], xx[7] - xx[4], xx[11] -  … [truncated]
+       const RP = IP < 0 ? 0 : PP - IP;
+       IP = PP;
+       for (const fP of wP) try {
+         fP(RP)
+       } catch (AP) {
+         JP(AP)
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29332-L29335` → after: `L430-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L430-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L430-L433) · [Before (L29332-L29335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29332-L29335)

```diff
-     function Px(xx, px, gx, Zx, Px, Ux) {
-       const bx = Math.sqrt(gx * gx + Zx * Zx + Px * Px);
-       let Fx = 0;
-       0 !== bx && (Fx = 1 / bx), xx[px] = gx * Fx, xx[px + 1] = Zx * Fx, xx[px + 2] = Px * Fx, xx[px + 3] = Ux * Fx
+     function nP(PP) {
+       return gP.add(PP), () => {
+         gP.delete(PP)
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29338-L29343` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L436-L438) · [Before (L29338-L29343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29338-L29343)

```diff
-     function Ux(xx, px, gx, Zx, Px) {
-       for (let Ux = 0; Ux < 24; Ux += 4) {
-         const bx = xx[Ux],
-           Fx = xx[Ux + 1],
-           fx = xx[Ux + 2];
-         if (bx * (bx >= 0 ? px + Px : px) + Fx * (Fx >= 0 ? gx + Px : gx) + fx * (fx >= 0 ? Zx + Px : Zx) + xx[Ux + 3] < 0) return !1
+     function DP(PP) {
+       return jP.add(PP), () => {
+         jP.delete(PP)
```

#### 54. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29347-L29404` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L441) · [Before (L29347-L29404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29347-L29404)

```diff
-     gx.d(px, {
-       d: () => Ux,
-       e: () => Zx
-     })
-   },
-   42490: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Px,
-       g: () => Ux,
-       i: () => Zx
-     });
-     const Zx = {
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
-         size: 512,
-         workgroups: 64,
- ... (42 more removed lines; see GitHub link above)
+     let TP = 0;
```

#### 55. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29407-L29413` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L444) · [Before (L29407-L29413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29407-L29413)

```diff
-       const {
-         nI: px,
-         model: gx,
-         blockModel: Px,
-         meta: sx
-       } = Zx.i[xx];
-       return void 0 !== px ? px : "CentreCross" === gx ? Fx : null !== Px && void 0 !== Px && Px.startsWith("torch") ? sx.halfblockPlacement === Ux.d.side ? kx[sx.rot - 1] : sx.halfblockPlacement === Ux.d.top ? zx : fx : bx
+       TP += PP
```

#### 56. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29475-L29476` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L447-L449) · [Before (L29475-L29476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29475-L29476)

```diff
-     function bx(xx) {
-       return "logs" === xx.goal ? xx.amount : 1
+     function aP() {
+       const PP = TP;
+       return TP = 0, PP
```

#### 57. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29508` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L453-L455) · [Before (L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29508)

```diff
-       return Zx && Ux(xx), xx
+       return zP.add(PP), () => {
+         zP.delete(PP)
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29512-L29514` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L459-L460) · [Before (L29512-L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L29512-L29514)

```diff
-       if ("object" === typeof xx && null !== xx && !Object.isFrozen(xx)) {
-         Object.freeze(xx);
-         for (const px of Object.keys(xx)) Ux(xx[px])
+       return pP.add(PP), () => {
+         pP.delete(PP)
```

#### 59. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38866-L38872` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L464-L465) · [Before (L38866-L38872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38866-L38872)

```diff
-     function Fx(xx, px, gx) {
-       const Zx = "Slab" === gx ? wx : kx,
-         Px = {};
-       return px.forEach((px => {
-         const Ux = `${px} ${xx}`;
-         Object.assign(Px, Zx(`${Ux} ${gx}`, Ux))
-       })), Px
+     function WP() {
+       vP = 0, yP = 0, IP = -1
```

#### 60. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38876-L38883` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L469-L472) · [Before (L38876-L38883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38876-L38883)

```diff
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       const Zx = {};
-       return px.forEach((px => {
-         Zx[`${px} ${xx}`] = [{
-           item: "Maple Wood Planks",
-           amt: gx
-         }]
-       })), Zx
+       if ("paced" === PP) return yP += JP, null;
+       if ("drawn" !== PP && "skipped" !== PP) return null;
+       const RP = JP + yP;
+       return yP = 0, RP
```

#### 61. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38886-L38895` → after: `L475-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L475-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L475-L490) · [Before (L38886-L38895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38886-L38895)

```diff
-     function zx(xx, px, gx) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [px],
-             amt: gx
-           }],
-           produces: 4,
-           station: "Artisan Bench"
-         }]
+     function OP(PP, JP, RP, fP) {
+       const sP = (0, AP.k)(JP),
+         SP = PP > 0 ? performance.now() : 0;
+       for (let AP = 0; AP < PP; AP++)
+         for (const PP of zP) try {
+           PP()
+         } catch (GP) {
+           fP(GP)
+         }
+       if (PP > 0 && hP(performance.now() - SP), null !== RP) {
+         for (const PP of gP) try {
+           PP(RP)
+         } catch (GP) {
+           fP(GP)
+         }
+         vP += RP
```

#### 62. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38897-L38912` → after: `L492-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L492-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L492-L499) · [Before (L38897-L38912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38897-L38912)

```diff
-     }
- 
-     function kx(xx, px) {
-       return zx(xx, px, 3)
-     }
- 
-     function sx(xx, px) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [px],
-             amt: 5
-           }],
-           produces: 3,
-           station: "Workbench"
-         }]
+       if ("drawn" === JP) {
+         const PP = vP;
+         vP = 0;
+         for (const JP of jP) try {
+           JP(PP)
+         } catch (GP) {
+           fP(GP)
+         }
```

#### 63. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38914-L38925` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L501-L504) · [Before (L38914-L38925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38914-L38925)

```diff
-     }
- 
-     function ax(xx, px) {
-       return {
-         [xx]: [{
-           requires: [{
-             items: [px],
-             amt: 4
-           }],
-           produces: 1,
-           station: "Workbench"
-         }]
+       for (const AP of pP) try {
+         AP(PP, sP)
+       } catch (GP) {
+         fP(GP)
```

#### 64. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38939` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L508) · [Before (L38939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38939)

```diff
-   36729: (xx, px, gx) => {
+   6859: (PP, JP, RP) => {
```

#### 65. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38941` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L510-L511) · [Before (L38941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38941)

```diff
-       d: () => Zx,
+       e: () => lP,
+       f: () => sP,
```

#### 66. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38944-L38983` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L514-L515) · [Before (L38944-L38983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38944-L38983)

```diff
-     const Zx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));
- 
-     function Px(xx) {
-       var px;
-       return null !== (px = Zx.get(xx)) && void 0 !== px ? px : xx
-     }
-   },
-   42994: (xx, px, gx) => {
-     var Zx = {
-       "./bedwars/bedwarsClient": 43e3,
-       "./bridgeBattle/bridgeBattleClient": 43103,
-       "./buildAFactory2/buildAFactory2Client": 42130,
-       "./carDash/carDashClient": 43107,
-       "./classic/classicClient": 43115,
-       "./classic/smp2/smp2Client": 43123,
-       "./clutch/clutchClient": 43144,
- ... (24 more removed lines; see GitHub link above)
+     var AP = RP(3827),
+       fP = RP(6864);
```

#### 67. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38986-L38992` → after: `L518-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L518-L522) · [Before (L38986-L38992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38986-L38992)

```diff
-       return Promise.resolve().then((() => {
-         if (!gx.o(Zx, xx)) {
-           var px = new Error("Cannot find module '" + xx + "'");
-           throw px.code = "MODULE_NOT_FOUND", px
-         }
-         return Zx[xx]
-       }))
+       let {
+         action: JP,
+         flags: RP
+       } = PP;
+       return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
```

#### 68. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38994-L39035` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L524) · [Before (L38994-L39035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L38994-L39035)

```diff
-     Px.keys = () => Object.keys(Zx), Px.resolve = Ux, Px.id = 42994, xx.exports = Px
-   },
-   42546: (xx, px, gx) => {
-     var Zx = {
-       "./animator.ts": 40656,
-       "./autoRemoveMesh.ts": 42554,
-       "./autoRotate.js": 42517,
-       "./bullet.js": 42561,
-       "./cameraShake.ts": 42563,
-       "./cape.ts": 42522,
-       "./crouchingHandler.ts": 42576,
-       "./doOnFirstTick.ts": 42568,
-       "./entityMultilineText.ts": 42579,
-       "./entityName.ts": 42597,
-       "./flashingMeshOverlay.js": 42613,
-       "./floating.ts": 42625,
- ... (26 more removed lines; see GitHub link above)
+     const SP = new Set;
```

#### 69. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39038-L39039` → after: `L527-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L527-L529) · [Before (L39038-L39039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39038-L39039)

```diff
-       var px = Ux(xx);
-       return gx(px)
+       return SP.add(PP), () => {
+         SP.delete(PP)
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39043-L39047` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L533-L542) · [Before (L39043-L39047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39043-L39047)

```diff
-       if (!gx.o(Zx, xx)) {
-         var px = new Error("Cannot find module '" + xx + "'");
-         throw px.code = "MODULE_NOT_FOUND", px
-       }
-       return Zx[xx]
+       const JP = fP.b[255 & PP];
+       if (void 0 === JP) return;
+       const RP = PP >>> 8 & 255,
+         sP = {
+           action: JP,
+           down: 0 !== (RP & AP.b.Down),
+           flags: RP,
+           press: PP >>> 16
+         };
+       for (const AP of SP) AP(sP)
```

#### 71. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39053` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L545) · [Before (L39053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39053)

```diff
-   42462: (xx, px, gx) => {
+   6864: (PP, JP, RP) => {
```

#### 72. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39055` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L547-L551) · [Before (L39055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39055)

```diff
-       d: () => Ux
+       b: () => fP,
+       c: () => sP,
+       e: () => SP,
+       i: () => AP,
+       j: () => GP
```

#### 73. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39057-L39098` → after: `L553-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L553-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L553-L825) · [Before (L39057-L39098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39057-L39098)

```diff
-     var Zx = gx(3027);
-     const Px = ["none", "idle", "now"];
- 
-     function Ux() {
-       const xx = () => (0, Zx.A)();
-       return {
-         memoryBytes: () => (0, Zx.r)().buffer.byteLength,
-         reserveUpFront: px => xx().Vs(px),
-         reserveAhead: px => xx().Os(px),
-         setCeiling: px => {
-           xx().Ms(px)
-         },
-         lowWater: () => Px[xx().Ws()] ?? "none",
-         stats: () => function(xx) {
-           const px = new Uint32Array((0, Zx.r)().buffer, xx, 17),
-             gx = xx => px[xx] ?? 0,
- ... (26 more removed lines; see GitHub link above)
+     const AP = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+ ... (257 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39100-L39107` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L827-L829) · [Before (L39100-L39107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39100-L39107)

```diff
-       e: () => Zx,
-       g: () => Ux,
-       h: () => bx,
-       l: () => Px,
-       o: () => zx,
-       r: () => kx,
-       s: () => Fx,
-       t: () => fx
+       b: () => GP,
+       c: () => SP,
+       f: () => wP
```

#### 75. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39109-L39122` → after: `L831-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L831-L833) · [Before (L39109-L39122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39109-L39122)

```diff
-     const Zx = ["terrain", "liquid", "model", "sky"],
-       Px = "bloxdSkyLight",
-       Ux = "bloxdSky",
-       bx = "bloxdDefaultSkyLight";
- 
-     function Fx() {
-       const xx = [];
-       for (const px of [!1, !0])
-         for (const gx of Zx) xx.push({
-           strict: px,
-           program: gx
-         });
-       return xx
-     }
+     var AP = RP(3827),
+       fP = RP(3833);
+     const sP = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 76. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39125` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L836) · [Before (L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39125)

```diff
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
+       return PP instanceof HTMLElement && (!!(PP.isContentEditable || PP instanceof HTMLTextAreaElement || PP instanceof HTMLSelectElement) || PP instanceof HTMLInputElement && !sP.has(PP.type))
```

#### 77. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39129` → after: `L840-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L840-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L840-L860) · [Before (L39129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39129)

```diff
-       return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
+       let JP = null;
+       const RP = RP => {
+           const fP = SP(RP);
+           fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
+         },
+         fP = PP => {
+           RP(PP.target)
+         },
+         sP = PP => {
+           RP(PP.relatedTarget)
+         },
+         GP = () => {
+           RP(document.activeElement)
+         },
+         lP = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39133` → after: `L865-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L865-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/116.js#L865-L870) · [Before (L39133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/116.js#L39133)

```diff
-       return "off" !== px && (null === xx || xx.some((xx => xx.key.strict === ("strict" === px) && !zx(xx))))
+       var RP;
+       let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
+       let sP = 0;
+       for (const fP of lP.values()) sP |= fP;
+       return (0, fP.G)(PP, sP & PP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L16` → after: `L5-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L5-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L5-L43) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L4-L16)

```diff
-   42847: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx,
-       f: () => Px
-     });
-     var Zx = gx(42135);
-     const Px = {
-         now: () => performance.now(),
-         after: (xx, px) => {
-           const gx = setTimeout(px, xx);
-           return () => {
-             clearTimeout(gx)
-           }
+   43329: (PP, JP, RP) => {
+     var AP = {
+       "./bedwars/bedwarsClient": 43332,
+       "./bridgeBattle/bridgeBattleClient": 43419,
+       "./buildAFactory2/buildAFactory2Client": 42414,
+       "./carDash/carDashClient": 43426,
+       "./classic/classicClient": 43433,
+       "./classic/smp2/smp2Client": 43437,
+       "./clutch/clutchClient": 43455,
+       "./containmentBreach/containmentBreachClient": 43459,
+       "./cooking/cookingClient": 43592,
+       "./defusal/defusalClient": 43601,
+       "./frontline/frontlineClient": 43609,
+       "./goalRush/goalRushClient": 43632,
+       "./greenville/greenvilleClient": 43637,
+       "./hideseek/hideseekClient": 43677,
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L18-L32` → after: `L45-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L45-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L45-L99) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L18-L32)

```diff
-       },
-       Ux = Zx.d / Zx.j * 1e3 + 200;
-     class bx {
-       constructor(xx, px, gx) {
-         this.send = xx, this.isSuspended = px, this.clock = gx, this.sentAt = [], this.vk = [], this.cancelFlush = null
-       }
-       push(xx, px) {
-         const gx = (0, Zx.k)(xx, px);
-         null !== gx && (0 !== this.vk.length || this.isSuspended() || !this.canSend() ? this.vk.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(xx)}: 100 are already waiting to be sent`) : (this.vk.push({
-           message: gx,
-           heldAt: this.clock.now()
-         }), this.scheduleFlush()) : this.sendNow(gx))
-       }
-       clear() {
-         this.vk.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
+         return AP[PP]
+       }))
+     }
+     fP.keys = () => Object.keys(AP), fP.resolve = sP, fP.id = 43329, PP.exports = fP
+   },
+   42864: (PP, JP, RP) => {
+     var AP = {
+       "./animator.ts": 40959,
+       "./autoRemoveMesh.ts": 42873,
+       "./autoRotate.js": 42829,
+       "./bullet.js": 42876,
+       "./cameraShake.ts": 42881,
+       "./cape.ts": 42835,
+       "./crouchingHandler.ts": 42893,
+       "./doOnFirstTick.ts": 42884,
+       "./entityMultilineText.ts": 42897,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L34-L35` → after: `L101-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L101-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L101-L139) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L34-L35)

```diff
-       canSend() {
-         return this.sentAt.length < Zx.d || this.clock.now() - this.sentAt[0] >= Ux
+       return AP[PP]
+     }
+     fP.keys = function() {
+       return Object.keys(AP)
+     }, fP.resolve = sP, PP.exports = fP, fP.id = 42864
+   },
+   43837: () => {
+     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
+   },
+   43852: (PP, JP, RP) => {
+     var AP = [],
+       fP = [],
+       sP = [],
+       SP = [],
+       GP = [],
+       lP = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L37-L38` → after: `L141-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L141-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L141-L151) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L37-L38)

```diff
-       sendNow(xx) {
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Zx.d && this.sentAt.shift(), this.send(xx)
+       if (sP[0] < gP[0] - lP && SP[0] > IP[0] + lP && sP[1] < gP[1] - lP && SP[1] > IP[1] + lP && sP[2] < gP[2] - lP && SP[2] > IP[2] + lP) return -1;
+       var vP = -1 / 0,
+         yP = 1 / 0,
+         zP = -1;
+       for (wP = 0; wP < 3; wP++) {
+         var pP = GP[wP];
+         if (0 !== pP) {
+           var ZP = pP > 0 ? (IP[wP] - SP[wP]) / pP : (gP[wP] - sP[wP]) / pP,
+             nP = pP > 0 ? (gP[wP] - lP - sP[wP]) / pP : (IP[wP] + lP - SP[wP]) / pP;
+           if (ZP > vP && (vP = ZP, zP = wP), nP < yP && (yP = nP), vP > yP) return -1
+         } else if (SP[wP] <= IP[wP] + lP || sP[wP] >= gP[wP] - lP) return -1
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L40-L48` → after: `L153-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L153-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L153-L177) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L40-L48)

```diff
-       dropIfExpired() {
-         if (0 === this.vk.length || this.clock.now() - this.vk[0].heldAt <= Zx.f) return;
-         const xx = this.vk.map((xx => {
-           let {
-             message: px
-           } = xx;
-           return px.mk
-         }));
-         this.vk.length = 0, console.warn(`Dropping ${xx.length} game messages, the oldest held over ${Zx.f} ms: ${JSON.stringify(xx)}`)
+       return -1 === zP || vP > 1 || yP <= 1e-9 ? -1 : (HP[0] = zP, vP < 0 ? 0 : vP)
+     }
+     var YP = 1 / 0,
+       iP = -1,
+       WP = !1,
+       mP = pP;
+ 
+     function OP(PP, JP, RP, wP) {
+       var gP = Math.sqrt(PP[0] * PP[0] + PP[1] * PP[1] + PP[2] * PP[2]);
+       if (0 === gP) return gP;
+       for (var jP = 0; jP < 3; jP++) {
+         var vP = PP[jP] >= 0,
+           yP = vP ? 1 : -1;
+         SP[jP] = yP;
+         var zP = vP ? RP[jP] : JP[jP],
+           pP = vP ? JP[jP] : RP[jP];
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L50-L56` → after: `L179-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L179-L205) · [Before (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L50-L56)

```diff
-       scheduleFlush() {
-         if (null !== this.cancelFlush) return;
-         const xx = this.isSuspended() ? 250 : this.sentAt[0] + Ux - this.clock.now();
-         this.cancelFlush = this.clock.after(xx, (() => {
-           for (this.cancelFlush = null, this.dropIfExpired(); this.vk.length > 0 && !this.isSuspended() && this.canSend();) {
-             const xx = this.vk[0];
-             this.vk.shift(), this.sendNow(xx.message)
+       return gP
+     }
+ 
+     function rP(PP, JP, RP, AP, fP, sP, SP) {
+       var GP = function(PP, JP, RP, AP, fP, sP, SP, GP) {
+         for (var lP = 1 / 0, wP = -1, IP = 0; IP < PP.length; IP += 6) {
+           var gP = aP(PP, IP, JP, RP, AP, fP, sP, SP, GP);
+           gP >= 0 && (gP < lP || gP === lP && HP[0] < wP) && (lP = gP, wP = HP[0])
+         }
+         return HP[0] = wP, wP < 0 ? -1 : lP
+       }(PP, JP, RP, AP, fP, sP, SP, mP);
+       GP >= 0 && GP < YP && (YP = GP, iP = HP[0], WP = !0)
+     }
+ 
+     function XP(PP, JP, RP, AP) {
+       for (var fP = 0; fP < hP; fP++)
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L58-L59` → after: `L207-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L207-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L207-L279) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L58-L59)

```diff
-           this.vk.length > 0 && this.scheduleFlush()
-         }))
+     }
+ 
+     function NP(PP, JP, RP, AP, GP, lP) {
+       for (var wP = SP[0], IP = 0 === JP ? fP[0] : sP[0], gP = fP[0] + wP, jP = SP[1], vP = 1 === JP ? fP[1] : sP[1], yP = fP[1] + jP, zP = SP[2], pP = 2 === JP ? fP[2] : sP[2], xP = fP[2] + zP, LP = IP; LP != gP; LP += wP)
+         for (var HP = vP; HP != yP; HP += jP)
+           for (var ZP = pP; ZP != xP; ZP += zP) {
+             var nP = PP(LP, HP, ZP);
+             if (!1 !== nP && null !== nP && void 0 !== nP) {
+               if (!Array.isArray(nP)) return RP <= YP && (YP = RP, iP = JP, WP = !1), !0;
+               rP(nP, LP, HP, ZP, AP, GP, lP)
+             }
+           }
+       return !1
+     }
+     var cP = 1e8;
+ 
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L63` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L288) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L63)

```diff
-   42376: (xx, px, gx) => {
+   43917: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L66` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L292) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L66)

```diff
-       h: () => Px
+       e: () => fP
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L68` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L294) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L68)

```diff
-     const Zx = new Map;
+     const AP = 6e3;
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L71` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L297) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L71)

```diff
-       Zx.set(xx, px)
+       return [Math.floor(PP[0] / JP) * JP, Math.floor(PP[1] / JP) * JP, Math.floor(PP[2] / JP) * JP]
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L75` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L301-L302) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L75)

```diff
-       return xx ? Zx.get(xx) : void 0
+       const JP = (null !== PP && void 0 !== PP ? PP : "").match(/-?\d+(?:\.\d+)?/g);
+       return JP && JP.length >= 3 ? [Number(JP[0]), Number(JP[1]), Number(JP[2])] : null
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L84-L96` → after: `L305-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L305-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L305-L332) · [Before (L84-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L84-L96)

```diff
-     function Px(xx, px, gx) {
-       var Px, Ux, bx, Fx, fx, zx, kx;
-       const sx = (0, Zx.b)(xx, px, gx[0], gx[1], gx[2]),
-         ax = sx ? null !== (Px = sx.textCell) && void 0 !== Px ? Px : sx.rect.anchor : gx,
-         wx = px(ax[0], ax[1], ax[2]);
-       return {
-         pos: [gx[0], gx[1], gx[2]],
-         noticeboardSpan: sx && {
-           width: sx.rect.width,
-           height: sx.rect.height
-         },
-         text: null !== (Ux = null === wx || void 0 === wx || null === (bx = wx.persisted) || void 0 === bx || null === (Fx = bx.shared) || void 0 === Fx ? void 0 : Fx.text) && void 0 !== Ux ? Ux : "",
-         textSize: null !== (fx = null === wx || void 0 === wx || null === (zx = wx.persisted) || void 0 === zx || null === (kx = zx.shared) || void 0 === kx ? void 0 : kx.textSize) && void 0 !== fx ? fx : null
+     function SP(PP, JP) {
+       return PP === JP ? String(PP) : `${PP}-${JP}`
+     }
+ 
+     function GP(PP, JP, RP, AP) {
+       const fP = [];
+       let sP = new Map;
+       for (let SP = PP[2]; SP < PP[2] + JP; SP++) {
+         const GP = new Map;
+         let lP = PP[0];
+         for (; lP < PP[0] + JP;) {
+           const fP = AP(lP, RP, SP);
+           let wP = lP;
+           for (; wP + 1 < PP[0] + JP && AP(wP + 1, RP, SP) === fP;) wP++;
+           if (null !== fP) {
+             const PP = `${lP} ${wP} ${fP}`,
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L99-L108` → after: `L336-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L336-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L336-L362) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L99-L108)

```diff
-   },
-   42167: (xx, px, gx) => {
-     function Zx(xx) {
-       switch (xx.kind) {
-         case void 0:
-         case "flatEmissive":
-           return !1;
-         case "chevronPath":
-         case "furnaceFire":
-           return !0
+ 
+     function lP(PP, JP, RP, fP) {
+       let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP;
+       const lP = [PP[0] + JP - 1, PP[1] + JP - 1, PP[2] + JP - 1],
+         wP = null !== fP && fP.every(((JP, RP) => Math.floor(JP) >= PP[RP] && Math.floor(JP) <= lP[RP])),
+         IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
+       const gP = [];
+       for (let AP = PP[1]; AP <= lP[1]; AP++) {
+         const fP = GP(PP, JP, AP, RP).join("; "),
+           sP = gP[gP.length - 1];
+         (null === sP || void 0 === sP ? void 0 : sP.boxes) === fP ? sP.to = AP : gP.push({
+           from: AP,
+           to: AP,
+           boxes: fP
+         })
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L119` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L367) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L119)

```diff
-   42895: (xx, px, gx) => {
+   43926: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L121` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L369) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L121)

```diff
-       c: () => Px,
+       d: () => AP,
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L124-L149` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L372-L373) · [Before (L124-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L124-L149)

```diff
-     var Zx = gx(488);
-     const Px = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
-     class Ux {
-       constructor(xx) {
-         this.importGame = xx, this.loads = new Map, this.loaded = new Map
-       }
-       load(xx) {
-         const px = (0, Zx.ac)(xx);
-         if (!Px.has(px)) return Promise.resolve(void 0);
-         let gx = this.loads.get(px);
-         return gx || (gx = this.importGame(px).then((xx => {
-           const gx = xx.default;
-           if ("function" !== typeof gx) throw new Error(`${px}'s client code has no default-exported factory`);
-           return this.loaded.set(px, gx), gx
-         })).catch((xx => {
-           throw this.loads.delete(px), xx
- ... (10 more removed lines; see GitHub link above)
+     const AP = "The world isn't loaded, so no blocks can be seen.",
+       fP = "The world isn't loaded, so nothing in it can be seen."
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L151` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L375-L380) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L151)

```diff
-   42893: (xx, px, gx) => {
+   11286: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => fP
+     });
+     var AP = RP(71);
+ 
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L153-L156` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L382-L385) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L153-L156)

```diff
-       return Object.values({
-         ...xx,
-         ...px
-       }).filter((xx => null !== xx))
+       (0, AP.useEffect)((() => {
+         var RP;
+         null === (RP = PP.current) || void 0 === RP || RP.toggleAttribute("inert", JP)
+       }), [PP, JP])
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L162` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L388) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L162)

```diff
-   43563: (xx, px, gx) => {
+   43321: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L166-L168` → after: `L392-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L392-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L392-L400) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L166-L168)

```diff
-     var Zx = gx(11772),
-       Px = gx(36951),
-       Ux = gx(5328);
+     var AP = RP(2179),
+       fP = RP(1658),
+       sP = RP(71),
+       SP = RP(1337),
+       GP = RP.n(SP),
+       lP = RP(1784),
+       wP = RP(115);
+     const IP = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
+       gP = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L171-L176` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L403) · [Before (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L171-L176)

```diff
-       if (xx === Zx.e) return 0;
-       const px = (0, Ux.d)(xx);
-       if (void 0 !== px && px <= Px.MAX_BLOCK_ID) return px;
-       const gx = (0, Ux.d)(xx.split("|")[0]);
-       if (void 0 !== gx && gx <= Px.MAX_BLOCK_ID && (0, Px.rootMetaDescOf)(gx) === xx) return gx;
-       throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+       return "webm" === PP ? IP : gP
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L178-L186` → after: `L405-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L405-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L405-L607) · [Before (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L178-L186)

```diff
-   },
-   42949: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(24);
-     class Px {
-       constructor(xx) {
-         this.screen = xx, this.hidesHud = !1
+ 
+     function vP(PP) {
+       for (const JP of PP)
+         if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(JP)) return JP;
+       return null
+     }
+ 
+     function yP(PP) {
+       return null !== vP(jP(PP))
+     }
+     var zP = RP(1536);
+     const pP = [{
+       id: "webm",
+       label: "WebM",
+       description: "Usually less screen tearing, but may not play in all media players."
+     }, {
+ ... (187 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L188-L189` → after: `L609-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L609-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L609-L674) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L188-L189)

```diff
-       show(xx, px) {
-         this.screen.setFade(xx.colour, xx.alpha), this.screen.setLetterbox(!0 === px.letterbox, xx.alpha < 1), this.setHudHidden(!0 === px.hideHud)
+     }
+     async function iP(PP, JP, RP) {
+       return PP ? async function() {
+         const PP = await navigator.mediaDevices.getDisplayMedia({
+           video: !0,
+           audio: !1,
+           preferCurrentTab: !0,
+           selfBrowserSurface: "include"
+         });
+         for (const JP of PP.getAudioTracks()) JP.stop(), PP.removeTrack(JP);
+         return PP
+       }(): JP().captureStream(Math.max(1, Math.round(RP)))
+     }
+     var WP = RP(43148);
+     let mP = !1;
+ 
+ ... (50 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L191-L192` → after: `L676-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L676-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L676-L692) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L191-L192)

```diff
-       clear() {
-         this.screen.clear(), this.setHudHidden(!1)
+       if (!SP) return;
+       const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
+       if (null !== IP) return void fP.NotificationProvider.showAlertPopup({
+         title: "Video export failed",
+         subtitle: IP
+       });
+       if (! function(PP) {
+           return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
+         }(sP)) return;
+       let gP = null;
+       try {
+         gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
+       } catch (XP) {
+         return console.error("Failed to create video stream for export", XP), OP(sP), void fP.NotificationProvider.showAlertPopup({
+           title: "Video export failed",
+           subtitle: XP instanceof Error ? XP.message : "Could not start capture."
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L194-L197` → after: `L694-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L694-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L694-L800) · [Before (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L194-L197)

```diff
-       setHudHidden(xx) {
-         this.hidesHud !== xx && (this.hidesHud = xx, Zx.e.set({
-           isUiHiddenByCamera: xx
-         }))
+       let yP = null;
+       const pP = [];
+       let xP = null,
+         LP = null;
+       try {
+         var TP, hP, rP;
+         yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
+         const PP = await async function() {
+           const PP = DP.Howler.masterGain;
+           if (!DP.Howler.ctx || !PP) return null;
+           await DP.Howler.ctx.resume();
+           const JP = DP.Howler.ctx.createMediaStreamDestination();
+           PP.connect(JP), aP = JP;
+           const [RP] = JP.stream.getAudioTracks();
+           return null !== RP && void 0 !== RP ? RP : null
+         }();
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L201` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L804) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L201)

```diff
-   42941: (xx, px, gx) => {
+   6919: (PP, JP, RP) => {
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L203-L204` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L806-L807) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L203-L204)

```diff
-       d: () => Ux,
-       g: () => Px
+       c: () => IP,
+       f: () => gP
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L206` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L809-L814) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L206)

```diff
-     var Zx = gx(40247);
+     var AP = RP(6921),
+       fP = RP(16);
+     const sP = .25,
+       SP = .85,
+       GP = .02,
+       lP = .01;
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L208-L216` → after: `L816-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L816-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L816-L831) · [Before (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L208-L216)

```diff
-     function Px(xx) {
-       var px;
-       const gx = "default" === xx.mode ? "movement" : null !== (px = xx.playerFacing) && void 0 !== px ? px : "movement";
-       return "cursor" === gx ? {
-         facing: gx,
-         mouseTurns: null
-       } : {
-         facing: gx,
-         mouseTurns: "default" !== xx.mode && void 0 !== xx.playerLook ? "look" : "view"
+     function wP(PP, JP, RP, AP, fP, sP, GP) {
+       const {
+         waveform: lP,
+         pitchHz: wP,
+         attackMs: IP,
+         releaseMs: gP,
+         lowpassHz: jP
+       } = RP, vP = fP + AP.durationMs / 1e3, yP = wP * 2 ** (AP.semitones / 12), zP = PP.createOscillator();
+       zP.type = lP, zP.frequency.setValueAtTime(yP, fP), zP.frequency.exponentialRampToValueAtTime(yP * 2 ** (AP.glideSemitones / 12), vP);
+       const pP = fP + Math.min(IP, AP.durationMs) / 1e3,
+         xP = PP.createGain();
+       xP.gain.setValueAtTime(0, fP), xP.gain.linearRampToValueAtTime(sP, pP), xP.gain.linearRampToValueAtTime(sP * SP, Math.max(pP, vP - gP / 1e3)), xP.gain.linearRampToValueAtTime(0, vP);
+       const LP = [zP];
+       if (null !== jP) {
+         const JP = PP.createBiquadFilter();
+         JP.type = "lowpass", JP.frequency.value = jP, LP.push(JP)
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L221` → after: `L842-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L842-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L842-L872) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L221)

```diff
-       return bx.dW = 0, bx.DW = 0, bx.pointedAt = void 0, void 0 !== Px ? Ux ? (bx.pointedAt = Px, xx) : (0, Zx.C)(Px.heading) : Ux ? (bx.dW = px, bx.DW = gx, xx) : (0, Zx.C)(xx + px)
+       if (0 === AP.length) return SP(), () => {};
+       const IP = sP * RP.volume * fP,
+         gP = PP.createGain();
+       gP.connect(JP);
+       const jP = PP.currentTime + GP,
+         vP = new Set;
+       for (const sP of AP) {
+         const JP = wP(PP, gP, RP, sP, jP + sP.atMs / 1e3, IP * sP.level, (() => {
+           vP.delete(JP), 0 === vP.size && (gP.disconnect(), SP())
+         }));
+         vP.add(JP)
+       }
+       return () => {
+         const JP = PP.currentTime;
+         gP.gain.setTargetAtTime(0, JP, lP);
+         for (const PP of vP) try {
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L224` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L875) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L224)

```diff
-   42919: (xx, px, gx) => {
+   43889: (PP, JP, RP) => {
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L226` → after: `L877-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L877-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L877-L885) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L226)

```diff
-       c: () => rx
+       e: () => zP,
+       i: () => xP,
+       l: () => gP,
+       m: () => vP,
+       o: () => yP,
+       s: () => IP,
+       t: () => lP,
+       w: () => jP,
+       z: () => LP
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L228-L230` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L887-L888) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L228-L230)

```diff
-     var Zx = gx(42926),
-       Px = gx(40247),
-       Ux = gx(40551);
+     var AP = RP(3884),
+       fP = RP(2437);
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L232-L235` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L890-L891) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L232-L235)

```diff
-     function bx(xx, px, gx, Zx) {
-       if (!(Zx > 0)) return px;
-       const Px = px > xx ? Math.min(px, xx + gx / Zx) : Math.max(px, xx - gx / Zx);
-       return Math.abs(px - Px) < 1e-9 ? px : Px
+     function sP(PP) {
+       return (0, AP.g)(fP.b.get("_spectatorHud"), PP, fP.b.get(PP))
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L237-L291` → after: `L893-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L893-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L893-L901) · [Before (L237-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L237-L291)

```diff
-     class Fx {
-       constructor() {
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.iW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
-           colour: Zx.h,
-           alpha: 0
-         }
-       }
-       getScreen() {
-         return this.screen
-       }
-       fadeOut(xx) {
-         !this.isGoingOut() && this.sinceTurnMs < Zx.o.minFadeTurnMs ? this.waiting = {
-           turn: "out",
-           transition: xx
-         } : (this.waiting = null, this.startOut(xx))
-       }
- ... (39 more removed lines; see GitHub link above)
+     var SP = RP(23),
+       GP = RP(2449);
+     const lP = (0, GP.k)((function() {
+         var PP, JP, RP, AP;
+         return {
+           health: null !== (PP = sP("_health")) && void 0 !== PP ? PP : null,
+           maxHealth: null !== (JP = sP("_totalMaxHealth")) && void 0 !== JP ? JP : null,
+           shield: null !== (RP = sP("_shield")) && void 0 !== RP ? RP : null,
+           maxShield: null !== (AP = sP("maxShield")) && void 0 !== AP ? AP : null
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L293-L300` → after: `L903-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L903-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L903-L916) · [Before (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L293-L300)

```diff
-         return "in" === this.phase && (px.alpha = bx(px.alpha, 0, Ux, this.inMs), px.alpha <= 0 && (this.phase = null, this.clearMs = 0)), gx
-       }
-     }
-     var fx = gx(42905),
-       zx = gx(42934),
-       kx = gx(40573),
-       sx = gx(2355),
-       ax = gx(40058);
+       }), [], (0, GP.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
+       wP = [{
+         canFly: !1,
+         flying: !1
+       }, {
+         canFly: !1,
+         flying: !0
+       }, {
+         canFly: !0,
+         flying: !1
+       }, {
+         canFly: !0,
+         flying: !0
+       }];
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L303` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L919) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L303)

```diff
-       for (let gx = 0; gx < px.length; gx++) px[gx] = xx[gx]
+       return wP[(PP ? 2 : 0) + (JP ? 1 : 0)]
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L305-L306` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L921) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L305-L306)

```diff
- 
-     function Nx(xx, px) {
+     const gP = (0, GP.k)((function() {
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L308-L309` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L923-L924) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L308-L309)

```diff
-       return null !== (gx = xx.fov) && void 0 !== gx ? gx : px.getDefaultFov()
-     }
+       return null !== (PP = sP("_aura")) && void 0 !== PP ? PP : null
+     }), [], (0, GP.j)("_aura", "_spectatorHud"));
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L311-L317` → after: `L926-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L926-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L926-L940) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L311-L317)

```diff
-     function lx(xx, px, gx, Zx, Px) {
-       const Ux = 2 / Zx,
-         bx = Math.exp(-Ux * Px);
-       for (let Fx = 0; Fx < xx.length; Fx++) {
-         const Zx = xx[Fx] - gx[Fx],
-           fx = (px[Fx] + Ux * Zx) * Px;
-         xx[Fx] = gx[Fx] + (Zx + fx) * bx, px[Fx] = (px[Fx] - Ux * fx) * bx
+     function jP(PP) {
+       return {
+         watch: JP => (0, SP.o)("shotPlayer", (RP => {
+           let {
+             playerId: AP,
+             damage: fP,
+             wasCrit: sP,
+             distance: SP
+           } = RP;
+           PP(AP) && JP({
+             damage: fP,
+             wasCrit: sP,
+             distance: SP
+           })
+         }))
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L321-L426` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L964-L965) · [Before (L321-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L321-L426)

```diff
-       constructor(xx, px, gx, Zx) {
-         var Ux, bx, Fx, fx, zx;
-         this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.TI = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
-           heading: 0,
-           pitch: 0
-         }, this.points = [], this.forward = [0, 0, 0], this.base = {
-           heading: (0, Px.C)((0, sx.k)(null !== (Ux = xx.viewHeading) && void 0 !== Ux ? Ux : 0)),
-           pitch: (0, Px.l)((0, sx.k)(null !== (bx = xx.viewElevation) && void 0 !== bx ? bx : 45))
-         }, this.closestDistance = null !== (Fx = xx.closestDistance) && void 0 !== Fx ? Fx : Math.min(6, null !== (fx = xx.furthestDistance) && void 0 !== fx ? fx : 1 / 0), this.furthestDistance = null !== (zx = xx.furthestDistance) && void 0 !== zx ? zx : Math.max(64, this.close … [truncated]
-         const kx = (0, Px.k)(this.base.heading, this.base.pitch, this.forward),
-           ax = Zx.position,
-           wx = this.closestDistance;
-         this.goal = [ax[0] + kx[0] * wx, ax[1] + kx[1] * wx, ax[2] + kx[2] * wx, wx, this.base.heading, this.base.pitch]
-       }
-       update(xx, px, gx) {
-         var Zx, Ux;
- ... (90 more removed lines; see GitHub link above)
+       constructor() {
+         this.shown = null, this.needed = null, this.neededSince = 0
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L428-L429` → after: `L967-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L967-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L967-L970) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L428-L429)

```diff
-       unapply(xx, px) {
-         px.heading = (0, Px.C)(xx.heading - this.yawOffset), px.pitch = (0, Px.l)(xx.pitch - this.pitchOffset)
+       update(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const RP = this.shown;
+         return PP !== this.needed && (this.needed = PP, this.neededSince = JP, null === PP && (this.shown = null)), this.shown !== this.needed && JP - this.neededSince > 200 && (this.shown = this.needed), this.shown !== RP
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L435` → after: `L975-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L975-L977) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L435)

```diff
-       return Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2])
+       return [{
+         translationKey: `touchKeys:${PP}`
+       }]
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L438-L441` → after: `L989-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L989-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L989-L994) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L438-L441)

```diff
-     function Yx(xx, px, gx, Zx, Px) {
-       const Ux = Px * Px,
-         bx = Ux * Px;
-       return (2 * bx - 3 * Ux + 1) * xx + (bx - 2 * Ux + Px) * px + (-2 * bx + 3 * Ux) * gx + (bx - Ux) * Zx
+     function LP(PP) {
+       return [{
+         translationKey: "touchKeys:tameWith"
+       }, " ", {
+         icon: PP
+       }]
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L444-L446` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1069-L1075) · [Before (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L444-L446)

```diff
-     function qx(xx, px, gx, Zx, Px) {
-       const Ux = Px * Px;
-       return (6 * Ux - 6 * Px) * xx + (3 * Ux - 4 * Px + 1) * px + (-6 * Ux + 6 * Px) * gx + (3 * Ux - 2 * Px) * Zx
+     function lP(PP, JP) {
+       return {
+         item: PP,
+         scale: JP,
+         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         thrownRole: !0
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L449-L453` → after: `L1126-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1126-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1126-L1149) · [Before (L449-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L449-L453)

```diff
-     function hx(xx, px) {
-       const gx = px[0] - xx[0],
-         Zx = px[1] - xx[1],
-         Px = px[2] - xx[2];
-       return Math.sqrt(gx * gx + Zx * Zx + Px * Px)
+     function sJ(PP) {
+       const JP = new Set,
+         RP = PP => {
+           const AP = [],
+             fP = new Set;
+           for (const sP of PP) {
+             const PP = sP.hasGeometry && 0 === sP.children.length;
+             if (!PP || !fP.has(sP.name)) {
+               if (JP.has(sP.name.toLowerCase())) throw new Error(`Two nodes are named ${sP.name}`);
+               if (JP.add(sP.name.toLowerCase()), PP) fP.add(sP.name), AP.push(sP.name);
+               else {
+                 if (sP.hasGeometry) throw new Error(`Mesh ${sP.name} has nodes under it: put them in a group beside it`);
+                 AP.push(0 === sP.children.length ? {
+                   nodeName: sP.name
+                 } : {
+                   nodeName: sP.name,
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L456-L464` → after: `L1152-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1152-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1152-L1175) · [Before (L456-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L456-L464)

```diff
-     function nx(xx, px, gx, Zx, Px, Ux) {
-       for (let bx = 0; bx < 3; bx++) Ux[bx] = Px ? xx[bx] * Zx : gx[bx] - px[bx];
-       return Px && function(xx, px) {
-         const gx = dx(xx);
-         if (gx > px) {
-           const Zx = px / gx;
-           xx[0] *= Zx, xx[1] *= Zx, xx[2] *= Zx
-         }
-       }(Ux, 3 * hx(px, gx)), Ux
+     function SJ(PP, JP) {
+       const RP = sJ(PP),
+         AP = function(PP, JP) {
+           const RP = PP => PP.hasGeometry && 0 === PP.children.length,
+             AP = PP => PP.children.some((PP => RP(PP) ? !JP(PP.name) : !JP(PP.name) && AP(PP))),
+             fP = (PP, AP) => {
+               const SP = new Set;
+               return PP.flatMap((PP => RP(PP) ? !AP && !JP(PP.name) || SP.has(PP.name) ? [] : (SP.add(PP.name), [PP.name]) : JP(PP.name) || AP ? [sP(PP)] : fP(PP.children, !1)))
+             },
+             sP = PP => {
+               const JP = fP(PP.children, !1);
+               return {
+                 nodeName: PP.name,
+                 ...AP(PP) ? {
+                   collapsesTo: PP.name
+                 } : {},
+ ... (8 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L467-L471` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1178-L1182) · [Before (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L467-L471)

```diff
-     function ox(xx, px, gx, Zx) {
-       for (let Px = 0; Px < 3; Px++) Zx[Px] = 6 * (px[Px] - xx[Px]) - 2 * gx[Px];
-       if (dx(Zx) < vx)
-         for (let Px = 0; Px < 3; Px++) Zx[Px] = px[Px] - xx[Px];
-       return Zx
+     function GJ(PP) {
+       return PP.reduce(((PP, JP) => {
+         var RP;
+         return PP + ("string" === typeof JP ? 1 : (void 0 === JP.collapsesTo ? 0 : 1) + GJ(null !== (RP = JP.children) && void 0 !== RP ? RP : []))
+       }), 0)
```

#### 51. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L475` → after: `L1186-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1186-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1186-L1235) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L475)

```diff
-       return [2 * px[0] - xx[0], 2 * px[1] - xx[1], 2 * px[2] - xx[2]]
+       const RP = PP => PP.getChildren(),
+         AP = PP => {
+           if ("jU" in PP && !0 === PP.jU) throw new Error(`${PP.name} is drawn as an instance of another mesh`);
+           return "getTotalVertices" in PP && PP.getTotalVertices() > 0
+         },
+         fP = PP => {
+           var JP, fP;
+           return !AP(PP) || RP(PP).length > 0 ? null : `${null!==(JP=null===(fP=PP.material)||void 0===fP?void 0:fP.uniqueId)&&void 0!==JP?JP:"none"} ${PP.getVerticesDataKinds().sort().join(",")}`
+         };
+       ! function(PP, JP, RP) {
+         const AP = new Set,
+           fP = PP => {
+             for (const RP of PP) AP.add(RP.name.toLowerCase()), fP(JP(RP))
+           };
+         fP(PP);
+         const sP = new Set,
+ ... (34 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L478-L489` → after: `L1239-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1239-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1239-L1339) · [Before (L478-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L478-L489)

```diff
-     function Tx(xx, px, gx, Zx, Px, Ux, bx) {
-       if (!Ux && !bx) return 0;
-       const Fx = Ux ? xx : 2 * px - gx,
-         fx = bx ? gx : 2 * px - xx,
-         zx = Ux ? Zx : Px,
-         kx = bx ? Px : Zx,
-         sx = (px - Fx) / zx,
-         ax = (fx - px) / kx;
-       if (sx * ax <= 0) return 0;
-       const wx = (fx - Fx) / (zx + kx),
-         Nx = 3 * Math.min(Math.abs(sx), Math.abs(ax));
-       return Math.max(-Nx, Math.min(Nx, wx))
+     function IJ(PP, JP, RP) {
+       const AP = UP.i.itemsClient[JP],
+         fP = function(PP) {
+           var JP;
+           const RP = (0, VP.s)(PP);
+           if (null !== RP) return uP.f.enabled && uP.f.hasAnimation(RP) ? {
+             vehicleType: RP,
+             moved: uP.f.bonesMoved(RP)
+           } : null;
+           const AP = null === (JP = IP.f[PP]) || void 0 === JP ? void 0 : JP.meshEntityBones;
+           return null !== AP && void 0 !== AP && AP.length ? {
+             vehicleType: null,
+             moved: new Set(AP)
+           } : null
+         }(JP);
+       if (null === fP || void 0 === AP) return null;
+ ... (85 more added lines; see GitHub link above)
```
