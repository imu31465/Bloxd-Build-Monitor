# Changed — Bundle Modifications Report (Part 008 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `8 / 84` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L654-L662` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1366-L1368) · [Before (L654-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L654-L662)

```diff
-     function Hc() {
-       const {
-         gameNameWithVariation: FF
-       } = (0, WF.E)();
-       if ((0, BF.useEffect)(Cc.l, []), FF && (0, sc.q)(FF)) return (0, dF.jsx)(Oc, {
-         urlId: FF
-       }, FF);
-       const cF = FF && (0, Ac.l)(FF) ? FF : "firstParty";
-       return (0, dF.jsx)(hc, {}, cF)
+     function DL(bb) {
+       let Lb = bb.x;
+       bb.x = bb.y, bb.y = Lb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L666-L702` → after: `L1372-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1372-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1372-L1388) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L666-L702)

```diff
-       let {
-         urlId: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, bF.F)(), {
-         userContext: KF,
-         isUserContextUpdating: sF
-       } = (0, RF.e)(), AF = (0, BF.useMemo)((() => (0, gF.h)(cF)), [cF]);
-       (0, BF.useMemo)((() => {
-         if (null === AF) return;
-         const FF = wF.userContextManager.peekCurrentUserContext();
-         (null !== FF ? CF.d.getGame(FF, AF.schematicId) : wF.userContextManager.getCurrentUserContext().then((FF => CF.d.getGame(FF, AF.schematicId)))).catch((FF => {
-           null === (0, CF.i)(FF) && console.error(`Failed to get the custom game ${AF.schematicId}`, FF), (0, gF.f)(cF)
-         }))
-       }), [AF, cF]);
- ... (21 more removed lines; see GitHub link above)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Qb = {},
+         Yb = bb.nodes().filter((Lb => !bb.children(Lb).length)),
+         Vb = Yb.map((Lb => bb.node(Lb).rank)),
+         Hb = bL(Ub(Math.max, Vb) + 1).map((() => []));
+       return Yb.sort(((Lb, Qb) => bb.node(Lb).rank - bb.node(Qb).rank)).forEach((function Yb(Vb) {
+         if (Qb[Vb]) return;
+         Qb[Vb] = !0;
+         let Sb = bb.node(Vb);
+         Hb[Sb.rank].push(Vb);
+         let rb = bb.successors(Vb);
+         rb && [...rb].sort(((Qb, Yb) => function(Qb, Yb) {
+           let Vb = bb.node(Qb),
+             Hb = bb.node(Yb);
+           return VL(Lb, Vb, Hb)
+         }(Qb, Yb))).forEach(Yb)
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L706` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1392-L1394) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L706)

```diff
-       (0, vF.navigateToHomePage)(), (0, ac.e)(FF, cF)
+       let Qb = 0;
+       for (let Yb = 1; Yb < Lb.length; ++Yb) Qb += nL(bb, Lb[Yb - 1], Lb[Yb]);
+       return Qb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L709-L742` → after: `L1397-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1397-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1397-L1449) · [Before (L709-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L709-L742)

```diff
-     function hc(FF) {
-       var cF, IF, uF, QF, LF, xF, aF, qF;
-       let {
-         gameNameWithVariation: TF,
-         knownCustomGame: XF = null
-       } = FF;
-       const {
-         t: yF
-       } = (0, bF.F)();
-       (0, Gc.h)();
-       const HF = (0, Gc.k)(),
-         {
-           userContext: UF,
-           isUserContextUpdating: hF
-         } = (0, RF.e)(),
-         mF = (0, Lc.f)(),
- ... (18 more removed lines; see GitHub link above)
+     function nL(bb, Lb, Qb) {
+       let Yb = function(bb, Lb) {
+           return bb.reduce(((bb, Qb, Yb) => (bb[Qb] = Lb[Yb], bb)), {})
+         }(Qb, Qb.map(((bb, Lb) => Lb))),
+         Vb = Lb.flatMap((Lb => {
+           let Qb = bb.outEdges(Lb);
+           return Qb ? Qb.map((Lb => ({
+             pos: Yb[Lb.w],
+             weight: bb.edge(Lb).weight
+           }))).sort(((bb, Lb) => bb.pos - Lb.pos)) : []
+         })),
+         Hb = 1;
+       for (; Hb < Qb.length;) Hb <<= 1;
+       let Sb = 2 * Hb - 1;
+       Hb -= 1;
+       let rb = new Array(Sb).fill(0),
+ ... (37 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L744-L819` → after: `L1451-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1451-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1451-L1474) · [Before (L744-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L744-L819)

```diff
-         }), [gF]);
-       (0, BF.useEffect)((() => {
-         const FF = gF.gameNameWithVariation;
-         cc.gameNameWithVariation !== FF && FF !== (0, uc.hc)(FF) && nF((0, OF.D)(cc.gameNameWithVariation), {
-           replace: !0
-         })
-       }), [cc.gameNameWithVariation, gF.gameNameWithVariation, nF]);
-       const [sc, Qc] = (0, BF.useState)(""), Bc = BF.useRef(null), [Jc, Rc] = (0, BF.useState)(), pc = (0, Ac.l)(cc.gameNameWithVariation), fc = (0, BF.useMemo)((() => pc ? null : function(FF, cF, IF) {
-         var KF, sF;
-         const uF = kc.d[FF];
-         return (0, Tc.y)(uF) ? null : {
-           listedVariations: yc(FF),
-           backgroundImage: (0, AF.m)(FF, (0, AF.e)(uF)),
-           badges: (0, rF.filterBadges)(uF.badges),
-           category: uF.type,
-           title: IF(uF.title),
- ... (60 more removed lines; see GitHub link above)
+ 
+           function Yb(Lb) {
+             return Qb => {
+               Qb.in.push(Lb), 0 === --Qb.indegree && bb.push(Qb)
+             }
+           }
+           for (; bb.length;) {
+             let Vb = bb.pop();
+             Lb.push(Vb), Vb.in.reverse().forEach(Qb(Vb)), Vb.out.forEach(Yb(Vb))
+           }
+           return Lb.filter((bb => !bb.merged)).map((bb => LL(bb, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Qb).filter((bb => !bb.indegree)))
+     }
+ 
+     function RL(bb, Lb, Qb, Yb, Vb) {
+       let Hb = {},
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L821-L848` → after: `L1476-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1476-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1476-L1494) · [Before (L821-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L821-L848)

```diff
-         return document.addEventListener("pointerdown", FF, !0), document.addEventListener("keydown", cF, !0), () => {
-           document.removeEventListener("pointerdown", FF, !0), document.removeEventListener("keydown", cF, !0)
-         }
-       }), []), (0, pF.d)("Enter", (FF => {
-         const cF = FF.target instanceof Element ? FF.target : null;
-         if (FF.defaultPrevented || null !== cF && void 0 !== cF && cF.closest("input, textarea, select")) return;
-         const IF = null === cF || void 0 === cF ? void 0 : cF.closest("a, button");
-         IF && IF !== AI.current || (FF.preventDefault(), BI())
-       })), (0, fF.b)(vF.navigateToHomePage);
-       const uI = jc.length > 0 || Nc.length > 0,
-         iI = jc[0],
-         bI = !hc.useRejoinLastLobbyButton || 0 === jc.length,
-         oI = pc && null === hc.ownerSocialPreviewWithoutLocation,
-         rI = UF.getPlayerName() === (null === Jc || void 0 === Jc || null === (cF = Jc.owner) || void 0 === cF ? void 0 : cF.name),
-         GI = null !== (IF = null === (uF = hc.badges.find((FF => "event" === FF.type))) || void 0 === uF ? void 0 : uF.event) && void 0 !== IF ? IF : null,
-         kI = bI ? kF.m : kF.e,
- ... (12 more removed lines; see GitHub link above)
+           return bb.forEach((bb => {
+             Lb(bb) ? Qb.lhs.push(bb) : Qb.rhs.push(bb)
+           })), Qb
+         }(bb, (bb => Object.hasOwn(bb, "barycenter"))),
+         Ab = mb.lhs,
+         Fb = mb.rhs.sort(((bb, Lb) => Lb.i - bb.i)),
+         wb = [],
+         Xb = 0,
+         Gb = 0,
+         Tb = 0;
+       Ab.sort(function(bb, Lb, Qb) {
+         return (Yb, Vb) => {
+           if (Yb.barycenter < Vb.barycenter) return -1;
+           if (Yb.barycenter > Vb.barycenter) return 1;
+           if (bb && ("string" == typeof Yb.vs[0] || "string" == typeof Vb.vs[0])) {
+             let Qb = bb.node(Yb.vs[0]),
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L850-L899` → after: `L1496-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1496-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1496-L1510) · [Before (L850-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L850-L899)

```diff
-         }(sc, iI, !bI, yF),
-         YI = (0, dF.jsx)(GF.h, {
-           tooltipInner: (0, dF.jsx)("div", {
-             children: yF("homePage:quickPlayInfo")
-           }),
-           hoverOnly: !0,
-           children: (0, dF.jsx)(kI, {
-             className: "GameInformationButton",
-             padDefaultFocus: bI,
-             showPress: !0,
-             onClick: () => {
-               BI()
-             },
-             children: (0, dF.jsxs)("div", {
-               className: "GameInformationButtonInner",
-               children: [bI && (0, dF.jsxs)(dF.Fragment, {
- ... (34 more removed lines; see GitHub link above)
+           return Qb ? Vb.i - Yb.i : Yb.i - Vb.i
+         }
+       }(rb, Sb, !!fb));
+       for (let [ib, ab] of Object.entries(Hb)) {
+         let bb = Ab.findIndex((bb => bb.vs[0] === ib));
+         Ab.splice(bb + 1, 0, ab)
+       }
+       Tb = dL(wb, Fb, Tb), Ab.forEach((bb => {
+         Tb += bb.vs.length, wb.push(bb.vs), Xb += bb.barycenter * bb.weight, Gb += bb.weight, Tb = dL(wb, Fb, Tb)
+       }));
+       let kb = {
+         vs: wb.flat(1)
+       };
+       return Gb && (kb.barycenter = Xb / Gb, kb.weight = Gb), kb
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L901-L931` → after: `L1512-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1512-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1512-L1551) · [Before (L901-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L901-L931)

```diff
-       function BI(FF) {
-         (0, xc.d)(), nF((0, VF.d)(cc.gameNameWithVariation, FF))
-       }(0, BF.useEffect)((() => {
-         zI && (0, vF.navigateToHomePage)()
-       }), [zI]), (0, BF.useEffect)((() => {
-         if (!1 === hc.canCreateCustomLobbies) return;
-         let FF = !0;
-         return null !== hc.showWorldsInsteadOfCustomLobbies && !1 === hF && (Ec(!0), CF.d.getFavouriteLobbies(UF).then((FF => {
-           FI(FF)
-         })), CF.d.getOpenCustomLobbies(UF, {
-           gameNameWithVariation: hc.showWorldsInsteadOfCustomLobbies ? "classic" : cc.gameNameWithVariation,
-           onlyOwnedLobbies: "owned" === cI,
-           onlyFavouriteLobbies: "favourite" === cI
-         }).then((cF => {
-           FF && (0, JF.unstable_batchedUpdates)((() => {
-             Wc(cF), Ec(!1)
- ... (15 more removed lines; see GitHub link above)
+     function dL(bb, Lb, Qb) {
+       let Yb;
+       for (; Lb.length && (Yb = Lb[Lb.length - 1]).i <= Qb;) Lb.pop(), bb.push(Yb.vs), Qb++;
+       return Qb
+     }
+ 
+     function bQ(bb, Lb, Qb, Yb, Vb) {
+       var Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb;
+       let kb = null,
+         ib = Vb;
+       "boolean" == typeof Yb ? (ib = Yb, kb = null) : void 0 !== Yb && (kb = Yb);
+       let ab = bb.children(Lb),
+         lb = bb.node(Lb),
+         Nb = lb ? lb.borderLeft : void 0,
+         sb = lb ? lb.borderRight : void 0,
+         xb = {};
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L933-L941` → after: `L1553-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1553-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1553-L1638) · [Before (L933-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L933-L941)

```diff
-         }), [UF, vc]),
-         SI = (null === Jc || void 0 === Jc ? void 0 : Jc.schematicId) === (0, Ac.q)(gF.gameNameWithVariation) ? Jc : null,
-         VI = SI && (0, OF.H)(gF.gameNameWithVariation, (FF => yF(FF)), SI);
-       (0, Fc.g)(SI && (0, OF.D)(gF.gameNameWithVariation, SI));
-       const tI = NF.featureFlags.canUseCustomLobbies && !0 === hc.canCreateCustomLobbies,
-         RI = (0, dF.jsx)("div", {
-           className: "GameInformationPageContentAnchor",
-           children: (0, dF.jsx)(ZF, {
-             gameNameWithVariation: cc.gameNameWithVariation
+         }))
+       }(bb, ab);
+       zb.forEach((Lb => {
+         if (bb.children(Lb.v).length) {
+           let {
+             result: Yb
+           } = bQ(bb, Lb.v, Qb, kb, ib);
+           xb[Lb.v] = Yb, Object.hasOwn(Yb, "barycenter") && function(bb, Lb) {
+             void 0 !== bb.barycenter ? (bb.barycenter = (bb.barycenter * bb.weight + Lb.barycenter * Lb.weight) / (bb.weight + Lb.weight), bb.weight += Lb.weight) : (bb.barycenter = Lb.barycenter, bb.weight = Lb.weight)
+           }(Lb, Yb)
+         }
+       }));
+       let Pb = vL(zb, Qb);
+       ! function(bb, Lb) {
+         bb.forEach((bb => {
+           bb.vs = bb.vs.flatMap((bb => Lb[bb] ? Lb[bb].vs : bb))
+ ... (70 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L943-L1333` → after: `L1640-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1640-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1640-L1641) · [Before (L943-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L943-L1333)

```diff
-         });
-       return (0, dF.jsx)(dF.Fragment, {
-         children: (0, dF.jsxs)("article", {
-           className: YF()("GameInformation", {
-             GameInformationFadeIn: nc,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (QF = hc.countdownInformation) || void 0 === QF ? void 0 : QF.type)
-           }),
-           children: [VI && (0, dF.jsx)(tF.b, {
-             meta: VI
-           }), (0, dF.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, dF.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, dF.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, dF.jsx)("div", {
- ... (375 more removed lines; see GitHub link above)
+         }
+       })), Hb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1337-L1365` → after: `L1645-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1645-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1645-L1660) · [Before (L1337-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1337-L1365)

```diff
-       let {
-         variation: cF,
-         isSelected: IF,
-         children: KF
-       } = FF;
-       const bF = kc.d[cF],
-         rF = (0, AF.m)(cF, (0, AF.p)(bF)),
-         GF = (0, sF.f)(rF),
-         kF = (0, uF.f)([(0, AF.l)(cF, (0, AF.e)(bF))]);
-       return (0, dF.jsxs)(vF.LinkPreserveSearch, {
-         to: (0, OF.D)(cF),
-         replace: !0,
-         className: YF()("GameInformationVariation", iF.j, {
-           SelectedGameInformationVariation: IF
-         }),
-         onClick: FF => {
- ... (13 more removed lines; see GitHub link above)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof Lb.customOrder) return void Lb.customOrder(bb, QQ);
+       let Yb = Zb(bb),
+         Vb = YQ(bb, bL(1, Yb + 1), "inEdges"),
+         Hb = YQ(bb, bL(Yb - 1, -1, -1), "outEdges"),
+         Sb = UL(bb, Qb);
+       if (HQ(bb, Sb), Lb.disableOptimalOrderHeuristic) return;
+       let rb, fb = Number.POSITIVE_INFINITY,
+         mb = Lb.constraints || [];
+       for (let Ab = 0, Fb = 0; Fb < 4; ++Ab, ++Fb) {
+         VQ(Ab % 2 ? Vb : Hb, Ab % 4 >= 2, mb, Qb), Sb = yb(bb);
+         let Lb = ZL(bb, Sb);
+         Lb < fb ? (Fb = 0, rb = Object.assign({}, Sb), fb = Lb) : Lb === fb && (rb = structuredClone(Sb))
+       }
+       HQ(bb, rb)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1385-L1427` → after: `L1663-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1663-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1663-L1675) · [Before (L1385-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1385-L1427)

```diff
-     function zF(FF) {
-       let {
-         info: cF,
-         className: IF
-       } = FF;
-       const {
-         statusText: KF,
-         rowText: sF
-       } = (0, QF.d)();
-       return (0, YF.jsxs)("div", {
-         className: kF()("GameApprovalInfoDetails", IF),
-         children: [(0, YF.jsxs)("div", {
-           className: kF()("GameApprovalInfoSummary", cF.overallPassed ? "Passed" : "Failed"),
-           children: [(0, YF.jsx)(rF.b, {
-             name: cF.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, YF.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function YQ(bb, Lb, Qb) {
+       let Yb = new Map,
+         Vb = (bb, Lb) => {
+           Yb.has(bb) || Yb.set(bb, []), Yb.get(bb).push(Lb)
+         };
+       for (let Hb of bb.nodes()) {
+         let Lb = bb.node(Hb);
+         if ("number" == typeof Lb.rank && Vb(Lb.rank, Hb), "number" == typeof Lb.minRank && "number" == typeof Lb.maxRank)
+           for (let bb = Lb.minRank; bb <= Lb.maxRank; bb++) bb !== Lb.rank && Vb(bb, Hb)
+       }
+       return Lb.map((function(Lb) {
+         return LQ(bb, Lb, Qb, Yb.get(Lb) || [])
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1432-L1440` → after: `L1678-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1678-L1699) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1432-L1440)

```diff
-     function SF(FF) {
-       JF.NotificationProvider.showCustomPopup({
-         body: () => (0, YF.jsx)(VF, {
-           ...FF
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function VQ(bb, Lb, Qb, Yb) {
+       let Vb = !0,
+         Hb = new Cb;
+       bb.forEach((function(bb) {
+         Qb.forEach((bb => Hb.setEdge(bb.left, bb.right)));
+         let Sb = bb.graph().root,
+           {
+             result: rb,
+             usedBias: fb
+           } = bQ(bb, Sb, Hb, Yb, Vb);
+         Lb && fb && (Vb = !Vb), rb.vs.forEach(((Lb, Qb) => bb.node(Lb).order = Qb)),
+           function(bb, Lb, Qb) {
+             let Yb, Vb = {};
+             Qb.forEach((Qb => {
+               let Hb, Sb, rb = bb.parent(Qb);
+               for (; rb;) {
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1443-L1533` → after: `L1702-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1702-L1703) · [Before (L1443-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1443-L1533)

```diff
-     function VF(FF) {
-       let {
-         schematicId: cF,
-         canOverride: IF,
-         onApprovalChanged: GF
-       } = FF;
-       const {
-         t: kF
-       } = (0, BF.F)(), {
-         userContext: QF
-       } = (0, iF.e)(), JF = (0, uF.c)(), [SF, VF] = (0, KF.useState)(null), [tF, RF] = (0, KF.useState)(null), [pF, fF] = (0, KF.useState)(!1), MF = (0, KF.useCallback)((() => {
-         RF(null), AF.d.getGameApprovalInfo(QF, cF).then((FF => {
-           JF.current && VF(FF)
-         })).catch((FF => {
-           console.error("Failed to get game approval info", FF), JF.current && RF(kF("studio:approvalLoadFailed"))
-         }))
- ... (75 more removed lines; see GitHub link above)
+     function HQ(bb, Lb) {
+       Object.values(Lb).forEach((Lb => Lb.forEach(((Lb, Qb) => bb.node(Lb).order = Qb))))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1552-L1572` → after: `L1706-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1706-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1706-L1749) · [Before (L1552-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1552-L1572)

```diff
-     function uF() {
-       const {
-         t: FF,
-         selectedLanguage: cF
-       } = (0, sF.F)();
-       return {
-         statusText: cF => FF(AF[cF]),
-         rowText: IF => {
-           const AF = (FF, IF) => (0, KF.pb)((0, sF.n)(cF.code, FF), 0, IF),
-             uF = (cF, IF) => null === IF ? cF : FF("studio:approvalWithMinDays", {
-               value: cF,
-               days: IF
-             });
-           switch (IF.kind) {
-             case "ownerAccountAge": {
-               const cF = IF.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
- ... (5 more removed lines; see GitHub link above)
+     function SQ(bb, Lb, Qb) {
+       if (Lb > Qb) {
+         let bb = Lb;
+         Lb = Qb, Qb = bb
+       }
+       let Yb = bb[Lb];
+       Yb || (bb[Lb] = Yb = {}), Yb[Qb] = !0
+     }
+ 
+     function rQ(bb, Lb, Qb) {
+       if (Lb > Qb) {
+         let bb = Lb;
+         Lb = Qb, Qb = bb
+       }
+       let Yb = bb[Lb];
+       return void 0 !== Yb && Object.hasOwn(Yb, Qb)
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1574-L1606` → after: `L1751-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1751-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1751-L1764) · [Before (L1574-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1574-L1606)

```diff
-             }
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: FF("studio:approvalSinceUnbannedLabel"), value: uF(AF("studio:approvalSinceUnbannedLabel", IF.sinceMs), IF.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: cF
-               } = IF;
-               if (null === cF) return {
-                 label: FF("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const KF = cF.weightedReporters.toFixed(1),
-                 sF = cF.threshold.toFixed(1),
-                 uF = FF("studio:approvalReportHoldLabel", {
- ... (17 more removed lines; see GitHub link above)
+             }(Hb.nodesep, Hb.edgesep, Yb);
+           return Lb.forEach((Lb => {
+             let Yb;
+             Lb.forEach((Lb => {
+               let Hb = Qb[Lb];
+               if (void 0 !== Hb) {
+                 if (Vb.setNode(Hb), void 0 !== Yb) {
+                   let rb = Qb[Yb];
+                   if (void 0 !== rb) {
+                     let Qb = Vb.edge(rb, Hb);
+                     Vb.setEdge(rb, Hb, Math.max(Sb(bb, Lb, Yb), Qb || 0))
+                   }
+                 }
+                 Yb = Lb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1608` → after: `L1766-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1766-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1766-L1779) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1608)

```diff
-             }
+             }))
+           })), Vb
+         }(bb, Lb, Qb, Vb),
+         rb = Vb ? "borderLeft" : "borderRight";
+ 
+       function fb(bb, Lb) {
+         let Qb = Sb.nodes().slice(),
+           Yb = {},
+           Vb = Qb.pop();
+         for (; Vb;) {
+           if (Yb[Vb]) bb(Vb);
+           else {
+             Yb[Vb] = !0, Qb.push(Vb);
+             for (let bb of Lb(Vb)) Qb.push(bb)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1614-L1615` → after: `L1813-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1813-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1813-L1967) · [Before (L1614-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1614-L1615)

```diff
-     function iF(FF) {
-       return null === FF.manualOverride && FF.rows.some((FF => "reportHold" === FF.kind && !FF.passed))
+     function mQ(bb, Lb) {
+       let Qb, Yb = yb(bb),
+         Vb = Object.assign(function(bb, Lb) {
+           let Qb = {};
+           return Lb.length && Lb.reduce((function(Lb, Yb) {
+             let Vb = 0,
+               Hb = 0,
+               Sb = Lb.length,
+               rb = Yb[Yb.length - 1];
+             return Yb.forEach(((Lb, fb) => {
+               let mb = function(bb, Lb) {
+                   if (bb.node(Lb).dummy) {
+                     let Qb = bb.predecessors(Lb);
+                     if (Qb) return Qb.find((Lb => bb.node(Lb).dummy))
+                   }
+                 }(bb, Lb),
+ ... (139 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1656-L1687` → after: `L1970-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1970-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1970-L1977) · [Before (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1656-L1687)

```diff
-     function BF(FF, cF) {
-       const IF = !0 === cF.debugResult.gameRefused,
-         AF = IF || cF.code === KF.j.REQUEST_TO_MATCHMAKING ? (0, QF.k)(cF.message) : null;
-       if (null !== AF) return RF(FF, FF((0, QF.r)(AF)), FF(QF.o[AF])), !0;
-       if (IF) return async function(FF) {
-         const {
-           gameNameWithVariation: cF,
-           lobbyName: IF,
-           shownLobbyName: KF
-         } = bF.gameBridge.latest("connectedGame"), sF = "classic" === cF && (0, iF.D)(IF) ? KF : await (0, oF.i)(FF, cF, IF);
-         return "" !== sF ? FF("general:cantJoinGame", {
-           game: sF
-         }) : FF("general:cantJoinThisGame")
-       }(FF).then((IF => {
-         RF(FF, IF, cF.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function AQ(bb, Lb, Qb) {
+       var Yb;
+       if (!Qb) return !1;
+       let Vb = null == (Yb = Lb.node(bb)) ? void 0 : Yb.edgeObj;
+       if (!Vb || Lb.node(bb).edgeLabel.reversed) return !1;
+       let Hb = Qb.indexOf(null == Vb ? void 0 : Vb.v),
+         Sb = Qb.indexOf(null == Vb ? void 0 : Vb.w);
+       return -1 !== Hb && -1 !== Sb && Hb === (Sb + 1) % Qb.length || Hb === (Sb - 1) % Qb.length
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1691-L1693` → after: `L1981-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1981-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1981-L2001) · [Before (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1691-L1693)

```diff
-       !0 !== (null === cF || void 0 === cF ? void 0 : cF.takenDown) ? RF(FF, FF("general:cantJoinThisGame"), sF.c.customGameTakenDown.text) : VF(FF, "lock", FF("studio:gameTakenDownTitle", {
-         game: cF.name
-       }), FF("studio:viewInStudio"), cF.schematicId)
+       (function(bb) {
+         let Lb = yb(bb),
+           Qb = bb.graph(),
+           Yb = Qb.ranksep,
+           Vb = Qb.rankalign,
+           Hb = 0;
+         Lb.forEach((Lb => {
+           let Qb = Lb.reduce(((Lb, Qb) => {
+             var Yb;
+             let Vb = null != (Yb = bb.node(Qb).height) ? Yb : 0;
+             return Lb > Vb ? Lb : Vb
+           }), 0);
+           Lb.forEach((Lb => {
+             let Yb = bb.node(Lb);
+             Yb.y = "top" === Vb ? Hb + Yb.height / 2 : "bottom" === Vb ? Hb + Qb - Yb.height / 2 : Hb + Qb / 2
+           })), Hb += Qb + Yb
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1696-L1705` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2005-L2006) · [Before (L1696-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1696-L1705)

```diff
-     function SF() {
-       return (0, AF.q)(bF.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function VF(FF, cF, IF, KF, sF) {
-       !0 === await GF.NotificationProvider.showPromptPopup({
-         icon: cF,
-         title: IF,
-         confirmText: KF,
-         cancelText: FF("general:cancel")
-       }).getResult() && (0, YF.navigatePreserveSearch)((0, zF.t)((0, uF.e)(sF), "manage"))
+     function XQ(bb) {
+       return TQ(bb, vb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), bb
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1707-L1711` → after: `L2008-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2008-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2008-L2014) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1707-L1711)

```diff
-     async function tF(FF) {
-       try {
-         return await rF.d.getGame(await kF.userContextManager.getCurrentUserContext(), FF, !0)
-       } catch (cF) {
-         return (0, rF.g)(cF) || console.error(`Failed to get game ${FF}`, cF), null
+ 
+     function GQ(bb, Lb, Qb) {
+       let Yb = Lb;
+       for (; void 0 !== Yb;) {
+         let Lb = bb.parent(Yb);
+         if (Lb === Qb) return Yb;
+         Yb = Lb
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1716-L1722` → after: `L2019-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2019-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2019-L2216) · [Before (L1716-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1716-L1722)

```diff
-       GF.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: cF,
-         subtitle: IF,
-         confirmText: FF("general:ok"),
-         cancelText: ""
-       })
+       var Yb;
+       let Vb = bb.nodes().filter((Lb => bb.children(Lb).length)),
+         Hb = {};
+       Vb.forEach((Yb => {
+         let Vb = bb.node(Yb);
+         if (Vb && Vb.rankdir) {
+           let Sb = new Cb({
+             multigraph: !0,
+             compound: !0
+           });
+           Sb.setGraph({
+             rankdir: Vb.rankdir
+           });
+           let rb = bb.children(Yb);
+           rb.forEach((Lb => {
+             let Qb = {
+ ... (182 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1738-L1739` → after: `L2219-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2219-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2219-L2494) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1738-L1739)

```diff
-     function AF(FF) {
-       return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
+     function kQ(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       var Vb, Hb;
+       let Sb = !1 !== (null == Qb ? void 0 : Qb.useDynamic),
+         rb = Sb && null != (Vb = null == Yb ? void 0 : Yb.graph) ? Vb : null,
+         fb = Sb && null != (Hb = null == Yb ? void 0 : Yb.rawNodes) ? Hb : null;
+       Lb("    makeSpaceForEdgeLabels", (() => function(bb) {
+         let Lb = bb.graph();
+         Lb.ranksep /= 2, bb.edges().forEach((Qb => {
+           var Yb;
+           let Vb = bb.edge(Qb);
+           Vb.minlen *= 2, "c" !== (null != (Yb = Vb.labelpos) ? Yb : "r").toLowerCase() && ("TB" === Lb.rankdir || "BT" === Lb.rankdir ? Vb.width += Vb.labeloffset : Vb.height += Vb.labeloffset)
+         }))
+       }(bb))), Lb("    removeSelfEdges", (() => function(bb) {
+         bb.edges().forEach((Lb => {
+           if (Lb.v === Lb.w) {
+ ... (260 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1742-L1743` → after: `L2497-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2497-L2506) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1742-L1743)

```diff
-     function uF(FF) {
-       return "object" === typeof FF && null !== FF ? FF.code : void 0
+     function iQ(bb, Lb) {
+       bb.nodes().forEach((Qb => {
+         let Yb = bb.node(Qb),
+           Vb = Lb.node(Qb);
+         Yb && (Yb.x = Vb.x, Yb.y = Vb.y, Yb.order = Vb.order, Yb.rank = Vb.rank, Lb.children(Qb).length && (Yb.width = Vb.width, Yb.height = Vb.height))
+       })), bb.edges().forEach((Qb => {
+         let Yb = bb.edge(Qb),
+           Vb = Lb.edge(Qb);
+         Yb.points = Vb.points, Object.hasOwn(Vb, "x") && (Yb.x = Vb.x, Yb.y = Vb.y)
+       })), bb.graph().width = Lb.graph().width, bb.graph().height = Lb.graph().height
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1745` → after: `L2508-L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2508-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2508-L2531) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1745)

```diff
-     const iF = new Set([KF.c.failedConnectionArgs.code, KF.c.failedConnectionArgs2.code, KF.c.failedConnectionArgs4.code, KF.c.failedConnectionArgs5.code]);
+     var aQ = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
+       lQ = {
+         ranksep: 50,
+         edgesep: 20,
+         nodesep: 50,
+         rankdir: "TB",
+         rankalign: "center"
+       },
+       NQ = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
+       sQ = ["width", "height", "rank"],
+       xQ = {
+         width: 0,
+         height: 0
+       },
+       zQ = ["minlen", "weight", "width", "height", "labeloffset"],
+       PQ = {
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1748` → after: `L2534-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2534-L2549) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1748)

```diff
-       return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
+       let Lb = new Cb({
+           multigraph: !0,
+           compound: !0
+         }),
+         Qb = KQ(bb.graph());
+       return Lb.setGraph(Object.assign({}, lQ, eQ(Qb, aQ), LL(Qb, NQ))), bb.nodes().forEach((Qb => {
+         let Yb = eQ(KQ(bb.node(Qb)), sQ);
+         Object.keys(xQ).forEach((bb => {
+           void 0 === Yb[bb] && (Yb[bb] = xQ[bb])
+         })), Lb.setNode(Qb, Yb);
+         let Vb = bb.parent(Qb);
+         void 0 !== Vb && Lb.setParent(Qb, Vb)
+       })), bb.edges().forEach((Qb => {
+         let Yb = KQ(bb.edge(Qb));
+         Lb.setEdge(Qb, Object.assign({}, PQ, eQ(Yb, zQ), LL(Yb, gQ)))
+       })), Lb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1752-L1753` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2552-L2553) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1752-L1753)

```diff
-     function rF() {
-       return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function eQ(bb, Lb) {
+       return QL(LL(bb, Lb), Number)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1757-L1758` → after: `L2557-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2557-L2561) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1757-L1758)

```diff
-       var cF;
-       return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
+       let Lb = {};
+       return bb && Object.entries(bb).forEach((bb => {
+         let [Qb, Yb] = bb;
+         "string" == typeof Qb && (Qb = Qb.toLowerCase()), Lb[Qb] = Yb
+       })), Lb
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1762-L1777` → after: `L2565-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2565-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L2565-L2596) · [Before (L1762-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L1762-L1777)

```diff
-       return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const QF = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   39207: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF,
-       g: () => KF
-     });
-     const KF = "skyblockSkills",
-       sF = "skills_test_gym"
+       let Lb = yb(bb),
+         Qb = new Cb({
+           compound: !0,
+           multigraph: !0
+         }).setGraph({});
+       return bb.nodes().forEach((Lb => {
+         Qb.setNode(Lb, {
+           label: Lb
+         }), Qb.setParent(Lb, "layer" + bb.node(Lb).rank)
+       })), bb.edges().forEach((bb => Qb.setEdge(bb.v, bb.w, {}, bb.name))), Lb.forEach(((bb, Lb) => {
+         let Yb = "layer" + Lb;
+         Qb.setNode(Yb, {
+           rank: "same"
+         }), bb.reduce(((bb, Lb) => (Qb.setEdge(bb, Lb, {
+           style: "invis"
+         }), Lb)))
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L87` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L212) · [Before (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L87)

```diff
-   39618: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => uF,
-       c: () => AF
-     });
-     var KF = IF(2029);
-     let sF = !1;
- 
-     function AF(FF) {
-       sF = FF
-     }
- 
-     function uF() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return sF || (0, KF.isTextEntry)(FF)
-     }
- ... (68 more removed lines; see GitHub link above)
+   44730: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       startWasmPadGameplay: () => tb
+     });
+     Qb(44738);
+     var Yb = Qb(44740),
+       Vb = Qb(44754),
+       Hb = Qb(2454),
+       Sb = Qb(44771),
+       rb = Qb(6817),
+       fb = Qb(6805),
+       mb = Qb(44780),
+       Ab = Qb(39482),
+       Fb = Qb(6830),
+       wb = Qb(44832),
+       Xb = Qb(3796),
+ ... (193 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L90-L91` → after: `L215-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L215-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L215-L260) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L90-L91)

```diff
-     }
- 
+   },
+   44794: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb,
+       f: () => fb,
+       i: () => rb
+     });
+     var Yb = Qb(1534),
+       Vb = Qb(44771);
+     const Hb = new TextDecoder,
+       Sb = new TextEncoder;
+ 
+     function rb(bb, Lb) {
+       const Qb = bb.queries.entityName(Lb);
+       if (Qb === Vb.Uc) return;
+       const Sb = bb.memoryData(bb.scratch(), 4 + Qb, 4, "entity_name's answer");
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L93` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L262) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L93)

```diff
-       return FF < 15 ? "<15" : FF < 30 ? "15-30" : FF < 50 ? "30-50" : "50+"
+       return bb.includes("Leaf Bed")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L97-L104` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L266-L267) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L97-L104)

```diff
-       return Math.round(10 * FF) / 10
-     }
-   },
-   42959: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF
-     });
-     var KF = IF(1524);
+       return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L107-L308` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L270) · [Before (L107-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L107-L308)

```diff
-       if ("error" === FF.type) {
-         const {
-           error: cF,
-           filename: IF
-         } = FF;
-         return cF instanceof Error && (IF.startsWith(window.location.origin) || IF.startsWith("wasm://"))
-       }
-       const cF = FF.reason;
-       if (cF instanceof Error) {
-         var IF;
-         const FF = `${cF.name}: ${cF.message}`;
-         return !(0, KF.q)(null !== (IF = cF.stack) && void 0 !== IF ? IF : "") && !(0, KF.l)(FF) && !(0, KF.m)(FF)
-       }
-       return "string" === typeof cF && !(0, KF.l)(cF)
-     }
-   },
- ... (186 more removed lines; see GitHub link above)
+       return bb.includes(" Strongbed")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L312-L349` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L274-L277) · [Before (L312-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L312-L349)

```diff
-       var cF;
-       return null !== (cF = FF.composedPath()[0]) && void 0 !== cF ? cF : FF.target
-     }
- 
-     function pF(FF, cF) {
-       return FF.push(cF), () => {
-         const IF = FF.indexOf(cF); - 1 !== IF && FF.splice(IF, 1)
-       }
-     }
-     const fF = "replayInput",
-       MF = new Set([...GF.y, ...GF.k].filter((FF => "replayViewerOpen" !== FF && "toggleFreeCam" !== FF)));
-     let eF = null;
- 
-     function DF() {
-       var FF;
-       return (null !== (FF = sF.b.get("customButtons")) && void 0 !== FF ? FF : []).filter(rF.g).map((FF => FF.keycode))
- ... (22 more removed lines; see GitHub link above)
+       return Yb(bb) || Vb(bb) || Hb(bb)
+     }
+     Qb.d(Lb, {
+       c: () => Sb,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L351-L353` → after: `L279-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L279-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L279-L291) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L351-L353)

```diff
-       f: () => bF
-     });
-     const KF = new Map,
+       i: () => Hb,
+       l: () => Vb
+     })
+   },
+   40458: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => mb
+     });
+     var Yb = Qb(40465),
+       Vb = Qb(11506);
+     const Hb = [],
+       Sb = [],
+       rb = [],
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L355-L379` → after: `L293-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L293-L306) · [Before (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L355-L379)

```diff
- 
-     function AF() {
-       for (const FF of sF) FF()
-     }
- 
-     function uF(FF) {
-       var cF;
-       return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
-         const cF = KF.get(FF) - 1;
-         0 === cF ? KF.delete(FF) : KF.set(FF, cF), AF()
-       }
-     }
- 
-     function iF() {
-       return [...KF.keys()]
-     }
- ... (9 more removed lines; see GitHub link above)
+     for (const Ab of Object.keys(Vb.l))(0, Yb.e)(Ab) ? Hb.push(Ab) : (0, Yb.l)(Ab) && Sb.push(Ab), (0, Yb.i)(Ab) && rb.push(Ab), (Ab.includes(" Bed Head") || Ab.includes(" Strongbed Head")) && fb.push(Ab);
+     const mb = {
+       leafBeds: Hb,
+       woolBeds: Sb,
+       strongBeds: rb,
+       beds: [...Hb, ...Sb, ...rb],
+       bedHeads: fb,
+       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+     }
+   },
+   8465: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb,
+       e: () => Vb,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L403-L427` → after: `L310-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/144.js#L310-L334) · [Before (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/144.js#L403-L427)

```diff
-       n: () => oF
-     });
-     const KF = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((FF => `Key${FF}`)), ...Array.from({
-         length: 10
-       }, ((FF, cF) => `Digit${cF}`)), ...Array.from({
-         length: 12
-       }, ((FF, cF) => `F${cF+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((FF, cF) => `Numpad${cF}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       sF = new Map(KF.map(((FF, cF) => [FF, cF])));
- 
-     function AF(FF) {
-       var cF;
-       return null !== (cF = sF.get(FF)) && void 0 !== cF ? cF : 0
-     }
-     const uF = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- ... (9 more removed lines; see GitHub link above)
+       p: () => Yb,
+       r: () => rb
+     });
+     let Yb = function(bb) {
+         return bb[bb.DEFAULT = 0] = "DEFAULT", bb[bb.BOAT = 1] = "BOAT", bb[bb.GLIDER = 2] = "GLIDER", bb[bb.BALLOON = 3] = "BALLOON", bb[bb.SLEEPING = 4] = "SLEEPING", bb[bb.RIDING_MOB = 5] = "RIDING_MOB", bb[bb.CAR = 6] = "CAR", bb[bb.HOVERCRAFT = 7] = "HOVERCRAFT", bb
+       }({}),
+       Vb = function(bb) {
+         return bb[bb.WOOD = 0] = "WOOD", bb[bb.OBSIDIAN = 1] = "OBSIDIAN", bb[bb.SPEED = 2] = "SPEED", bb
+       }({}),
+       Hb = function(bb) {
+         return bb[bb.WOOD = 0] = "WOOD", bb[bb.IRON = 1] = "IRON", bb[bb.GOLD = 2] = "GOLD", bb[bb.DIAMOND = 3] = "DIAMOND", bb
+       }({}),
+       Sb = function(bb) {
+         return bb[bb.YELLOW = 0] = "YELLOW", bb[bb.WHITE = 1] = "WHITE", bb[bb.RED = 2] = "RED", bb[bb.PURPLE = 3] = "PURPLE", bb[bb.PINK = 4] = "PINK", bb[bb.ORANGE = 5] = "ORANGE", bb[bb.MAGENTA = 6] = "MAGENTA", bb[bb.LIME = 7] = "LIME", bb[bb.LIGHT_GRAY = 8] = "LIGHT_GRAY", b … [truncated]
+       }({}),
+       rb = function(bb) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 146];
+ export const ids = [145];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L8)

```diff
-   8357: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => sF
-     });
-     var KF = IF(1490);
+   40210: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb) {
+       return !(Qb && !bb.aimable) && (!Lb || bb.gun && "head" !== Yb)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L11-L24` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L10-L14) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L11-L24)

```diff
-       let {
-         href: cF,
-         children: IF
-       } = FF;
-       return (0, KF.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: cF,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [IF, " ", (0, KF.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       return Math.max(.1 * bb, 1)
+     }
+ 
+     function Hb(bb, Lb) {
+       return !bb && Lb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L27` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L22) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L27)

```diff
-   8354: (FF, cF, IF) => {
+   40217: (bb, Lb, Qb) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L33-L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L25) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L33-L36)

```diff
-       f: () => rF,
-       j: () => oF,
-       n: () => bF,
-       q: () => iF
+       g: () => Sb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L45` → after: `L27-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L27-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L27-L46) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L38-L45)

```diff
-     var KF = IF(1393),
-       sF = IF(8357),
-       AF = IF(1490);
-     const uF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       iF = "https://openai.com/policies/terms-of-use/",
-       bF = "https://openai.com/policies/privacy-policy/",
-       oF = "https://openai.com/enterprise-privacy/",
-       rF = "https://legal.mistral.ai/terms/privacy-policy";
+     let Yb = null;
+     const Vb = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Hb = {
+         crosshairAccuracy: bb => {
+           const Lb = Vb.crosshairAccuracy.at(-1);
+           Lb ? Lb.hook(bb) : Yb = bb
+         },
+         turnDamageIndicators: bb => {
+           var Lb;
+           null === (Lb = Vb.turnDamageIndicators.at(-1)) || void 0 === Lb || Lb.hook(bb)
+         },
+         turnSoundCues: bb => {
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L47-L59` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L48-L59) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L47-L59)

```diff
-     function GF() {
-       const {
-         t: FF
-       } = (0, KF.F)();
-       return (0, AF.jsxs)(AF.Fragment, {
-         children: [FF("aiHelperSafetyCheck:notice"), " ", (0, AF.jsx)(sF.c, {
-           href: oF,
-           children: FF("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, AF.jsx)(sF.c, {
-           href: rF,
-           children: FF("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function Sb(bb, Lb) {
+       const Qb = {
+           hook: Lb
+         },
+         Sb = Vb[bb];
+       if (Sb.push(Qb), "crosshairAccuracy" === bb && null !== Yb) {
+         const bb = Yb;
+         Yb = null, Hb.crosshairAccuracy(bb)
+       }
+       return () => {
+         const bb = Sb.indexOf(Qb); - 1 !== bb && Sb.splice(bb, 1)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L63-L71` → after: `L63-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L63-L74) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L63-L71)

```diff
-       const {
-         t: FF
-       } = (0, KF.F)();
-       return (0, AF.jsxs)(AF.Fragment, {
-         children: [FF("superBotXd:deepSeekNotice"), " ", (0, AF.jsx)(sF.c, {
-           href: uF,
-           children: FF("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       return Hb
+     }
+   },
+   36742: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Hb,
+       c: () => Vb
+     });
+     var Yb = Qb(23);
+ 
+     function Vb(bb, Lb) {
+       return bb && !Lb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L75-L86` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L78) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L75-L86)

```diff
-       const {
-         t: FF
-       } = (0, KF.F)();
-       return (0, AF.jsxs)(AF.Fragment, {
-         children: [FF("aiHelperChatGpt:notice"), " ", (0, AF.jsx)(sF.c, {
-           href: iF,
-           children: FF("aiHelperChatGpt:terms")
-         }), " ", (0, AF.jsx)(sF.c, {
-           href: bF,
-           children: FF("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return Vb(Yb.c.get("isTouchScreen"), Yb.c.get("clientEscMenuOptions").touchActionButtons)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L89-L91` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L81-L84) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L89-L91)

```diff
-   8348: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => PF
+   41402: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Fb,
+       g: () => Sb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L93-L105` → after: `L86-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L86-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L86-L3483) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L93-L105)

```diff
-     const KF = 36;
-     var sF = IF(83),
-       AF = IF(1393),
-       uF = IF(810),
-       iF = IF(887),
-       bF = IF(1714),
-       oF = IF(1576),
-       rF = IF(26),
-       GF = IF(1967),
-       kF = IF(4364),
-       QF = IF(4366),
-       YF = IF(4932),
-       zF = IF(1490);
+     var Yb = Qb(11521),
+       Vb = Qb(11506),
+       Hb = Qb(445);
+     const Sb = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Maple Door Top",
+           x: 0,
+           y: 1,
+           z: 0
+         }]
+ ... (3382 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L108-L223` → after: `L3486-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L3486-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L3486-L3643) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: cF
-       } = FF;
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, zF.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, zF.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, zF.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, zF.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, zF.jsxs)("table", {
-           children: [(0, zF.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return {
+         [`${bb} Banner`]: {
+           positions: [{
+             block: `${bb} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${bb} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+         },
+         [`${bb} Banner|meta|rot2|bot`]: {
+           positions: [{
+ ... (142 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L227-L585` → after: `L3647-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L3647-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L3647-L3820) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: cF
-       } = FF;
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, zF.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, zF.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, zF.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, zF.jsxs)("table", {
-           children: [(0, zF.jsxs)("tr", {
-             children: [(0, zF.jsx)("td", {
-               children: (0, zF.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       const Lb = (0, Hb.ic)(bb);
+       return {
+         [Lb]: {
+           positions: [{
+             block: Lb,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${Lb} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_${Lb} Top Right`,
+             x: -1,
+ ... (158 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L590` → after: `L3879-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L3879-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L3879-L3880) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L590)

```diff
-         allowsPersonalizedAds: cF
+         dx: Lb,
+         dz: Qb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L592-L1018` → after: `L3882-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L3882-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L3882-L3998) · [Before (L592-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L592-L1018)

```diff
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, zF.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, zF.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, zF.jsxs)("table", {
-           children: [(0, zF.jsxs)("tr", {
-             children: [(0, zF.jsx)("td", {
-               children: (0, zF.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, zF.jsx)("td", {
-               children: (0, zF.jsx)("p", {
-                 children: "What They Collect"
- ... (411 more removed lines; see GitHub link above)
+       return [Lb, 0, Qb]
+     }));
+ 
+     function rb(bb) {
+       const Lb = Yb.f[bb];
+       return !!Lb && bb !== Yb.b && !Lb.model && !Lb.lX && !1 !== Lb.solid && !Lb.Ak
+     }
+     class fb {
+       constructor(bb) {
+         this.model = bb, this.reshapeOffsets = [...Sb, [0, -1, 0]]
+       }
+       handles(bb) {
+         const Lb = Yb.f[bb];
+         return (null === Lb || void 0 === Lb ? void 0 : Lb.model) === this.model && void 0 !== Lb.attachedTop
+       }
+       affects(bb) {
+ ... (101 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1021-L1059` → after: `L4112-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4112-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4112-L4126) · [Before (L1021-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1021-L1059)

```diff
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
-         },
- ... (23 more removed lines; see GitHub link above)
+         MS: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(Hb.Cc.map((bb => [bb, !0]))),
+         pose: "sitting",
+         effect: {
+           name: "Boating",
+           icon: "Boating"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1061-L1143` → after: `L4128-L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4128-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4128-L4143) · [Before (L1061-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1061-L1143)

```diff
-         EE: {
-           name: "Estonia",
-           status: "off"
-         },
-         ES: {
-           name: "Spain",
-           status: "off"
-         },
-         FI: {
-           name: "Finland",
-           status: "off"
-         },
-         FR: {
-           name: "France",
-           status: "off"
-         },
- ... (67 more removed lines; see GitHub link above)
+         speedMultiplier: .25,
+         fluidSpeedMultiplier: 40,
+         airSpeedMultiplier: 32,
+         speedMultiplierByBlock: Object.fromEntries(Hb.Cc.map((bb => [bb, 40]))),
+         movementForceMultiplier: .03,
+         maxPushDistance: 7.3,
+         standingFriction: .4,
+         disableFootstepSounds: !0
+       },
+       rb = {
+         [Yb.e.WOOD]: {},
+         [Yb.e.OBSIDIAN]: {
+           effect: {
+             name: "Boating",
+             icon: "Obsidian Boating"
+           }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1145-L1147` → after: `L4145-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4145-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4145-L4185) · [Before (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1145-L1147)

```diff
-         MF: {
-           name: "Saint Martin",
-           status: "off"
+         [Yb.e.SPEED]: {
+           fluidSpeedMultiplier: 60,
+           airSpeedMultiplier: 56,
+           movementForceMultiplier: .07,
+           steering: {
+             turnRate: 1.6,
+             corneringSpeedDamping: .2,
+             gripStrength: 4.5,
+             gripInFluid: !0
+           },
+           horizontalBounciness: .2,
+           fluidDragVertical: 1,
+           fluidSkip: {
+             minSpeed: 11,
+             launchSpeedFraction: .4,
+             launchApproachRate: 25
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1149-L1151` → after: `L4187-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4187-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4187-L4210) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1149-L1151)

```diff
-         MQ: {
-           name: "Martinique",
-           status: "off"
+         speedMultiplier: 12,
+         fluidSpeedMultiplier: .4 / 12,
+         movementForceMultiplier: .5,
+         maxPushDistance: 10,
+         standingFriction: 2,
+         disableFootstepSounds: !0,
+         horizontalBounciness: .6,
+         steering: fb
+       },
+       Ab = {
+         ...fb,
+         gripStrength: 5,
+         turnRate: 2.2
+       },
+       Fb = {
+         MS: 3,
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1153-L1155` → after: `L4212-L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4212-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4212-L4231) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1153-L1155)

```diff
-         MT: {
-           name: "Malta",
-           status: "off"
+         horizontalBounciness: .3,
+         verticalBounciness: .4,
+         steering: Ab,
+         minVerticalSpeedToBounce: 2,
+         verticalImpactCameraShake: {
+           minSpeed: 4,
+           intensityPerSpeed: .025,
+           maxIntensity: .5,
+           durationMs: 250
+         }
+       };
+ 
+     function wb(bb, Lb) {
+       return {
+         ...Fb,
+         speedMultiplier: Lb,
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1157-L1159` → after: `L4233-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4233-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4233-L4252) · [Before (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1157-L1159)

```diff
-         NL: {
-           name: "the Netherlands",
-           status: "off"
+         horizontalBounciness: 0,
+         steering: {
+           ...Ab,
+           turnRate: 1.65
+         }
+       }
+     }
+     const Xb = {
+       [Yb.g.KART]: {},
+       [Yb.g.OFF_ROADER]: Fb,
+       [Yb.g.CAR]: {
+         MS: 2.75,
+         gravityMultiplier: 3.5,
+         jumpMultiplier: 2.625,
+         speedMultiplier: 11,
+         fluidSpeedMultiplier: .0367,
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1161-L1163` → after: `L4254-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4254-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4254-L4258) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1161-L1163)

```diff
-         NO: {
-           name: "Norway",
-           status: "off"
+         horizontalBounciness: .45,
+         steering: {
+           ...fb,
+           gripStrength: 7.5,
+           turnRate: 2.6
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1165-L1167` → after: `L4260-L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4260-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4260-L4265) · [Before (L1165-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1165-L1167)

```diff
-         PL: {
-           name: "Poland",
-           status: "off"
+         minVerticalSpeedToBounce: 2,
+         verticalImpactCameraShake: {
+           minSpeed: 4,
+           intensityPerSpeed: .0125,
+           maxIntensity: .25,
+           durationMs: 250
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1169-L1171` → after: `L4267-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4267-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4267-L4282) · [Before (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1169-L1171)

```diff
-         PT: {
-           name: "Portugal",
-           status: "off"
+         speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block",  … [truncated]
+       },
+       [Yb.g.GOLD_MINING_DRILL]: wb("Gold Mining Drill", 5),
+       [Yb.g.IRON_MINING_DRILL]: wb("Iron Mining Drill", 4),
+       [Yb.g.DIAMOND_MINING_DRILL]: wb("Diamond Mining Drill", 6),
+       [Yb.g.MOONSTONE_MINING_DRILL]: wb("Moonstone Mining Drill", 7),
+       [Yb.g.ARMORED_CAR]: {
+         MS: 4.5,
+         gravityMultiplier: 4,
+         jumpMultiplier: 2.5,
+         speedMultiplier: 9,
+         fluidSpeedMultiplier: .4 / 9,
+         riderOffset: [0, .25, -.2],
+         effect: {
+           name: "Driving",
+           icon: "Armored Car"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1173-L1175` → after: `L4284-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4284-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4284-L4291) · [Before (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1173-L1175)

```diff
-         RE: {
-           name: "R\xe9union",
-           status: "off"
+         standingFriction: 1.6,
+         horizontalBounciness: .15,
+         verticalBounciness: .15,
+         steering: {
+           ...fb,
+           gripStrength: 6,
+           turnRate: 1.6,
+           corneringSpeedDamping: .35
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1177-L1179` → after: `L4293-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4293-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4293-L4324) · [Before (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1177-L1179)

```diff
-         RO: {
-           name: "Romania",
-           status: "off"
+         minVerticalSpeedToBounce: 2,
+         verticalImpactCameraShake: {
+           minSpeed: 4,
+           intensityPerSpeed: .03,
+           maxIntensity: .5,
+           durationMs: 300
+         }
+       }
+     };
+ 
+     function Gb(bb) {
+       return {
+         model: "cameraDirection",
+         maxSpeed: bb,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1181-L1183` → after: `L4326-L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4326-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4326-L4329) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1181-L1183)

```diff
-         SE: {
-           name: "Sweden",
-           status: "off"
+         airborneMode: {
+           activeMovementType: Yb.l.GLIDING,
+           durationMs: null,
+           exitsVehicleOnEnd: !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1185-L1187` → after: `L4331-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4331-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4331-L4336) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1185-L1187)

```diff
-         SI: {
-           name: "Slovenia",
-           status: "off"
+         airborneMovement: Gb(13)
+       },
+       kb = {
+         [Yb.h.WOOD]: {},
+         [Yb.h.IRON]: {
+           airborneMovement: Gb(17)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1189-L1191` → after: `L4338-L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4338-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4338-L4339) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1189-L1191)

```diff
-         SK: {
-           name: "Slovakia",
-           status: "off"
+         [Yb.h.GOLD]: {
+           airborneMovement: Gb(21)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1193-L1195` → after: `L4341-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4341-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4341-L4342) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1193-L1195)

```diff
-         YT: {
-           name: "Mayotte",
-           status: "off"
+         [Yb.h.DIAMOND]: {
+           airborneMovement: Gb(25)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1199-L1209` → after: `L4346-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4346-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4346-L4352) · [Before (L1199-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1199-L1209)

```diff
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
+         gravityMultiplier: 0,
+         upwardImpulseOnUse: 20,
+         ...lb("Red"),
+         airborneMode: {
+           activeMovementType: Yb.l.FLOATING,
+           durationMs: 16e3,
+           exitsVehicleOnEnd: !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1211-L1213` → after: `L4354-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4354-L4355) · [Before (L1211-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1211-L1213)

```diff
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
+         airborneMovement: {
+           model: "heading"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1215-L1249` → after: `L4357-L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4357-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4357-L4526) · [Before (L1215-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1215-L1249)

```diff
-         "CA-NB": {
-           name: "New Brunswick",
-           status: "linked"
-         },
-         "CA-NL": {
-           name: "Newfoundland and Labrador",
-           status: "linked"
-         },
-         "CA-NS": {
-           name: "Nova Scotia",
-           status: "linked"
-         },
-         "CA-NT": {
-           name: "the Northwest Territories",
-           status: "linked"
-         },
- ... (19 more removed lines; see GitHub link above)
+         airborneFallSpeedLimit: {
+           maxFallSpeed: 3,
+           slowDownSeconds: .15,
+           compensateGravity: !0
+         }
+       },
+       ab = {
+         [Yb.d.YELLOW]: lb("Yellow"),
+         [Yb.d.WHITE]: lb("White"),
+         [Yb.d.RED]: lb("Red"),
+         [Yb.d.PURPLE]: lb("Purple"),
+         [Yb.d.PINK]: lb("Pink"),
+         [Yb.d.ORANGE]: lb("Orange"),
+         [Yb.d.MAGENTA]: lb("Magenta"),
+         [Yb.d.LIME]: lb("Lime"),
+         [Yb.d.LIGHT_GRAY]: lb("Light Gray"),
+ ... (154 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1251-L1253` → after: `L4528-L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4528-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4528-L4542) · [Before (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1251-L1253)

```diff
-         "US-AK": {
-           name: "Alaska",
-           status: "linked"
+         movementForceMultiplier: 0,
+         disableBaseMovement: !0
+       }, Nb),
+       [Yb.p.RIDING_MOB]: new zb({
+         MS: 1,
+         fluidDrag: 4,
+         gravityMultiplier: 6,
+         canRun: !0,
+         jumpMultiplier: 1,
+         canAutoStep: !0,
+         height: 1.5,
+         pose: "riding",
+         effect: {
+           name: "Riding",
+           icon: "Riding"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1255-L1257` → after: `L4544-L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4544-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4544-L4563) · [Before (L1255-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1255-L1257)

```diff
-         "US-AL": {
-           name: "Alabama",
-           status: "linked"
+         speedMultiplier: 2.25,
+         movementForceMultiplier: .9
+       }, {}),
+       [Yb.p.CAR]: new zb(mb, Xb),
+       [Yb.p.HOVERCRAFT]: new zb({
+         MS: .5,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 3,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: .7,
+         canAutoStep: !0,
+         riderOffset: [0, .25, -.25],
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1259-L1261` → after: `L4565-L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4565-L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4565-L4927) · [Before (L1259-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1259-L1261)

```diff
-         "US-AR": {
-           name: "Arkansas",
-           status: "linked"
+         speedMultiplier: 9,
+         movementForceMultiplier: .11,
+         maxPushDistance: 6,
+         standingFriction: .4,
+         disableFootstepSounds: !0
+       }, {})
+     };
+ 
+     function Kb(bb) {
+       return eb[bb]
+     }
+ 
+     function pb(bb, Lb) {
+       return eb[bb].getAllSettingsForTier(Lb)
+     }
+ 
+ ... (347 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1263-L1265` → after: `L4929-L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4929-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4929-L4948) · [Before (L1263-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1263-L1265)

```diff
-         "US-AZ": {
-           name: "Arizona",
-           status: "linked"
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+       Fb = {
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .75, -.35]
+         }]
+       };
+ 
+     function wb(bb, Lb, Qb) {
+       return {
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1267-L1269` → after: `L4950-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4950-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4950-L4975) · [Before (L1267-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1267-L1269)

```diff
-         "US-CA": {
-           name: "California",
-           status: "linked"
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+             name: "Driving",
+             icon: bb
+           },
+           ...Qb
+         }
+       }
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1271-L1273` → after: `L4977-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4977-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4977-L4985) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1271-L1273)

```diff
-         "US-CO": {
-           name: "Colorado",
-           status: "linked"
+         "Obsidian Boat": {
+           meshItemName: "INTERNAL_MESH_Obsidian Boat",
+           physicsState: {
+             type: Yb.p.BOAT,
+             tier: Yb.e.OBSIDIAN
+           },
+           validBlockIds: [rb, fb],
+           meshSize: 1.2,
+           placeSound: "splash1"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1275-L1277` → after: `L4987-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4987-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4987-L4995) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1275-L1277)

```diff
-         "US-CT": {
-           name: "Connecticut",
-           status: "linked"
+         Speedboat: {
+           meshItemName: "INTERNAL_MESH_Speedboat",
+           physicsState: {
+             type: Yb.p.BOAT,
+             tier: Yb.e.SPEED
+           },
+           validBlockIds: [rb],
+           meshSize: 1.2,
+           placeSound: "splash1"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1279-L1281` → after: `L4997-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4997-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L4997-L5005) · [Before (L1279-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1279-L1281)

```diff
-         "US-DC": {
-           name: "the District of Columbia (Washington, DC)",
-           status: "linked"
+         Hovercraft: {
+           meshItemName: "INTERNAL_MESH_Hovercraft",
+           physicsState: {
+             type: Yb.p.HOVERCRAFT,
+             tier: null
+           },
+           validBlockIds: "solidBlocksOrFluid",
+           meshSize: 4,
+           placeSound: null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1283-L1285` → after: `L5007-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5007-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5007-L5009) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1283-L1285)

```diff
-         "US-DE": {
-           name: "Delaware",
-           status: "linked"
+         "Yellow Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Yellow Kart"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1287-L1289` → after: `L5011-L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5011-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5011-L5013) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1287-L1289)

```diff
-         "US-FL": {
-           name: "Florida",
-           status: "linked"
+         "White Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_White Kart"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1291-L1293` → after: `L5015-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5015-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5015-L5017) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1291-L1293)

```diff
-         "US-GA": {
-           name: "Georgia",
-           status: "linked"
+         "Red Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Red Kart"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1295-L1297` → after: `L5019-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5019-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5019-L5021) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1295-L1297)

```diff
-         "US-HI": {
-           name: "Hawaii",
-           status: "linked"
+         "Purple Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Purple Kart"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1299-L1301` → after: `L5023-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5023-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5023-L5025) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1299-L1301)

```diff
-         "US-IA": {
-           name: "Iowa",
-           status: "linked"
+         "Pink Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Pink Kart"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1303-L1305` → after: `L5027-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5027-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5027-L5029) · [Before (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1303-L1305)

```diff
-         "US-ID": {
-           name: "Idaho",
-           status: "linked"
+         "Orange Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Orange Kart"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1307-L1309` → after: `L5031-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5031-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5031-L5033) · [Before (L1307-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1307-L1309)

```diff
-         "US-IL": {
-           name: "Illinois",
-           status: "linked"
+         "Magenta Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Magenta Kart"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1311-L1313` → after: `L5035-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5035-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5035-L5037) · [Before (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1311-L1313)

```diff
-         "US-IN": {
-           name: "Indiana",
-           status: "linked"
+         "Lime Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Lime Kart"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1315-L1317` → after: `L5039-L5041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5039-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5039-L5041) · [Before (L1315-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1315-L1317)

```diff
-         "US-KS": {
-           name: "Kansas",
-           status: "linked"
+         "Light Gray Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Light Gray Kart"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1319-L1321` → after: `L5043-L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5043-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5043-L5045) · [Before (L1319-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1319-L1321)

```diff
-         "US-KY": {
-           name: "Kentucky",
-           status: "linked"
+         "Light Blue Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Light Blue Kart"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1323-L1325` → after: `L5047-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5047-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5047-L5049) · [Before (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1323-L1325)

```diff
-         "US-LA": {
-           name: "Louisiana",
-           status: "linked"
+         "Green Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Green Kart"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1327-L1329` → after: `L5051-L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5051-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5051-L5053) · [Before (L1327-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1327-L1329)

```diff
-         "US-MA": {
-           name: "Massachusetts",
-           status: "linked"
+         "Gray Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Gray Kart"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1331-L1333` → after: `L5055-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5055-L5057) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1331-L1333)

```diff
-         "US-MD": {
-           name: "Maryland",
-           status: "linked"
+         "Cyan Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Cyan Kart"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1335-L1337` → after: `L5059-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5059-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5059-L5061) · [Before (L1335-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1335-L1337)

```diff
-         "US-ME": {
-           name: "Maine",
-           status: "linked"
+         "Brown Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Brown Kart"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1339-L1341` → after: `L5063-L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5063-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5063-L5065) · [Before (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1339-L1341)

```diff
-         "US-MI": {
-           name: "Michigan",
-           status: "linked"
+         "Blue Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Blue Kart"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1343-L1345` → after: `L5067-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5067-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5067-L5069) · [Before (L1343-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1343-L1345)

```diff
-         "US-MN": {
-           name: "Minnesota",
-           status: "linked"
+         "Black Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Black Kart"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1347-L1349` → after: `L5071-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5071-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5071-L5086) · [Before (L1347-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1347-L1349)

```diff
-         "US-MO": {
-           name: "Missouri",
-           status: "linked"
+         "Off Roader": {
+           meshItemName: "INTERNAL_MESH_Off Roader",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.OFF_ROADER
+           },
+           validBlockIds: "solidBlocks",
+           meshSize: 4,
+           placeSound: null,
+           seats: [{
+             role: "driver",
+             localOffset: [0, .25, -.2]
+           }, {
+             role: "passenger",
+             localOffset: [0, .25, -1.2]
+           }]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1351-L1353` → after: `L5088-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5088-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5088-L5094) · [Before (L1351-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1351-L1353)

```diff
-         "US-MS": {
-           name: "Mississippi",
-           status: "linked"
+         "Gold Mining Drill": {
+           ...Fb,
+           meshItemName: "INTERNAL_MESH_Gold Mining Drill",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.GOLD_MINING_DRILL
+           }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1355-L1357` → after: `L5096-L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5096-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5096-L5102) · [Before (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1355-L1357)

```diff
-         "US-MT": {
-           name: "Montana",
-           status: "linked"
+         "Iron Mining Drill": {
+           ...Fb,
+           meshItemName: "INTERNAL_MESH_Iron Mining Drill",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.IRON_MINING_DRILL
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1359-L1361` → after: `L5104-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5104-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5104-L5110) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1359-L1361)

```diff
-         "US-NC": {
-           name: "North Carolina",
-           status: "linked"
+         "Diamond Mining Drill": {
+           ...Fb,
+           meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.DIAMOND_MINING_DRILL
+           }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1363-L1365` → after: `L5112-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5112-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5112-L5118) · [Before (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1363-L1365)

```diff
-         "US-ND": {
-           name: "North Dakota",
-           status: "linked"
+         "Moonstone Mining Drill": {
+           ...Fb,
+           meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.MOONSTONE_MINING_DRILL
+           }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1367-L1369` → after: `L5120-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5120-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5120-L5135) · [Before (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1367-L1369)

```diff
-         "US-NE": {
-           name: "Nebraska",
-           status: "linked"
+         "Armored Car": {
+           meshItemName: "INTERNAL_MESH_Armored Car",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.ARMORED_CAR
+           },
+           validBlockIds: "solidBlocks",
+           meshSize: 4,
+           placeSound: null,
+           seats: [{
+             role: "driver",
+             localOffset: [0, .25, -.2]
+           }, {
+             role: "passenger",
+             localOffset: [0, .25, -1.2]
+           }]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1371-L1373` → after: `L5137-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5137-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5137-L5145) · [Before (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1371-L1373)

```diff
-         "US-NH": {
-           name: "New Hampshire",
-           status: "linked"
+         "Light Blue Car": {
+           meshItemName: "INTERNAL_MESH_Car",
+           physicsState: {
+             type: Yb.p.CAR,
+             tier: Yb.g.CAR
+           },
+           validBlockIds: "solidBlocks",
+           meshSize: 4,
+           placeSound: null
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1375-L1377` → after: `L5147-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5147-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5147-L5168) · [Before (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1375-L1377)

```diff
-         "US-NJ": {
-           name: "New Jersey",
-           status: "linked"
+         "City Mini": wb("City Mini", Yb.g.CAR),
+         "Muscle Car": wb("Muscle Car", Yb.g.CAR),
+         "Police Car": wb("Police Car", Yb.g.CAR),
+         "F1 Racer": wb("F1 Racer", Yb.g.KART),
+         Truck: wb("Truck", Yb.g.ARMORED_CAR),
+         "Monster Truck": wb("Monster Truck", Yb.g.OFF_ROADER),
+         "Amphibious Buggy": {
+           ...wb("Amphibious Buggy", Yb.g.OFF_ROADER, {
+             MS: .5,
+             fluidDragVertical: 2,
+             fluidDragHorizontal: .5,
+             fluidSpeedMultiplier: .6,
+             steering: {
+               ...(0, Sb.f)(Yb.p.CAR, Yb.g.OFF_ROADER).steering,
+               gripInFluid: !0
+             }
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1379-L1381` → after: `L5170-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5170-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5170-L5201) · [Before (L1379-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1379-L1381)

```diff
-         "US-NM": {
-           name: "New Mexico",
-           status: "linked"
+         Motorcycle: wb("Motorcycle", Yb.g.KART)
+       },
+       Gb = Object.values(Xb).map((bb => bb.meshItemName));
+ 
+     function Tb(bb) {
+       for (const Lb of Vb.b)
+         if (Xb[Lb].meshItemName === bb) return Lb;
+       return null
+     }
+ 
+     function kb(bb, Lb) {
+       const Qb = bb.validBlockIds;
+       if (Array.isArray(Qb)) return Qb.includes(Lb);
+       if (Lb === mb) return !1;
+       if ("solidBlocks" === Qb) return !0 !== Hb.f[Lb].lX;
+       if ("solidBlocksOrFluid" === Qb) return !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1383-L1385` → after: `L5203-L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5203-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5203-L5208) · [Before (L1383-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1383-L1385)

```diff
-         "US-NV": {
-           name: "Nevada",
-           status: "linked"
+         "White Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.WHITE
+           }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1387-L1389` → after: `L5210-L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5210-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5210-L5215) · [Before (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1387-L1389)

```diff
-         "US-NY": {
-           name: "New York",
-           status: "linked"
+         "Red Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.RED
+           }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1391-L1393` → after: `L5217-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5217-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5217-L5222) · [Before (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1391-L1393)

```diff
-         "US-OH": {
-           name: "Ohio",
-           status: "linked"
+         "Purple Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.PURPLE
+           }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1395-L1397` → after: `L5224-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5224-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5224-L5229) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1395-L1397)

```diff
-         "US-OK": {
-           name: "Oklahoma",
-           status: "linked"
+         "Pink Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.PINK
+           }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1399-L1401` → after: `L5231-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5231-L5236) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1399-L1401)

```diff
-         "US-OR": {
-           name: "Oregon",
-           status: "linked"
+         "Orange Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.ORANGE
+           }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1403-L1405` → after: `L5238-L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5238-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5238-L5243) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1403-L1405)

```diff
-         "US-PA": {
-           name: "Pennsylvania",
-           status: "linked"
+         "Magenta Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.MAGENTA
+           }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1407-L1409` → after: `L5245-L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5245-L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5245-L5250) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1407-L1409)

```diff
-         "US-RI": {
-           name: "Rhode Island",
-           status: "linked"
+         "Lime Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.LIME
+           }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1411-L1413` → after: `L5252-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5252-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5252-L5257) · [Before (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1411-L1413)

```diff
-         "US-SC": {
-           name: "South Carolina",
-           status: "off"
+         "Light Gray Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.LIGHT_GRAY
+           }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1415-L1417` → after: `L5259-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5259-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5259-L5264) · [Before (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1415-L1417)

```diff
-         "US-SD": {
-           name: "South Dakota",
-           status: "linked"
+         "Light Blue Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.LIGHT_BLUE
+           }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1419-L1421` → after: `L5266-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5266-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5266-L5271) · [Before (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1419-L1421)

```diff
-         "US-TN": {
-           name: "Tennessee",
-           status: "linked"
+         "Green Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.GREEN
+           }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1423-L1425` → after: `L5273-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5273-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5273-L5278) · [Before (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1423-L1425)

```diff
-         "US-TX": {
-           name: "Texas",
-           status: "linked"
+         "Gray Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.GRAY
+           }
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1427-L1429` → after: `L5280-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5280-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5280-L5285) · [Before (L1427-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1427-L1429)

```diff
-         "US-UT": {
-           name: "Utah",
-           status: "linked"
+         "Cyan Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.CYAN
+           }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1431-L1433` → after: `L5287-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5287-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5287-L5292) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1431-L1433)

```diff
-         "US-VA": {
-           name: "Virginia",
-           status: "linked"
+         "Brown Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.BROWN
+           }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1435-L1437` → after: `L5294-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5294-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5294-L5299) · [Before (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1435-L1437)

```diff
-         "US-VT": {
-           name: "Vermont",
-           status: "linked"
+         "Blue Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.BLUE
+           }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1439-L1441` → after: `L5301-L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5301-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5301-L5327) · [Before (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1439-L1441)

```diff
-         "US-WA": {
-           name: "Washington",
-           status: "linked"
+         "Black Balloon": {
+           ...ib,
+           physicsState: {
+             type: Yb.p.BALLOON,
+             tier: Yb.d.BLACK
+           }
+         }
+       };
+ 
+     function lb(bb) {
+       var Lb;
+       return null === bb || void 0 === bb ? null : null !== (Lb = ab[bb]) && void 0 !== Lb ? Lb : null
+     }
+     const Nb = {
+         meshAttachment: {
+           size: 3,
+ ... (11 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1443-L1445` → after: `L5329-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5329-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5329-L5334) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1443-L1445)

```diff
-         "US-WI": {
-           name: "Wisconsin",
-           status: "linked"
+         "Iron Hang Glider": {
+           ...Nb,
+           physicsState: {
+             type: Yb.p.GLIDER,
+             tier: Yb.h.IRON
+           }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1447-L1449` → after: `L5336-L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5336-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5336-L5341) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1447-L1449)

```diff
-         "US-WV": {
-           name: "West Virginia",
-           status: "linked"
+         "Gold Hang Glider": {
+           ...Nb,
+           physicsState: {
+             type: Yb.p.GLIDER,
+             tier: Yb.h.GOLD
+           }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1451-L1453` → after: `L5343-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5343-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5343-L5348) · [Before (L1451-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1451-L1453)

```diff
-         "US-WY": {
-           name: "Wyoming",
-           status: "linked"
+         "Diamond Hang Glider": {
+           ...Nb,
+           physicsState: {
+             type: Yb.p.GLIDER,
+             tier: Yb.h.DIAMOND
+           }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1459-L1558` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5353) · [Before (L1459-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1459-L1558)

```diff
-       return FF.replace(/^the /, "").localeCompare(cF.replace(/^the /, ""))
-     }
-     const pF = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
-     });
- 
-     function fF() {
-       const {
-         countries: FF,
-         subdivisions: cF
-       } = function(FF) {
-         const cF = [],
-           IF = [];
-         for (const [KF, sF] of Object.entries(VF))
-           if ("bySubdivision" === sF.status) {
-             const cF = Object.entries(tF).filter((cF => {
- ... (84 more removed lines; see GitHub link above)
+       return null === bb ? `none:${Lb}` : `${bb.physicsState.type}:${bb.physicsState.tier}:${Lb}`
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1561-L1641` → after: `L5356-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5356-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5356-L5358) · [Before (L1561-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1561-L1641)

```diff
-     function DF() {
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, zF.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, zF.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, zF.jsxs)("ul", {
-           children: [(0, zF.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, zF.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, zF.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, zF.jsx)("li", {
- ... (65 more removed lines; see GitHub link above)
+     function zb(bb) {
+       var Lb;
+       return null === bb || void 0 === bb ? null : null !== (Lb = sb[bb]) && void 0 !== Lb ? Lb : null
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1643` → after: `L5360-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5360-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5360-L5361) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1643)

```diff
-     var LF = IF(8354);
+     const Pb = new Set(Object.values(ab).map((bb => bb.physicsState.type))),
+       gb = new Set(Object.values(sb).map((bb => bb.physicsState.type)));
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1646-L1685` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5364) · [Before (L1646-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1646-L1685)

```diff
-       let {
-         section: cF
-       } = FF;
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsxs)("h3", {
-           children: [cF, " The AI Helper in the Code Editor"]
-         }), (0, zF.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, zF.jsxs)("ul", {
-           children: [(0, zF.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: LF.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, zF.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       return Pb.has(bb)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1689-L1777` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5368) · [Before (L1689-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1689-L1777)

```diff
-       let {
-         section: cF
-       } = FF;
-       return (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, zF.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, zF.jsxs)("table", {
-           children: [(0, zF.jsxs)("tr", {
-             children: [(0, zF.jsx)("td", {
-               children: (0, zF.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, zF.jsx)("td", {
-               children: (0, zF.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       return gb.has(bb)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1780-L1939` → after: `L5371-L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5371-L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5371-L5374) · [Before (L1780-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1780-L1939)

```diff
-     function aF() {
-       const {
-         t: FF
-       } = (0, AF.F)(), cF = !(0, iF.shouldUseUkPrivacyPolicy)(), IF = QF.e ? "2.7" : "2.5";
-       return (0, zF.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, zF.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: FF("homePage:privacyPolicy")
-         }), (0, zF.jsx)("p", {
-           children: (0, zF.jsxs)("em", {
-             children: ["Last updated: ", kF.i.toLocaleDateString()]
-           })
-         }), (0, zF.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, zF.jsx)("h2", {
- ... (144 more removed lines; see GitHub link above)
+     function Kb(bb) {
+       return bb === Yb.p.DEFAULT || function(bb) {
+         return Pb.has(bb) || gb.has(bb)
+       }(bb)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1942-L1959` → after: `L5377-L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5377-L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5377-L5378) · [Before (L1942-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1942-L1959)

```diff
-     function qF() {
-       const {
-         adMobPrivacyOptionsRequired: FF
-       } = (0, rF.n)(["adMobPrivacyOptionsRequired"]);
-       if (!FF) return null;
-       return (0, zF.jsx)(bF.e, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await GF.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (FF) {
-               console.error("Failed to open AdMob privacy options:", FF)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function pb(bb) {
+       return !Kb(bb) && bb !== Yb.p.SLEEPING
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1962-L1979` → after: `L5425-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5425-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/145.js#L5425-L5433) · [Before (L1962-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/145.js#L1962-L1979)

```diff
-     function PF() {
-       return (0, sF.useEffect)((() => {
-         const FF = window.location.hash.slice(1);
-         var cF;
-         "" !== FF && (null === (cF = document.getElementById(FF)) || void 0 === cF || cF.scrollIntoView())
-       }), []), (0, zF.jsxs)(zF.Fragment, {
-         children: [(0, uF.isDiscordClient)() && (0, zF.jsx)(zF.Fragment, {
-           children: (0, zF.jsx)(bF.e, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, oF.u)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, zF.jsx)(qF, {}), (0, zF.jsx)(YF.c, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function Sb(bb) {
+       const Lb = bb.indexOf("|");
+       return -1 === Lb ? {
+         item: bb,
+         clientPredictedThrower: null
+       } : {
+         item: bb.slice(0, Lb),
+         clientPredictedThrower: bb.slice(Lb + 1)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/146.js#L4)

```diff
-   8354: (FF, cF, IF) => {
+   8467: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L6-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/146.js#L6) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/146.js#L6-L13)

```diff
-       WorldCodeAiChatGptNotice: () => QF,
-       WorldCodeAiDeepSeekNotice: () => kF,
-       WorldCodeAiMistralNotice: () => GF,
-       d: () => uF,
-       f: () => rF,
-       j: () => oF,
-       n: () => bF,
-       q: () => iF
+       e: () => Yb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L15-L63` → after: `L8-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L8-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L177) · [Before (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/146.js#L15-L63)

```diff
-     var KF = IF(1393),
-       sF = IF(8357),
-       AF = IF(1490);
-     const uF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       iF = "https://openai.com/policies/terms-of-use/",
-       bF = "https://openai.com/policies/privacy-policy/",
-       oF = "https://openai.com/enterprise-privacy/",
-       rF = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function GF() {
-       const {
-         t: FF
-       } = (0, KF.F)();
-       return (0, AF.jsxs)(AF.Fragment, {
-         children: [FF("aiHelperSafetyCheck:notice"), " ", (0, AF.jsx)(sF.c, {
-           href: oF,
- ... (33 more removed lines; see GitHub link above)
+     const Yb = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+ ... (154 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [146, 147, 746];
+ export const ids = [147];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L4)

```diff
-   8357: (FF, cF, IF) => {
+   8486: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L6)

```diff
-       c: () => sF
+       e: () => Sb,
+       f: () => Vb,
+       i: () => Hb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L8-L10` → after: `L10-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L10-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L239) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L8-L10)

```diff
-     var KF = IF(1490);
- 
-     function sF(FF) {
+     var Yb = Qb(1231);
+     class Vb extends Error {
+       constructor(bb) {
+         super("The game server didn't answer in time"), this.leg = bb, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const Hb = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (214 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L12-L13` → after: `L241-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L241-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L241-L304) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L12-L13)

```diff
-         href: cF,
-         children: IF
+         footprintBytes: Tb,
+         basis: kb,
+         namesLimit: ib
+       } = Pb(bb, Gb);
+       Qb && (Tb = Kb(Tb, Gb), kb += "+killed", ib = !0), null !== Lb && Jb(Lb, Gb) < Tb && (Tb = Jb(Lb, Gb), kb += "+learned", ib = !0), kb += (0, wb.x)(null !== (Vb = bb.x32) && void 0 !== Vb ? Vb : null) + (0, Fb.g)(null !== (Hb = bb.lowRam) && void 0 !== Hb ? Hb : null) + (0,  … [truncated]
+       const Nb = function(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ab;
+           const Qb = Math.floor((bb - Lb) / lb);
+           return Math.min(Xb.c, Math.max(Xb.h, Qb))
+         }(Tb, Gb),
+         xb = ib && Nb < Xb.c ? Math.min(Nb, Xb.e) : Nb,
+         zb = (0, Xb.k)(xb);
+       return {
+         footprintBytes: Tb,
+         shedFootprintBytes: ib ? Math.max(Tb, Jb(xb, Gb)) : null,
+         chunkCap: xb,
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L15-L24` → after: `L306-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L306-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L306-L350) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L15-L24)

```diff
-       return (0, KF.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: cF,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [IF, " ", (0, KF.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       return {
+         halvedAt: "number" === typeof Qb && Number.isFinite(Qb) ? Qb : null,
+         reloadSpent: !0 === Yb
+       }
+     }
+ 
+     function Cb() {
+       return null !== tb().halvedAt
+     }
+ 
+     function qb(bb) {
+       const Lb = (0, Ab.v)(),
+         Qb = JSON.stringify(bb);
+       try {
+         null === Lb || void 0 === Lb || Lb.setItem(Bb, Qb)
+       } catch {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L27` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L353) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L27)

```diff
-   8354: (FF, cF, IF) => {
+   39391: (bb, Lb, Qb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L29-L33` → after: `L355-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L355-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L355-L430) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L29-L33)

```diff
-       WorldCodeAiChatGptNotice: () => QF,
-       WorldCodeAiDeepSeekNotice: () => kF,
-       WorldCodeAiMistralNotice: () => GF,
-       d: () => uF,
-       f: () => rF,
+       c: () => Fb,
+       g: () => Sb,
+       k: () => Ab,
+       l: () => mb
+     });
+     var Yb = Qb(39103);
+     const Vb = 216 * Yb.i,
+       Hb = 92 * Yb.e,
+       Sb = 64 * Yb.i,
+       rb = 136 * Yb.i,
+       fb = 16 * Yb.i;
+ 
+     function mb() {
+       var bb, Lb;
+       return null !== (bb = null === (Lb = performance.memory) || void 0 === Lb ? void 0 : Lb.QJ) && void 0 !== bb ? bb : null
+     }
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L36` → after: `L433-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L433-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L433-L437) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L36)

```diff
-       q: () => iF
+       o: () => xb,
+       q: () => ab,
+       r: () => Pb,
+       v: () => gb,
+       y: () => wb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L38-L86` → after: `L439-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L439-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/147.js#L439-L700) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/147.js#L38-L86)

```diff
-     var KF = IF(1393),
-       sF = IF(8357),
-       AF = IF(1490);
-     const uF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       iF = "https://openai.com/policies/terms-of-use/",
-       bF = "https://openai.com/policies/privacy-policy/",
-       oF = "https://openai.com/enterprise-privacy/",
-       rF = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function GF() {
-       const {
-         t: FF
-       } = (0, KF.F)();
-       return (0, AF.jsxs)(AF.Fragment, {
-         children: [FF("aiHelperSafetyCheck:notice"), " ", (0, AF.jsx)(sF.c, {
-           href: oF,
- ... (33 more removed lines; see GitHub link above)
+     var Yb = Qb(39103),
+       Vb = Qb(39385);
+     const Hb = 64 * Yb.e,
+       Sb = 40 * Yb.i,
+       rb = 36 * Yb.i,
+       fb = 20 * Yb.i,
+       mb = 2 * Yb.i,
+       Ab = 5 * Yb.i;
+ 
+     function Fb(bb) {
+       return "footprint" !== bb && "gcPressure" !== bb
+     }
+ 
+     function wb(bb) {
+       return Fb(bb) ? "wasm memory was refused" : "gcPressure" === bb ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     }
+ ... (246 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148];
+ export const ids = [148, 756];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   8359: (FF, cF, IF) => {
+   39584: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L9` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L41) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L9)

```diff
-     var KF = IF(1393),
-       sF = IF(1490);
+     var Yb = Qb(430),
+       Vb = Qb(4551),
+       Hb = Qb(4515),
+       Sb = Qb(4563),
+       rb = Qb(5607),
+       fb = Qb(1477),
+       mb = Qb(40),
+       Ab = Qb(2169),
+       Fb = Qb(1710),
+       wb = Qb(1811),
+       Xb = Qb(1385),
+       Gb = Qb.n(Xb),
+       Tb = Qb(2100),
+       kb = Qb(73),
+       ib = Qb(90),
+       ab = Qb(3769),
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L11` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L43-L48) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L11)

```diff
-     function AF() {
+     function hb(bb) {
+       var Lb;
+       let {
+         eventName: Qb,
+         children: Yb
+       } = bb;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L14-L45` → after: `L51-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L51-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L51-L177) · [Before (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L14-L45)

```diff
-       } = (0, KF.F)();
-       return (0, sF.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, sF.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: FF("homePage:termsOfService")
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, sF.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, sF.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, sF.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (16 more removed lines; see GitHub link above)
+       } = (0, fb.F)(), Hb = eb.g[Qb], [Sb, rb] = (0, kb.useState)((() => Date.now() >= Hb.endsAt.getTime())), [mb, Ab] = (0, kb.useState)("overall"), Fb = function(bb, Lb) {
+         const {
+           userContext: Qb,
+           isUserContextUpdating: Yb
+         } = (0, sb.e)(), Vb = `${bb}:${Lb}`, [Hb, Sb] = (0, kb.useState)({
+           requestKey: Vb,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, kb.useEffect)((() => {
+           if (Yb) return;
+           let Hb, rb = !1;
+           const fb = async () => {
+             if ("visible" === document.visibilityState) try {
+               const Yb = await Kb.c.getGameEventLeaderboard(Qb, {
+ ... (111 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L59` → after: `L179-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L179-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L179-L247) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L47-L59)

```diff
-           })
-         }), (0, sF.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, sF.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, sF.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, sF.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
+           }), (0, Eb.jsxs)("div", {
+             className: "GameEventPanelLeaderboard",
+             children: [(0, Eb.jsxs)("div", {
+               className: "GameEventPanelLeaderboardHeader",
+               children: [(0, Eb.jsx)("h3", {
+                 className: "GameEventPanelLeaderboardTitle",
+                 children: Vb(Hb.leaderboard.titleKey)
+               }), (0, Eb.jsx)(Ib.d, {
+                 ariaLabel: Vb("gameEvents:leaderboardScope"),
+                 options: eb.e.map((bb => ({
+                   value: bb,
+                   label: Vb(`gameEvents:${bb}Scope`)
+                 }))),
+                 value: mb,
+                 onChange: Ab
+               })]
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L61-L75` → after: `L249-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L249-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L249-L352) · [Before (L61-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L61-L75)

```diff
-           })
-         }), (0, sF.jsx)("h3", {
-           children: "5. User Conduct and Community Guidelines"
-         }), (0, sF.jsx)("p", {
-           children: "We are committed to creating a fun, safe, and inclusive environment for everyone. By using Bloxd.io, you agree to follow our Community Conduct Guidelines and adhere to the following rules:"
-         }), (0, sF.jsx)("h4", {
-           children: "Expected Behavior"
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "Show Respect: Treat others with kindness and consideration in all interactions."
-             }), (0, sF.jsx)("li", {
-               children: "Promote Positivity: Engage in activities that contribute to a positive community experience."
-             }), (0, sF.jsx)("li", {
-               children: "Play Fairly: Participate honestly and with integrity, respecting the rules and spirit of the game."
+           }), Yb]
+         })
+       })
+     }
+ 
+     function tb(bb) {
+       let {
+         event: Lb,
+         progress: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, fb.F)(), Vb = null !== Qb && Lb.prizeGoals.some(((bb, Lb) => Qb[Lb] >= bb.target));
+       let Hb = 1 === Lb.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Vb && (Hb = "gameEvents:prizeEarned"), (0, Eb.jsxs)("div", {
+         className: "GameEventPanelGoals",
+ ... (88 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L77-L95` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L354-L361) · [Before (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L77-L95)

```diff
-           })
-         }), (0, sF.jsx)("h4", {
-           children: "Prohibited Behavior"
-         }), (0, sF.jsxs)("p", {
-           children: ["To maintain a safe and welcoming environment, the following actions are strictly prohibited:", (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "Harassment and Threats: Any form of bullying, stalking, or harassment, including making threats or inciting violence."
-             }), (0, sF.jsx)("li", {
-               children: "Discrimination and Hate Speech: Discriminating against or mocking others based on age, race, ethnicity, gender, sexual orientation, religion, disability, or any other protected characteristic."
-             }), (0, sF.jsx)("li", {
-               children: "Inappropriate Content and Behavior: Sharing or promoting content that is sexually explicit, violent, or otherwise inappropriate."
-             }), (0, sF.jsx)("li", {
-               children: "Impersonation: Impersonating other players, staff, or developers with the intent to deceive or harm."
-             }), (0, sF.jsx)("li", {
-               children: "Account Security and Privacy: Sharing, selling, or trading accounts, or using someone else's account without permission."
-             }), (0, sF.jsx)("li", {
- ... (3 more removed lines; see GitHub link above)
+           }), (0, Eb.jsxs)("aside", {
+             className: "GamePageContentSection",
+             children: [(0, Eb.jsx)("h2", {
+               children: Hb.tips
+             }), (0, Eb.jsx)("ul", {
+               children: Yb.tips.map((bb => (0, Eb.jsx)("li", {
+                 children: bb
+               }, bb)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L97-L111` → after: `L363-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L363-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L363-L397) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L97-L111)

```diff
-           })]
-         }), (0, sF.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, sF.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, sF.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, sF.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, sF.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, sF.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
+           }), (0, Eb.jsxs)("section", {
+             className: "GamePageContentSection GamePageContentFaq",
+             children: [(0, Eb.jsx)("h2", {
+               children: Hb.faq
+             }), Yb.faq.map((bb => {
+               let {
+                 question: Lb,
+                 answer: Qb
+               } = bb;
+               return (0, Eb.jsxs)("div", {
+                 className: "GamePageContentFaqItem",
+                 children: [(0, Eb.jsx)("h3", {
+                   children: Lb
+                 }), (0, Eb.jsx)("p", {
+                   children: Qb
+                 })]
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L114-L122` → after: `L400-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L400-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L400-L556) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L114-L122)

```diff
-         }), (0, sF.jsx)("h3", {
-           children: "6. Software License and IP Restrictions"
-         }), (0, sF.jsxs)("ul", {
-           children: [(0, sF.jsx)("li", {
-             children: "License Grant: We grant you a limited, non-exclusive, non-transferable right to download and run the Bloxd game client solely to access and play our Services."
-           }), (0, sF.jsx)("li", {
-             children: "What You Can't Do: You may not copy, modify, distribute, or create derivative works of the game client, or attempt to reverse-engineer, decompile, disassemble, hack, bypass security, inject cheats, bots, scripts, or any unauthorized tools. Any such action a … [truncated]
-           }), (0, sF.jsx)("li", {
-             children: "Our Ownership: All intellectual property rights in the game client and Services stay with Bloxd LTD. You get no ownership or other rights here beyond this limited license."
+         })
+       })
+     }
+     var Db = Qb(1729),
+       Ub = Qb(111),
+       Zb = Qb(1403),
+       nb = Qb(36902),
+       vb = Qb(2058),
+       Rb = Qb(1905),
+       db = Qb(1889),
+       bL = Qb(1995),
+       LL = Qb(1833),
+       QL = Qb(1694),
+       YL = Qb(39587),
+       VL = Qb(767),
+       HL = Qb(760),
+ ... (141 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L124-L193` → after: `L558-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L558-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L558-L870) · [Before (L124-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L124-L193)

```diff
-         }), (0, sF.jsx)("h3", {
-           children: "7. Virtual Goods and In-Game Purchases"
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsxs)("li", {
-               children: ["Purchases and refunds: Virtual Goods can be purchased within the Services. All purchases are final unless required by law. Refund requests for purchases made on Bloxd.io must be submitted through", " ", (0, sF.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
-                 children: "Xsolla Support"
-               }), "; for purchases made in our iOS or Android app, contact the App Store or Google Play."]
-             }), (0, sF.jsxs)("li", {
-               children: ["Payment disputes: If you believe a payment was unauthorised or something went wrong with a purchase, contact", " ", (0, sF.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
- ... (54 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     var lL = Qb(6355),
+       NL = Qb(6170),
+       sL = Qb(5503);
+     const xL = 8,
+       zL = 12;
+ 
+     function PL(bb) {
+       let {
+         customLobbies: Lb,
+         favouriteLobbies: Qb,
+         toggleLikeLobby: Yb,
+         showReport: Vb
+       } = bb;
+ ... (297 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L195-L203` → after: `L872-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L872-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L872-L941) · [Before (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L195-L203)

```diff
-         }), (0, sF.jsx)("h3", {
-           children: "12. Limitation of Liability"
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "No Liability: To the maximum extent permitted by law, we are not liable for any indirect, incidental, special, or consequential damages arising from your use of the Services."
-             }), (0, sF.jsx)("li", {
-               children: "Total Liability: Our total liability to you for any claims related to the Services is limited to the amount you paid us in the past 12 months."
-             })]
+         });
+       (0, kb.useEffect)((() => {
+         if (!xL || ub) return;
+         let bb = !0;
+         const Lb = (0, HL.s)(LL.gameNameWithVariation);
+         return Kb.c.getGame(qb, Lb).then((Lb => {
+           bb && (Lb.takenDown ? jL({
+             ownGame: Lb
+           }) : VQ(Lb))
+         })).catch((Lb => {
+           const Qb = null !== (0, Kb.g)(Lb);
+           Qb || console.error("Failed to get Custom Game information", Lb), bb && (Qb ? jL({
+             ownGame: null
+           }) : (0, db.navigateToHomePage)())
+         })), Kb.c.getFavouriteGames(qb).then((Qb => {
+           bb && CL((bb => ({
+ ... (54 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L205-L218` → after: `L943-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L943-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L943-L1329) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L205-L218)

```diff
-         }), (0, sF.jsx)("h3", {
-           children: "13. Governing Law and Dispute Resolution"
-         }), (0, sF.jsx)("p", {
-           children: (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "Governing Law: These Terms are governed by the laws of England and Wales."
-             }), (0, sF.jsx)("li", {
-               children: "Small-Claims Court Option: If you or we seek only money damages up to the small-claims track limit set by the Civil Procedure Rules (currently \xa310,000), you may choose to bring that claim in the County Court small-claims track in England and Wales. Thi … [truncated]
-             }), (0, sF.jsx)("li", {
-               children: "Dispute Resolution: Any other disputes arising from these Terms will be resolved through binding arbitration in London, United Kingdom. You waive any right to participate in a class action or jury trial."
-             }), (0, sF.jsx)("li", {
-               children: "Equitable Relief for Bloxd: Even though we agree to arbitrate all other non-small claim disputes, only Bloxd LTD (not you) may go to an English or Welsh court for urgent orders - like injunctions or specific-performance - to protect our IP, confidential d … [truncated]
-             }), (0, sF.jsx)("li", {
-               children: "Identity Verification: If the arbitrator issues any award against you (including for hacks, cheats, or other breaches), you agree that upon request you will promptly provide your full legal name, current address, relevant IP logs, and a copy of a governme … [truncated]
+         });
+       return (0, Eb.jsx)(Eb.Fragment, {
+         children: (0, Eb.jsxs)("article", {
+           className: Gb()("GameInformation", {
+             GameInformationFadeIn: yL,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (Xb = uL.countdownInformation) || void 0 === Xb ? void 0 : Xb.type)
+           }),
+           children: [lQ && (0, Eb.jsx)(Nb.d, {
+             meta: lQ
+           }), (0, Eb.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, Eb.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, Eb.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, Eb.jsx)("div", {
+ ... (371 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L220-L232` → after: `L1331-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L1331-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/148.js#L1331-L1529) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/148.js#L220-L232)

```diff
-           })
-         }), (0, sF.jsx)("h3", {
-           children: "14. Severability"
-         }), (0, sF.jsx)("p", {
-           children: "If any part of these Terms is found to be unenforceable, the remaining provisions will continue to be in full force and effect."
-         }), (0, sF.jsx)("h3", {
-           children: "15. Contact Information"
-         }), (0, sF.jsxs)("p", {
-           children: ["If you have any questions about these Terms, please contact us at:", (0, sF.jsxs)("ul", {
-             children: [(0, sF.jsx)("li", {
-               children: "Email: privacy@bloxd.io"
-             }), (0, sF.jsx)("li", {
-               children: "Address: Bloxd LTD, 86-90 Paul Street, London, England, United Kingdom, EC2A 4NE"
+           }), !NQ && sQ]
+         })
+       })
+     }
+ 
+     function cL(bb) {
+       let {
+         variation: Lb,
+         isSelected: Qb,
+         children: Yb
+       } = bb;
+       const fb = wL.d[Lb],
+         Ab = (0, Hb.k)(Lb, (0, Hb.m)(fb)),
+         Fb = (0, Vb.c)(Ab),
+         wb = (0, Sb.c)([(0, Hb.h)(Lb, (0, Hb.e)(fb))]);
+       return (0, Eb.jsxs)(db.LinkPreserveSearch, {
+ ... (183 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L22` → after: `L4-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L221) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L22)

```diff
-   8365: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => kF
-     });
-     var KF = IF(1722),
-       sF = IF(83),
-       AF = IF(128),
-       uF = IF(1786),
-       iF = IF(435),
-       bF = IF(440),
-       oF = IF(1032);
-     const rF = new URL(iF.l[bF.d.PRODUCTION]).origin;
-     var GF = IF(1490);
- 
-     function kF() {
-       const FF = (0, uF.E)();
- ... (3 more removed lines; see GitHub link above)
+   40041: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => fb,
+       f: () => rb,
+       j: () => Sb
+     });
+     var Yb = Qb(2169);
+     let Vb = !1;
+     const Hb = [];
+ 
+     function Sb(bb) {
+       if (bb !== Vb) {
+         Vb = bb;
+         for (const bb of Hb) bb()
+       }
+     }
+ ... (202 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L24-L25` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/149.js#L223-L224) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/149.js#L24-L25)

```diff
-           type: `oauth_authentication_${FF.providerName}`,
-           code: cF
+           capture: !0,
+           passive: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L29` → after: `L226-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L226-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/149.js#L226-L260) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/149.js#L27-L29)

```diff
-         for (const FF of (sF = window.location.origin) === rF ? [sF, `https://${oF.e}`] : [sF]) {
-           var KF;
-           null === (KF = window.opener) || void 0 === KF || KF.postMessage(IF, FF)
+         bb.addEventListener("keydown", (bb => {
+           this.updateTyping(gb(bb)), bb.isComposing || this.typing || this.keyDown(bb.code, bb.altKey || bb.ctrlKey || bb.metaKey)
+         }), Qb), bb.addEventListener("keyup", (bb => {
+           this.typing || ("MetaLeft" === bb.code || "MetaRight" === bb.code ? this.releaseAll() : this.keyUp((0, ab.f)(bb.code)))
+         }), Qb);
+         const Yb = bb => {
+           if ("pointerdown" === bb.type ? this.pointersDown.set(bb.pointerId, this.source.now()) : "pointerup" === bb.type && this.pointersDown.delete(bb.pointerId), "mouse" === bb.pointerType && bb.isTrusted) {
+             const Lb = ("pointerdown" === bb.type || 0 !== this.gameButtons) && this.source.isOnGame(gb(bb));
+             this.setMouseButtons(bb.buttons, bb.altKey || bb.ctrlKey || bb.metaKey, Lb)
+           }
+         };
+         bb.addEventListener("pointerdown", Yb, Qb), bb.addEventListener("pointermove", Yb, Qb), bb.addEventListener("pointerup", Yb, Qb), bb.addEventListener("pointercancel", (bb => {
+           this.pointersDown.delete(bb.pointerId)
+         }), Qb), bb.addEventListener("focusin", (bb => {
+           this.updateTyping(gb(bb))
+         }), Qb), bb.addEventListener("focusout", (bb => {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L32-L41` → after: `L467-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L467-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/149.js#L467-L657) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/149.js#L32-L41)

```diff
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, GF.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, GF.jsx)(KF.b, {
-           showFace: !0,
-           loading: !0
-         })
-       })
+         if (!this.elements && Lb <= 0) return;
+         const {
+           fade: Yb
+         } = this.getElements(), Vb = null !== (Qb = fb) && void 0 !== Qb ? Qb : this.getContainer();
+         Yb.parentElement !== Vb && Vb.appendChild(Yb);
+         const Hb = this.markHost(Lb > 0 ? fb : null, Lb >= 1);
+         (bb !== this.colour || Lb !== this.alpha || Hb) && (bb !== this.colour && (Yb.style.background = bb), Yb.style.opacity = String(Lb), Yb.style.display = Lb > 0 ? "" : "none", this.fadeKeeperHosts(Lb), this.colour = bb, this.alpha = Lb)
+       }
+       fadeKeeperHosts(bb) {
+         var Lb;
+         const Qb = null === (Lb = this.markedHost) || void 0 === Lb ? void 0 : Lb.parentElement;
+         if (Qb)
+           for (const Yb of Qb.querySelectorAll("[data-camera-keeper-host]")) Yb.style.setProperty("--camera-fade-alpha", String(bb))
+       }
+       setLetterbox(bb, Lb) {
+         if (bb === this.letterbox) return;
+ ... (175 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150];
+ export const ids = [150, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   8367: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => XF
+   8537: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L32` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L8) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L32)

```diff
-     var KF = IF(83),
-       sF = IF(1786),
-       AF = IF(1294),
-       uF = IF.n(AF),
-       iF = IF(440),
-       bF = IF(8377),
-       oF = IF(1625),
-       rF = IF(1775),
-       GF = IF(5886),
-       kF = IF(1714),
-       QF = IF(4942),
-       YF = IF(5892),
-       zF = IF(1955),
-       BF = IF(5881),
-       JF = IF(1316),
-       SF = IF(26),
- ... (9 more removed lines; see GitHub link above)
+     var Yb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L36-L39` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L12-L13) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L36-L39)

```diff
-         pack: cF,
-         view: IF,
-         favourite: KF,
-         notice: sF
+         href: Lb,
+         children: Qb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L42-L45` → after: `L76-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L76-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L76-L109) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L42-L45)

```diff
-         width: AF,
-         height: iF
-       } = bF.w.thumb, {
-         live: GF
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: rb,
+           children: bb("aiHelperChatGpt:terms")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: fb,
+           children: bb("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
+     }
+   },
+   8528: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => jb
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L47-L91` → after: `L111-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L111-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L111-L205) · [Before (L47-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L47-L91)

```diff
-       return (0, LF.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, LF.jsxs)("div", {
-           className: "ShaderPackCardTile",
-           children: [(0, LF.jsxs)(rF.LinkPreserveSearch, {
-             to: (0, eF.S)(cF.packId),
-             className: "ShaderPackCardLink",
-             children: [GF && (0, LF.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, bF.z)(tF.clientSideServerUrls.s3Url, GF, IF, "thumb"),
-               width: AF,
-               height: iF,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), GF && (0, LF.jsx)(DF.d, {
- ... (29 more removed lines; see GitHub link above)
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, Tb.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, Tb.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, Tb.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, Tb.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, Tb.jsxs)("table", {
+           children: [(0, Tb.jsxs)("tr", {
+             children: [(0, Tb.jsx)("td", {
+               children: (0, Tb.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L94` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L208-L222) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L94)

```diff
-         })
+         }), (0, Tb.jsx)("h3", {
+           children: "4.3 Managing Cookies"
+         }), (0, Tb.jsx)("p", {
+           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
+         }), (0, Tb.jsxs)("ul", {
+           children: [(0, Tb.jsx)("li", {
+             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
+           }), (0, Tb.jsx)("li", {
+             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
+           }), (0, Tb.jsx)("li", {
+             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
+           }), (0, Tb.jsx)("li", {
+             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+           })]
+         })]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L101-L106` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L228) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L101-L106)

```diff
-         results: cF,
-         loading: IF,
-         failed: KF,
-         onRetry: sF,
-         view: AF,
-         previewView: iF
+         allowsPersonalizedAds: Lb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L108-L122` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L230-L309) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L108-L122)

```diff
-       const {
-         t: bF
-       } = (0, pF.F)(), oF = (0, xF.l)(), rF = Date.now(), GF = null === cF ? 0 : "owned" === cF.kind ? cF.packs.length : cF.page.results.length;
-       return (0, LF.jsxs)("div", {
-         className: uF()("ShaderPackBrowseResults", {
-           Loading: IF && null !== cF
-         }),
-         children: [IF && null === cF && (0, LF.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, LF.jsx)(fF.b, {})
-         }), KF && (0, LF.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [bF("shaderPackListing:loadFailed"), (0, LF.jsx)(kF.e, {
-             onClick: sF,
-             children: bF("general:tryAgain")
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, Tb.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, Tb.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, Tb.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, Tb.jsxs)("table", {
+           children: [(0, Tb.jsxs)("tr", {
+             children: [(0, Tb.jsx)("td", {
+               children: (0, Tb.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, Tb.jsx)("td", {
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L124-L152` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L311-L583) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L124-L152)

```diff
-         }), "listing" === (null === cF || void 0 === cF ? void 0 : cF.kind) && GF > 0 && (0, LF.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: cF.page.results.map((FF => (0, LF.jsx)(CF, {
-             pack: {
-               packId: FF.packId,
-               name: FF.name,
-               live: FF
-             },
-             view: iF,
-             favourite: {
-               isFavourite: oF.isFavourite(FF.packId),
-               onToggle: () => {
-                 oF.toggle(FF.packId)
-               }
-             }
-           }, FF.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, Tb.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, Tb.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, Tb.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", Yb, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, Tb.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, Tb.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, Tb.jsxs)("ul", {
+           children: [(0, Tb.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, Tb.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, Tb.jsx)("li", {
+ ... (257 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L158` → after: `L589-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L589-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L589-L1018) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L158)

```diff
-       return "mine" === FF.section ? "shaderPackListing:noOwnPacks" : (0, eF.s)(FF) ? "general:noResults" : "favourites" === FF.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       let {
+         allowsPersonalizedAds: Lb
+       } = bb;
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, Tb.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, Tb.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, Tb.jsxs)("table", {
+           children: [(0, Tb.jsxs)("tr", {
+             children: [(0, Tb.jsx)("td", {
+               children: (0, Tb.jsx)("p", {
+                 children: "Service Provider"
+               })
+ ... (414 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L160-L161` → after: `L1020-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1020-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1020-L1197) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L160-L161)

```diff
-     var PF = IF(8396);
-     const TF = 24,
+     const lb = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (162 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L163-L164` → after: `L1199-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1199-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1199-L1454) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L163-L164)

```diff
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
+         "CA-QC": {
+           name: "Quebec",
+           status: "linked"
+         },
+         "CA-AB": {
+           name: "Alberta",
+           status: "linked"
+         },
+         "CA-BC": {
+           name: "British Columbia",
+           status: "linked"
+         },
+         "CA-MB": {
+           name: "Manitoba",
+           status: "linked"
+         },
+ ... (240 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L170-L180` → after: `L1467-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1467-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1467-L1512) · [Before (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L170-L180)

```diff
-         t: fF
-       } = (0, pF.F)(), MF = (0, rF.useNavigatePreserveSearch)(), DF = (0, sF.w)(), {
-         userContext: CF,
-         isUserContextUpdating: qF
-       } = (0, JF.e)(), [XF, yF] = (0, xF.k)(), [lF, HF] = (0, xF.i)(), OF = (0, KF.useRef)(!1), [UF, hF] = (0, GF.o)(), mF = (0, eF.D)(UF), [nF, ZF] = (0, KF.useState)(null !== (FF = mF.searchQuery) && void 0 !== FF ? FF : ""), jF = (0, KF.useRef)(null), {
-         searchQuery: NF
-       } = mF;
-       (0, KF.useEffect)((() => {
-         ZF(null !== NF && void 0 !== NF ? NF : ""), jF.current && (jF.current.value = null !== NF && void 0 !== NF ? NF : "")
-       }), [NF]);
-       const [wF, EF] = (0, KF.useState)(null), [gF, WF] = (0, KF.useState)(!1), [vF, Fc] = (0, KF.useState)(!1), [cc, Ic] = (0, KF.useState)(0), Kc = (0, KF.useRef)(0), sc = JSON.stringify(mF), Ac = (0, eF.l)();
+         countries: bb,
+         subdivisions: Lb
+       } = function(bb) {
+         const Lb = [],
+           Qb = [];
+         for (const [Yb, Vb] of Object.entries(lb))
+           if ("bySubdivision" === Vb.status) {
+             const Lb = Object.entries(Nb).filter((Lb => {
+               let [Qb, Vb] = Lb;
+               return Qb.startsWith(`${Yb}-`) && bb(Vb)
+             })).map((bb => {
+               let [, Lb] = bb;
+               return Lb.name
+             }));
+             Lb.length > 0 && Qb.push({
+               country: Vb.name,
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L182-L187` → after: `L1514-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1514-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1514-L1547) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L182-L187)

```diff
-       function uc() {
-         null !== Ac ? (MF(Ac), SF.c.set({
-           openEverythingMenuName: iF.q.SETTINGS,
-           openSettingsCategory: "xY"
-         })) : MF("/")
-       }
+     function Pb() {
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, Tb.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, Tb.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, Tb.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, Tb.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
+         }), (0, Tb.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+         }), (0, Tb.jsx)(zb, {}), (0, Tb.jsx)("p", {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L189-L197` → after: `L1549-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1549-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1549-L1559) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L189-L197)

```diff
-       function ic(FF) {
-         hF((cF => {
-           (0, eF.db)(cF, {
-             ...mF,
-             pageNumber: 1,
-             ...FF
-           })
-         }))
-       }
+     function gb() {
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, Tb.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, Tb.jsx)("p", {
+           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
+         })]
+       })
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L199-L393` → after: `L1561-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1561-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1561-L1583) · [Before (L199-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L199-L393)

```diff
-       function bc() {
-         const FF = nF.trim() || null;
-         ic({
-           searchQuery: FF,
-           ...null !== FF && !OF.current && (0, eF.o)(mF) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, BF.b)(uc), (0, xF.e)(), (0, KF.useEffect)((() => {
-         if (qF) return;
-         const FF = ++Kc.current,
-           cF = JSON.parse(sc);
-         WF(!0), Fc(!1), async function(FF) {
-           if ("mine" === FF.section) return {
-             kind: "owned",
- ... (179 more removed lines; see GitHub link above)
+     function Jb() {
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, Tb.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, Tb.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, Tb.jsxs)("ul", {
+           children: [(0, Tb.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, Tb.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, Tb.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, Tb.jsx)("li", {
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L395-L425` → after: `L1585-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1585-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1585-L1639) · [Before (L395-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L395-L425)

```diff
-         }), (!kc || null !== oc) && (0, LF.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, LF.jsx)(PF.e, {
-             selected: XF,
-             onSelect: yF,
-             imageUrl: FF => null === oc ? null : (0, bF.q)(tF.clientSideServerUrls.s3Url, oc, FF, "thumb")
-           })
-         }), (0, LF.jsx)(aF, {
-           results: wF,
-           loading: gF,
-           failed: vF,
-           onRetry: () => {
-             Ic((FF => FF + 1))
-           },
-           view: mF,
-           previewView: XF
- ... (15 more removed lines; see GitHub link above)
+         }), (0, Tb.jsx)("h3", {
+           children: "8.2 Parental Choices and Control "
+         }), (0, Tb.jsx)("p", {
+           children: "As a verified parent or guardian of a child using Bloxd.io, you have the right to:"
+         }), (0, Tb.jsxs)("ul", {
+           children: [(0, Tb.jsx)("li", {
+             children: "Access Your Child\u2019s Data: Request a copy of the personal information we\u2019ve collected about your child, including details like username, email address, and chat logs."
+           }), (0, Tb.jsx)("li", {
+             children: "Correct Your Child\u2019s Data: Ask us to correct any inaccurate or incomplete information about your child."
+           }), (0, Tb.jsx)("li", {
+             children: "Delete Your Child\u2019s Data: Request the deletion of your child\u2019s account and all associated data. Once verified, we will delete this data promptly, typically within 30 days. This will also remove any saved progress in the game."
+           }), (0, Tb.jsx)("li", {
+             children: "Limit Data Collection for Your Child: Request that we limit the collection or use of certain types of data, such as usage information, from your child."
+           })]
+         }), Xb.d && (0, Tb.jsx)("p", {
+           children: "For session recordings, you can also object to your child being recorded, or ask to see or delete recordings of their play (section 2.5)."
+ ... (39 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L429-L437` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1643) · [Before (L429-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L429-L437)

```diff
-   },
-   8382: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF
-     });
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1393),
-       uF = IF(1490);
+     var eb = Qb(8532);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L441-L442` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1647) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L441-L442)

```diff
-         item: cF,
-         className: IF
+         section: Lb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L444-L452` → after: `L1649-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1649-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1649-L1685) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L444-L452)

```diff
-       const {
-         t: KF
-       } = (0, AF.F)();
-       return null === cF.renderId || cF.previewsOutdated ? (0, uF.jsx)("div", {
-         className: sF()("ShaderPackPreviewsNotice", IF),
-         children: (0, uF.jsx)("span", {
-           children: KF(null === cF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       return (0, Tb.jsxs)(Tb.Fragment, {
+         children: [(0, Tb.jsxs)("h3", {
+           children: [Lb, " The AI Helper in the Code Editor"]
+         }), (0, Tb.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, Tb.jsxs)("ul", {
+           children: [(0, Tb.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: eb.j,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, Tb.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, Tb.jsxs)("li", {
+             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
+               href: eb.p,
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L468-L470` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1690) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L468-L470)

```diff
-         selected: cF,
-         onSelect: IF,
-         imageUrl: KF
+         section: Lb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L474-L484` → after: `L1783-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1783-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1783-L1970) · [Before (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L474-L484)

```diff
-       } = (0, uF.F)();
-       return (0, bF.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: AF.L.map((FF => {
-           const AF = KF(FF);
-           return (0, bF.jsxs)("button", {
-             type: "button",
-             "aria-pressed": FF === cF,
-             className: sF()("ShaderPackViewOption", {
-               Selected: FF === cF
-             }),
+       } = (0, Hb.F)(), Lb = !(0, rb.shouldUseUkPrivacyPolicy)(), Qb = Xb.d ? "2.7" : "2.5";
+       return (0, Tb.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Tb.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: bb("homePage:privacyPolicy")
+         }), (0, Tb.jsx)("p", {
+           children: (0, Tb.jsxs)("em", {
+             children: ["Last updated: ", wb.g.toLocaleDateString()]
+           })
+         }), (0, Tb.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, Tb.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, Tb.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+ ... (172 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L486` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1972) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L486)

```diff
-               IF(FF)
+               (0, mb.v)()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L488-L498` → after: `L1974-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1974-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/150.js#L1974-L1978) · [Before (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/150.js#L488-L498)

```diff
-             children: [null !== AF && (0, bF.jsx)("img", {
-               src: AF,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, bF.jsx)("span", {
-               className: "SmallTextBold",
-               children: oF(iF.Y[FF])
-             })]
-           }, FF)
-         }))
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, Tb.jsx)(ob, {}), (0, Tb.jsx)(Gb.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, Tb.jsx)(Mb, {})]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   8384: (FF, cF, IF) => {
+   8532: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L6-L9` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L6-L13) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L6-L9)

```diff
-       e: () => kF,
-       i: () => QF,
-       k: () => GF,
-       l: () => YF
+       WorldCodeAiChatGptNotice: () => Xb,
+       WorldCodeAiDeepSeekNotice: () => wb,
+       WorldCodeAiMistralNotice: () => Fb,
+       c: () => Sb,
+       f: () => Ab,
+       j: () => mb,
+       n: () => fb,
+       p: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L11-L18` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L15-L22) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L11-L18)

```diff
-     var KF = IF(83),
-       sF = IF(8377),
-       AF = IF(1756),
-       uF = IF(8373),
-       iF = IF(8393),
-       bF = IF(1316);
-     const oF = "shaderPackListingView",
-       rF = "shaderPackListingFilterOpen";
+     var Yb = Qb(1477),
+       Vb = Qb(8537),
+       Hb = Qb(1569);
+     const Sb = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       rb = "https://openai.com/policies/terms-of-use/",
+       fb = "https://openai.com/policies/privacy-policy/",
+       mb = "https://openai.com/enterprise-privacy/",
+       Ab = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L21-L33` → after: `L25-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L25-L36) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L21-L33)

```diff
-       var FF;
-       const [cF, IF] = (0, iF.c)(oF, sF.L[0]);
-       return [null !== (FF = sF.L.find((FF => FF === cF))) && void 0 !== FF ? FF : sF.L[0], IF]
-     }
- 
-     function kF() {
-       (0, KF.useEffect)((() => () => {
-         window.location.pathname.startsWith(uF.P) || (0, uF.j)()
-       }), [])
-     }
- 
-     function QF() {
-       return (0, iF.c)(rF, !1)
+       const {
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: mb,
+           children: bb("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: Ab,
+           children: bb("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L38-L113` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L41-L48) · [Before (L38-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L38-L113)

```diff
-         userContext: FF,
-         isUserContextUpdating: cF
-       } = (0, bF.e)(), [IF, sF] = (0, KF.useState)(null), uF = (0, KF.useRef)(new Set);
- 
-       function iF(FF, cF) {
-         sF((IF => {
-           const KF = new Set(IF);
-           return cF ? KF.add(FF) : KF.delete(FF), KF
-         }))
-       }
-       return (0, KF.useEffect)((() => {
-         if (cF) return;
-         let IF = !1;
-         return AF.d.getFavouriteShaderPacks(FF).then((FF => {
-           IF || sF(new Set(FF))
-         })).catch((FF => {
- ... (60 more removed lines; see GitHub link above)
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: Sb,
+           children: bb("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L239-L379` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L53-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/151.js#L53-L63) · [Before (L239-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/151.js#L239-L379)

```diff
-         pending: uF
-       } = FF;
-       if (null === FF.brokenError || uF && !uF.error || AF.push({
-           tone: "warning",
-           text: sF("shaderPackListing:ownerBroken"),
-           detail: FF.brokenError
-         }), null !== uF && void 0 !== uF && uF.error) AF.push({
-         tone: "warning",
-         text: sF(cF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, KF.o)(uF.error) ? null : uF.error
-       });
-       else if (uF) {
-         const FF = null === uF.renderNotBefore ? 0 : uF.renderNotBefore - IF,
-           KF = String(Math.ceil(FF / 6e4)),
-           iF = sF(cF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: KF
- ... (125 more removed lines; see GitHub link above)
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: rb,
+           children: bb("aiHelperChatGpt:terms")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: fb,
+           children: bb("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [151, 152, 754];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L6)

```diff
-   44435: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       ShaderPackCategory: () => WF
+   8537: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L61` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L8) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L61)

```diff
-     var KF = IF(83),
-       sF = IF(1714),
-       AF = IF(1393),
-       uF = IF(120),
-       iF = IF(8422),
-       bF = IF(988),
-       oF = IF(4441),
-       rF = IF(8463),
-       GF = IF(8449),
-       kF = IF(4461),
-       QF = IF(8456),
-       YF = IF(4470),
-       zF = IF(8373),
-       BF = IF(6714),
-       JF = IF(4794),
-       SF = IF(6751),
- ... (38 more removed lines; see GitHub link above)
+     var Yb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L65-L71` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L12-L13) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L65-L71)

```diff
-         value: cF,
-         onChange: IF,
-         busy: KF,
-         presetsDisabled: sF,
-         onlyNone: AF,
-         ownPackName: uF,
-         t: iF
+         href: Lb,
+         children: Qb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L73-L96` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L15-L23) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L73-L96)

```diff
-       const bF = tF.map((FF => {
-         const cF = eF[FF];
-         return {
-           value: FF,
-           label: (0, MF.jsxs)(MF.Fragment, {
-             children: [(0, MF.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: iF(cF.title)
-             }), (0, MF.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === FF && null !== uF ? (0, SF.j)(iF, "shaderPack:customSubtitlePack", {
-                 name: uF
-               }) : iF(cF.subtitle)
-             })]
-           }),
-           disabled: KF || AF && "none" !== FF || (0, QF.isShaderPackPreset)(FF) && sF
- ... (8 more removed lines; see GitHub link above)
+       return (0, Yb.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Lb,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Qb, " ", (0, Yb.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L99-L104` → after: `L26-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L26-L45) · [Before (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L99-L104)

```diff
-     var LF = IF(8410),
-       CF = IF(1786),
-       xF = IF(1775),
-       aF = IF(26),
-       qF = IF(1905),
-       PF = IF(128);
+   },
+   8532: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       WorldCodeAiChatGptNotice: () => Xb,
+       WorldCodeAiDeepSeekNotice: () => wb,
+       WorldCodeAiMistralNotice: () => Fb,
+       c: () => Sb,
+       f: () => Ab,
+       j: () => mb,
+       n: () => fb,
+       p: () => rb
+     });
+     var Yb = Qb(1477),
+       Vb = Qb(8537),
+       Hb = Qb(1569);
+     const Sb = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L108-L110` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L49-L59) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L108-L110)

```diff
-         gameState: FF
-       } = (0, aF.n)(["gameState"]);
-       return "landingPage" !== FF && "studio" !== FF
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: mb,
+           children: bb("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: Ab,
+           children: bb("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L179-L189` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L65) · [Before (L179-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L179-L189)

```diff
-       } = FF;
-       const oF = function(FF, cF, IF, KF, sF) {
-           const AF = (0, rF.storedPackOutcome)(FF, sF);
-           return "none" === AF.kind ? "noCompiler" === AF.reason ? cF ? "checking" : "noCompiler" : "presetOff" === AF.reason ? (0, rF.shaderPackNeedsCheck)(FF, sF) ? pF(cF, IF) : "failedRecheck" : "otherApiVersion" === AF.reason ? "wrongApiVersion" : "failed" : (0, VF.i)() ? "ha … [truncated]
-         }(KF, sF, AF, uF, iF),
-         kF = "failed" === oF || "failedRecheck" === oF,
-         QF = kF || "wrongApiVersion" === oF || "noCompiler" === oF,
-         YF = "ready" === oF || "readyAfterReload" === oF,
-         zF = YF ? KF.validation.offInStrict : [],
-         BF = kF ? (0, GF.d)(KF.validation) : null,
-         JF = null !== (cF = null === BF || void 0 === BF ? void 0 : BF.warnings) && void 0 !== cF ? cF : YF && null !== (IF = KF.validation.warnings) && void 0 !== IF ? IF : [];
+       } = (0, Yb.F)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L191-L504` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L67-L69) · [Before (L191-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L191-L504)

```diff
-         children: [(0, MF.jsxs)("div", {
-           className: lF()("ShaderPackStatus", {
-             Ready: "ready" === oF,
-             Failed: QF
-           }),
-           children: ["ready" === oF && (0, MF.jsx)(OF.b, {
-             name: "circle-check"
-           }), QF && (0, MF.jsx)(OF.b, {
-             name: "triangle-exclamation"
-           }), "harnessBuild" === oF ? (0, VF.e)() : bF(nF(oF, KF, !0 === (null === BF || void 0 === BF ? void 0 : BF.forWarnings)), {
-             packVersion: String(KF.manifest.apiVersion),
-             version: String(HF.e)
-           })]
-         }), BF && (0, MF.jsx)(UF.e, {
-           diagnostics: BF.errors,
-           more: KF.validation.moreErrors,
- ... (298 more removed lines; see GitHub link above)
+         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: Sb,
+           children: bb("superBotXd:deepSeekPrivacyPolicy")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L509-L513` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L74-L75) · [Before (L509-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L509-L513)

```diff
-     function bF(FF) {
-       let {
-         className: cF,
-         label: IF,
-         diagnostics: sF,
+     function Xb() {
+       const {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L515-L524` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/152.js#L77-L84) · [Before (L515-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/152.js#L515-L524)

```diff
-       } = FF;
-       return 0 === sF.length ? null : (0, AF.jsxs)(AF.Fragment, {
-         children: [(0, AF.jsxs)("div", {
-           className: cF,
-           children: [(0, AF.jsx)(KF.b, {
-             name: "triangle-exclamation"
-           }), " ", uF(IF)]
-         }), (0, AF.jsx)(iF, {
-           diagnostics: sF,
-           t: uF
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: rb,
+           children: bb("aiHelperChatGpt:terms")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: fb,
+           children: bb("aiHelperChatGpt:privacyPolicy")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   36213: (FF, cF, IF) => {
-     IF.d(cF, {
-       startHarnessShaderPack: () => GF
+   8543: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L16)

```diff
-     var KF = IF(8377),
-       sF = IF(4446),
-       AF = IF(8443),
-       uF = IF(8422),
-       iF = IF(4443),
-       bF = IF(4430),
-       oF = IF(4476),
-       rF = IF(8449);
-     async function GF(FF, cF) {
+     var Yb = Qb(1477),
+       Vb = Qb(1569);
+ 
+     function Hb() {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L18-L176` → after: `L13-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L13-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/153.js#L13-L240) · [Before (L18-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/153.js#L18-L176)

```diff
-         stored: IF,
-         info: GF
-       } = await async function(FF, cF) {
-         const IF = await async function(FF) {
-           const cF = await fetch(FF);
-           if (!cF.ok) throw new Error(`Couldn't fetch the shader pack at ${FF}: HTTP ${cF.status}`);
-           const IF = await cF.json();
-           if (!(0, KF.l)(IF)) throw new Error(`The shader pack at ${FF} isn't a shader pack listing source`);
-           return IF
-         }(FF);
-         if (!(0, iF.i)(IF.apiVersion)) throw new Error(`The pack is for shader pack API version ${IF.apiVersion}; this build runs version ${iF.e}`);
-         const bF = {
-             manifest: {
-               apiVersion: IF.apiVersion,
-               name: IF.name,
-               author: IF.author,
- ... (143 more removed lines; see GitHub link above)
+         t: bb
+       } = (0, Yb.F)();
+       return (0, Vb.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Vb.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: bb("homePage:termsOfService")
+         }), (0, Vb.jsx)("p", {
+           children: (0, Vb.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, Vb.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Vb.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, Vb.jsx)("p", {
+ ... (212 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 328];
+ export const ids = [154];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L7)

```diff
-   43954: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => kF,
-       installListedShaderPack: () => GF
+   8552: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => wb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L9-L45` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L29) · [Before (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/154.js#L9-L45)

```diff
-     var KF = IF(8377),
-       sF = IF(4446),
-       AF = IF(1400),
-       uF = IF(8422),
-       iF = IF(4443),
-       bF = IF(4441),
-       oF = IF(8463),
-       rF = IF(8449);
-     async function GF(FF) {
-       const cF = await (0, uF.loadPageShaderPackCompiler)();
-       if (null === cF) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const IF = await kF(FF, cF);
-       return "failed" === IF.kind ? IF : await (0, oF.saveShaderPack)(IF.stored, cF) ? ((0, bF.e)(), IF) : {
- ... (21 more removed lines; see GitHub link above)
+     var Yb = Qb(1821),
+       Vb = Qb(73),
+       Hb = Qb(116),
+       Sb = Qb(1905),
+       rb = Qb(427),
+       fb = Qb(430),
+       mb = Qb(1050);
+     const Ab = new URL(rb.p[fb.c.PRODUCTION]).origin;
+     var Fb = Qb(1569);
+ 
+     function wb() {
+       const bb = (0, Sb.B)();
+       return (0, Vb.useEffect)((() => {
+         const Lb = Hb.currentUrl.getSearchParam("code");
+         Hb.currentUrl.removeSearchParam("code"), null === Lb && (console.error("No authorization code found in the URL"), window.close());
+         const Qb = {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L47-L81` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/154.js#L31-L39) · [Before (L47-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/154.js#L47-L81)

```diff
-       }(FF);
-       if (null === IF) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: uF,
-         keepCircleShadows: bF
-       } = IF;
-       if (!(0, iF.i)(uF)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const GF = (0, sF.s)(IF.files);
-       if ("string" === typeof GF) return console.error(`A listed shader pack breaks the pack rules: ${GF}`), {
-         kind: "failed",
- ... (19 more removed lines; see GitHub link above)
+         var Vb;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, Fb.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, Fb.jsx)(Yb.c, {
+           showFace: !0,
+           loading: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L83-L271` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/154.js#L41) · [Before (L83-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/154.js#L83-L271)

```diff
-       }
-     }
-   },
-   55886: (FF, cF, IF) => {
-     IF.d(cF, {
-       followListingUpdates: () => YF
-     });
-     var KF = IF(147),
-       sF = IF(26),
-       AF = IF(1756),
-       uF = IF(1322),
-       iF = IF(8422),
-       bF = IF(4443),
-       oF = IF(4441),
-       rF = IF(43954),
-       GF = IF(8463),
- ... (173 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 238, 239];
+ export const ids = [155];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L359` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L359)

```diff
-   36441: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => AF
-     });
-     var KF = IF(450),
-       sF = IF(36450);
- 
-     function AF(FF, cF, IF) {
-       const AF = Object.entries(cF).sort(((FF, cF) => cF[1] - FF[1])),
-         uF = (0, KF.Hb)(FF);
-       uF.push(FF ? "\n\n" : "\n");
-       for (const [sF, YF] of AF) {
-         var iF, bF, oF;
-         const FF = null !== (iF = null === IF || void 0 === IF || null === (bF = IF[sF]) || void 0 === bF ? void 0 : bF.icon) && void 0 !== iF ? iF : `${sF} Enchantment`;
-         uF.push({
-           icon: FF,
- ... (340 more removed lines; see GitHub link above)
+   8560: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ob
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L361-L366` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L32) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L361-L366)

```diff
-     var KF = IF(83),
-       sF = IF(5626),
-       AF = IF(1393),
-       uF = IF(4160),
-       iF = IF(1714),
-       bF = IF(1490);
+     var Yb = Qb(73),
+       Vb = Qb(1905),
+       Hb = Qb(1385),
+       Sb = Qb.n(Hb),
+       rb = Qb(430),
+       fb = Qb(8572),
+       mb = Qb(1729),
+       Ab = Qb(1889),
+       Fb = Qb(6142),
+       wb = Qb(1811),
+       Xb = Qb(5169),
+       Gb = Qb(6148),
+       Tb = Qb(2100),
+       kb = Qb(6135),
+       ib = Qb(1400),
+       ab = Qb(23),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L370` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L36-L39) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L370)

```diff
-         text: cF
+         pack: Lb,
+         view: Qb,
+         favourite: Yb,
+         notice: Vb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L373-L402` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L42-L45) · [Before (L373-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L373-L402)

```diff
-         t: IF
-       } = (0, AF.F)(), [KF, oF] = (0, uF.j)();
-       return (0, bF.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, bF.jsx)("div", {
-           className: "CopyTextRowText",
-           children: cF
-         }), (0, bF.jsx)(iF.e, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             (0, sF.b)(cF).catch((FF => {
-               console.error("Failed to copy text:", FF)
-             })), oF()
-           },
-           disabled: KF,
-           children: IF(KF ? "general:copied" : "general:copy")
- ... (14 more removed lines; see GitHub link above)
+         width: Hb,
+         height: rb
+       } = fb.w.thumb, {
+         live: Fb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L404-L416` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L47-L48) · [Before (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L404-L416)

```diff
-       const {
-         requestedGameNameWithVariation: KF,
-         lobbyName: sF,
-         shownLobbyName: AF
-       } = (0, YF.h)("connectedGame"), uF = (0, kF.c)(KF, sF, !1);
-       return QF.featureFlags.canUseInviteLinks && (0, bF.jsx)(GF.c, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: cF,
-         close: IF,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         globallyUniqueKey: "InviteLinkBox",
-         doGameplayStartStopOnShow: !0,
+       return (0, eb.jsx)("div", {
+         className: "ShaderPackCard",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L418-L429` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L50-L79) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L418-L429)

```diff
-           className: "InviteLinkBox AnimFadeInScaleUp",
-           children: [(0, bF.jsx)("div", {
-             className: "InviteLinkBoxHeader SmallTextBold",
-             children: "Invite Friends"
-           }), (0, bF.jsxs)("div", {
-             className: "InviteLinkBoxDescription SmallTextLight",
-             children: [(0, bF.jsx)("div", {
-               className: "InviteLinkBoxSubheader SmallTextBold",
-               children: '"Join Lobby Name" Button Info'
-             }), "Game: ", null === uF ? (0, bF.jsx)(zF.b, {}) : uF, (0, bF.jsx)("br", {}), "Lobby Name: ", AF, (0, bF.jsx)("br", {}), (0, bF.jsx)("br", {}), (0, bF.jsx)("br", {}), (0, bF.jsx)("div", {
-               className: "InviteLinkBoxSubheader SmallTextBold",
-               children: "Link"
+           className: "ShaderPackCardTile",
+           children: [(0, eb.jsxs)(Ab.LinkPreserveSearch, {
+             to: (0, gb.Y)(Lb.packId),
+             className: "ShaderPackCardLink",
+             children: [Fb && (0, eb.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, fb.A)(Nb.clientSideServerUrls.s3Url, Fb, Qb, "thumb"),
+               width: Hb,
+               height: rb,
+               loading: "lazy",
+               alt: "",
+               draggable: !1
+             }), Fb && (0, eb.jsx)(Jb.e, {
+               item: Fb
+             }), !Fb && (0, eb.jsx)("div", {
+               className: "ShaderPackCardImage ShaderPackCardImagePending",
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L431` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L81-L93) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L431)

```diff
-           }), (0, bF.jsx)(JF, {})]
+           }), Fb && (0, eb.jsxs)("div", {
+             className: "ShaderPackCardStats",
+             children: [(0, eb.jsxs)("div", {
+               className: "ShaderPackCardUses SmallTextBold",
+               children: [(0, eb.jsx)(mb.b, {
+                 name: "download"
+               }), (0, Pb.N)(Fb.downloads)]
+             }), Yb && (0, eb.jsx)(wb.B, {
+               onClick: Yb.onToggle,
+               isLiked: !0 === Yb.isFavourite,
+               isLoading: null === Yb.isFavourite
+             })]
+           })]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L435-L467` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L97) · [Before (L435-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L435-L467)

```diff
- 
-     function JF() {
-       var FF;
-       const cF = null !== (FF = SF(QF.featureFlags.canUseInviteLinks)) && void 0 !== FF ? FF : "Loading Link...";
-       return QF.featureFlags.canUseInviteLinks && (0, bF.jsx)(oF, {
-         text: cF
-       })
-     }
- 
-     function SF(FF) {
-       const [cF, IF] = (0, KF.useState)(null);
-       return (0, KF.useEffect)((() => {
-         if (!FF) return;
-         let cF = !0;
-         return (0, rF.A)().then((FF => {
-           cF && IF(FF)
- ... (17 more removed lines; see GitHub link above)
+     var pb = Qb(8588);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L478` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L101-L106) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L478)

```diff
-         className: cF
+         results: Lb,
+         loading: Qb,
+         failed: Yb,
+         onRetry: Vb,
+         view: Hb,
+         previewView: rb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L481-L564` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L109-L122) · [Before (L481-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L481-L564)

```diff
-         recording: IF,
-         clipping: KF,
-         seconds: sF
-       } = (0, uF.h)("replayRecorder");
-       return IF || KF ? (0, iF.jsxs)("div", {
-         className: AF()("RecordingIndicator", {
-           RecordingIndicatorClipping: !IF
-         }, cF),
-         "data-camera-keeper": "",
-         children: [(0, iF.jsx)("span", {
-           className: "RecordingIndicatorDot"
-         }), (0, iF.jsx)("span", {
-           className: "RecordingIndicatorLabel",
-           children: IF ? "REC" : "CLIP"
-         }), IF && (0, iF.jsx)("span", {
-           className: "RecordingIndicatorTime",
- ... (68 more removed lines; see GitHub link above)
+         t: fb
+       } = (0, xb.F)(), mb = (0, pb.j)(), Ab = Date.now(), Fb = null === Lb ? 0 : "owned" === Lb.kind ? Lb.packs.length : Lb.page.results.length;
+       return (0, eb.jsxs)("div", {
+         className: Sb()("ShaderPackBrowseResults", {
+           Loading: Qb && null !== Lb
+         }),
+         children: [Qb && null === Lb && (0, eb.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, eb.jsx)(zb.c, {})
+         }), Yb && (0, eb.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [fb("shaderPackListing:loadFailed"), (0, eb.jsx)(wb.e, {
+             onClick: Vb,
+             children: fb("general:tryAgain")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L566-L568` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L124-L152) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L566-L568)

```diff
-         }), (0, AF.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: cF
+         }), "listing" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) && Fb > 0 && (0, eb.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: Lb.page.results.map((bb => (0, eb.jsx)(Kb, {
+             pack: {
+               packId: bb.packId,
+               name: bb.name,
+               live: bb
+             },
+             view: rb,
+             favourite: {
+               isFavourite: mb.isFavourite(bb.packId),
+               onToggle: () => {
+                 mb.toggle(bb.packId)
+               }
+             }
+           }, bb.packId)))
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L580-L607` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L157-L158) · [Before (L580-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L580-L607)

```diff
-     function AF(FF, cF) {
-       var IF;
-       const [AF, uF] = (0, KF.useState)(null !== (IF = sF.g.getItem(FF)) && void 0 !== IF ? IF : cF);
-       return [AF, cF => {
-         sF.g.setItem(FF, cF), uF(cF)
-       }]
-     }
-   },
-   36494: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => rF,
-       f: () => GF
-     });
-     var KF = IF(10763),
-       sF = IF(34),
-       AF = IF(1710),
- ... (12 more removed lines; see GitHub link above)
+     function ob(bb) {
+       return "mine" === bb.section ? "shaderPackListing:noOwnPacks" : (0, gb.w)(bb) ? "general:noResults" : "favourites" === bb.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L609-L629` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L160-L161) · [Before (L609-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L609-L629)

```diff
-   },
-   36489: (FF, cF, IF) => {
-     IF.d(cF, {
-       D: () => GF,
-       d: () => uF,
-       g: () => AF,
-       j: () => bF,
-       n: () => QF,
-       o: () => oF,
-       p: () => iF,
-       r: () => YF,
-       v: () => BF,
-       z: () => kF
-     });
-     var KF = IF(36492),
-       sF = IF(36466);
- ... (5 more removed lines; see GitHub link above)
+     var jb = Qb(8597);
+     const Ib = 24,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L631-L633` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L163-L164) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L631-L633)

```diff
-         columns: 4,
-         boardRows: 2,
-         maxRows: 4
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L750-L824` → after: `L168-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L168-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L168-L196) · [Before (L750-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L750-L824)

```diff
-       return !(0, AF.isMobileApp)() || KF.appBridge.supports("photos")
-     }
-     async function oF(FF) {
-       var cF, IF;
-       if ((0, AF.isMobileApp)()) {
-         const {
-           saved: cF
-         } = await KF.appBridge.request("photos.save", {
-           data: await (0, sF.e)(FF),
-           mimeType: iF.e
-         });
-         return cF ? "saved" : "denied"
-       }
-       return (0, AF.isIOS)() && null !== (cF = (IF = navigator).canShare) && void 0 !== cF && cF.call(IF, {
-         files: [FF]
-       }) ? rF(FF) : ((0, uF.d)(FF, FF.name), "saved")
- ... (59 more removed lines; see GitHub link above)
+       var bb, Lb, Qb, Hb;
+       const {
+         t: zb
+       } = (0, xb.F)(), Pb = (0, Ab.useNavigatePreserveSearch)(), Jb = (0, Vb.v)(), {
+         userContext: Kb,
+         isUserContextUpdating: ob
+       } = (0, ib.e)(), [Ob, Bb] = (0, pb.i)(), [hb, tb] = (0, pb.f)(), Cb = (0, Yb.useRef)(!1), [qb, ub] = (0, Fb.k)(), cb = (0, gb.F)(qb), [yb, Wb] = (0, Yb.useState)(null !== (bb = cb.searchQuery) && void 0 !== bb ? bb : ""), Db = (0, Yb.useRef)(null), {
+         searchQuery: Ub
+       } = cb;
+       (0, Yb.useEffect)((() => {
+         Wb(null !== Ub && void 0 !== Ub ? Ub : ""), Db.current && (Db.current.value = null !== Ub && void 0 !== Ub ? Ub : "")
+       }), [Ub]);
+       const [Zb, nb] = (0, Yb.useState)(null), [vb, Rb] = (0, Yb.useState)(!1), [db, bL] = (0, Yb.useState)(!1), [LL, QL] = (0, Yb.useState)(0), YL = (0, Yb.useRef)(0), VL = JSON.stringify(cb), HL = (0, gb.p)();
+ 
+       function SL() {
+         null !== HL ? (Pb(HL), ab.c.set({
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L834-L860` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L199-L205) · [Before (L834-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L834-L860)

```diff
-     function BF() {
-       KF.c.set({
-         screenshotMode: !1
-       })
-     }
-     async function JF() {
-       const FF = performance.now(),
-         cF = await async function(FF, cF) {
-           let IF = 0;
-           for (; IF < QF;) {
-             let sF;
-             try {
-               sF = await FF()
-             } catch (KF) {
-               if (0 === IF) throw KF;
-               return {
- ... (11 more removed lines; see GitHub link above)
+       function fL() {
+         const bb = yb.trim() || null;
+         rL({
+           searchQuery: bb,
+           ...null !== bb && !Cb.current && (0, gb.q)(cb) && {
+             withFeatures: [],
+             withoutFeatures: []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L863-L864` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L230-L231) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L863-L864)

```diff
-             outcome: "refused",
-             blanks: IF
+             kind: "listing",
+             page: Yb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L866-L893` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L233-L234) · [Before (L866-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L866-L893)

```diff
-         }((async () => {
-           const {
-             width: FF,
-             height: cF,
-             scale: IF
-           } = function(FF, cF, IF) {
-             const KF = Math.max(1, FF),
-               sF = Math.max(1, cF),
-               AF = Math.min(Math.max(1, IF), Math.sqrt(GF / (KF * sF)));
-             return {
-               width: Math.round(KF * AF),
-               height: Math.round(sF * AF),
-               scale: AF
-             }
-           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
-           return (await sF.devTools.capturePhoto(FF, cF, {
- ... (12 more removed lines; see GitHub link above)
+         }(Lb).then((Lb => {
+           YL.current === bb && nb(Lb)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L895` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L236-L238) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L895)

```diff
-           console.warn("Screenshot mode: couldn't report a blank photo", FF)
+           YL.current === bb && (console.error("Failed to get shader packs", Lb), nb(null), bL(!0))
+         })).finally((() => {
+           YL.current === bb && Rb(!1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L897-L912` → after: `L240-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L240-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L240-L427) · [Before (L897-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L897-L912)

```diff
-       }
-       switch (cF.outcome) {
-         case "saved":
-           return new File([cF.blob], function(FF) {
-             const cF = FF => String(FF).padStart(2, "0"),
-               IF = `${FF.getFullYear()}${cF(FF.getMonth()+1)}${cF(FF.getDate())}`,
-               KF = `${cF(FF.getHours())}${cF(FF.getMinutes())}${cF(FF.getSeconds())}`;
-             return `bloxd-${IF}-${KF}.${rF.d}`
-           }(new Date), {
-             type: rF.e
-           });
-         case "refused":
-           throw new YF(cF.blanks);
-         case "failed":
-           throw cF.error
-       }
+       }), [VL, Kb, ob, LL]);
+       const [mL, AL] = (0, Yb.useState)(null), FL = null !== (Qb = null === (Hb = ("listing" === (null === Zb || void 0 === Zb ? void 0 : Zb.kind) ? Zb.page.results : (null !== (Lb = null === Zb || void 0 === Zb ? void 0 : Zb.packs) && void 0 !== Lb ? Lb : []).flatMap((bb => bb.l … [truncated]
+       (0, Yb.useEffect)((() => {
+         null !== FL && AL(FL)
+       }), [FL]);
+       const wL = "mine" === cb.section,
+         XL = (0, gb.s)(Kb),
+         GL = bb => {
+           "explore" !== cb.section && (bb.stopPropagation(), bb.preventDefault(), rL({
+             section: "explore"
+           }))
+         };
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, eb.jsx)(wb.c, {
+           onClick: SL,
+ ... (172 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L915` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L430) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L915)

```diff
-   36466: (FF, cF, IF) => {
+   8581: (bb, Lb, Qb) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L917-L921` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L432) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L917-L921)

```diff
-       d: () => iF,
-       h: () => AF,
-       k: () => sF,
-       m: () => bF,
-       p: () => uF
+       e: () => rb
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L923-L932` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L434-L437) · [Before (L923-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L923-L932)

```diff
-     var KF = IF(741);
- 
-     function sF(FF, cF) {
-       return !(0, KF.y)(cF) && !(0, KF.y)(FF) && cF in FF
-     }
- 
-     function AF(FF, cF, IF) {
-       var sF, AF;
-       return (isNaN(IF) || (0, KF.y)(cF.currency) || !(0, KF.y)(FF) && cF.currency in FF && IF <= FF[cF.currency].amount) && (null === (sF = cF.canBuy) || void 0 === sF || sF) && !(null !== (AF = cF.hidden) && void 0 !== AF && AF)
-     }
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L935-L984` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L440-L443) · [Before (L935-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L935-L984)

```diff
-       return FF ? Object.keys(FF).sort(((cF, IF) => {
-         var KF, sF, AF, uF;
-         const iF = (null !== (KF = null === (sF = FF[IF]) || void 0 === sF ? void 0 : sF.sortPriority) && void 0 !== KF ? KF : 0) - (null !== (AF = null === (uF = FF[cF]) || void 0 === uF ? void 0 : uF.sortPriority) && void 0 !== AF ? AF : 0);
-         return 0 !== iF ? iF : cF.localeCompare(IF)
-       })) : []
-     }
-     const iF = 3e3,
-       bF = "openShopOnCategory"
-   },
-   36544: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
-     const KF = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
- ... (34 more removed lines; see GitHub link above)
+       let {
+         item: Lb,
+         className: Qb
+       } = bb;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L986-L988` → after: `L445-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L445-L452) · [Before (L986-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L986-L988)

```diff
-         noaDevTools: FF
-       } = await IF.e(296).then((() => IF(44424)));
-       return FF
+         t: Yb
+       } = (0, Hb.F)();
+       return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
+         className: Vb()("ShaderPackPreviewsNotice", Qb),
+         children: (0, Sb.jsx)("span", {
+           children: Yb(null === Lb.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1034` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L455) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L1034)

```diff
-   36538: (FF, cF, IF) => {
+   8597: (bb, Lb, Qb) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1036-L1038` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L457) · [Before (L1036-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L1036-L1038)

```diff
-       e: () => sF.d,
-       g: () => AF,
-       j: () => oF
+       b: () => mb
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1040-L1041` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L459-L464) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L1040-L1041)

```diff
-     var KF = IF(1826),
-       sF = IF(36544);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(8572),
+       Sb = Qb(1477),
+       rb = Qb(8567),
+       fb = Qb(1569);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1044-L1081` → after: `L467-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L467-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L467-L497) · [Before (L1044-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L1044-L1081)

```diff
-       var cF;
-       return {
-         ...sF.d.store,
-         yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
-       }
-     }
- 
-     function uF(FF, cF) {
-       FF instanceof Promise ? FF.then(cF).catch((FF => {
-         console.error("Couldn't open the preview", FF)
-       })) : cF(FF)
-     }
-     class iF {
-       constructor(FF) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
-           this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
- ... (22 more removed lines; see GitHub link above)
+       let {
+         selected: Lb,
+         onSelect: Qb,
+         imageUrl: Yb
+       } = bb;
+       const {
+         t: mb
+       } = (0, Sb.F)();
+       return (0, fb.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Hb.L.map((bb => {
+           const Hb = Yb(bb);
+           return (0, fb.jsxs)("button", {
+             type: "button",
+             "aria-pressed": bb === Lb,
+             className: Vb()("ShaderPackViewOption", {
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1083-L1254` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/155.js#L499) · [Before (L1083-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/155.js#L1083-L1254)

```diff
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var FF, cF;
-         return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
-       }
-       setCosmetic(FF, cF) {
-         var IF;
-         null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
-       }
-       setNametag(FF) {
-         var cF;
-         null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
-       }
- ... (156 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157, 162];
+ export const ids = [156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L11)

```diff
-   8456: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       SHADER_PACK_PRESETS: () => iF,
-       isShaderPackPreset: () => bF,
-       loadShaderPackPreset: () => oF,
-       toStoredPreset: () => rF,
-       turnOffFailedPreset: () => kF,
-       withCurrentPreset: () => GF
+   8588: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => wb,
+       f: () => Xb,
+       i: () => Fb,
+       j: () => Gb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L13-L22` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L11-L36) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L13-L22)

```diff
-     var KF = IF(8413),
-       sF = IF(8463),
-       AF = IF(4461),
-       uF = IF(1062);
-     const iF = ["low", "high", "ultra"];
- 
-     function bF(FF) {
-       return iF.includes(FF)
-     }
-     async function oF(FF) {
+     var Yb = Qb(73),
+       Vb = Qb(8572),
+       Hb = Qb(1868),
+       Sb = Qb(8567),
+       rb = Qb(8595),
+       fb = Qb(1400);
+     const mb = "shaderPackListingView",
+       Ab = "shaderPackListingFilterOpen";
+ 
+     function Fb() {
+       var bb;
+       const [Lb, Qb] = (0, rb.c)(mb, Vb.L[0]);
+       return [null !== (bb = Vb.L.find((bb => bb === Lb))) && void 0 !== bb ? bb : Vb.L[0], Qb]
+     }
+ 
+     function wb() {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L24-L26` → after: `L38-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L38-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L38-L270) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L24-L26)

```diff
-         PRESET_SOURCES: cF
-       } = await IF.e(233).then((() => IF(36201)));
-       return (0, KF.f)(cF[FF])
+         userContext: bb,
+         isUserContextUpdating: Lb
+       } = (0, fb.e)(), [Qb, Vb] = (0, Yb.useState)(null), Sb = (0, Yb.useRef)(new Set);
+ 
+       function rb(bb, Lb) {
+         Vb((Qb => {
+           const Yb = new Set(Qb);
+           return Lb ? Yb.add(bb) : Yb.delete(bb), Yb
+         }))
+       }
+       return (0, Yb.useEffect)((() => {
+         if (Lb) return;
+         let Qb = !1;
+         return Hb.c.getFavouriteShaderPacks(bb).then((bb => {
+           Qb || Vb(new Set(bb))
+         })).catch((bb => {
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L31-L35` → after: `L349-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L349-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L349-L365) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L31-L35)

```diff
-         ...(0, sF.toStoredShaderPack)(FF, cF),
-         preset: IF
-       }
-     }
-     async function GF(FF, cF) {
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
+       }
+     }
+     const Tb = "Bloxdhub",
+       kb = "https://bloxdhub.com/shaders";
+ 
+     function ib(bb) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+     }
+     const ab = "Screenshot generation failed.",
+       lb = "Its screenshots couldn't be generated:";
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L37-L487` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/156.js#L367-L379) · [Before (L37-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L487)

```diff
-       if (!bF(FF.preset)) return FF;
-       let KF;
-       try {
-         KF = rF(await oF(FF.preset), null, FF.preset)
-       } catch (GF) {
-         return console.error(`Failed to load shader pack preset ${FF.preset}`, GF), FF
-       }
-       const AF = null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.failedInGame,
-         iF = void 0 !== AF && (!0 === AF || AF.clientBuild !== (0, uF.g)());
-       return QF(FF, KF) && !iF ? FF : await (0, sF.replaceShaderPack)(FF, KF, cF) ? KF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
-     }
-     async function kF(FF) {
-       var cF;
-       const IF = await (0, AF.i)(!0);
-       bF(FF.preset) && (null === IF || void 0 === IF ? void 0 : IF.preset) === FF.preset && !0 === (null === (cF = IF.validation) || void 0 === cF ? void 0 : cF.ok) && QF(IF, FF) && await (0, sF.replaceShaderPack)(IF, {
-         ...IF,
- ... (435 more removed lines; see GitHub link above)
+       return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
+     }
+ 
+     function sb(bb, Lb) {
+       return `shaderPacks/${bb}/${Lb}.json`
+     }
+ 
+     function xb(bb, Lb, Qb, Yb) {
+       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+     }
+ 
+     function zb(bb, Lb, Qb, Yb) {
+       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 162];
+ export const ids = [157];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   8456: (FF, cF, IF) => {
+   45173: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => iF,
-       isShaderPackPreset: () => bF,
-       loadShaderPackPreset: () => oF,
-       toStoredPreset: () => rF,
-       turnOffFailedPreset: () => kF,
-       withCurrentPreset: () => GF
+       ShaderPackCategory: () => YL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L13-L22` → after: `L8-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L8-L108) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L13-L22)

```diff
-     var KF = IF(8413),
-       sF = IF(8463),
-       AF = IF(4461),
-       uF = IF(1062);
-     const iF = ["low", "high", "ultra"];
- 
-     function bF(FF) {
-       return iF.includes(FF)
-     }
-     async function oF(FF) {
+     var Yb = Qb(73),
+       Vb = Qb(1811),
+       Hb = Qb(1477),
+       Sb = Qb(111),
+       rb = Qb(8637),
+       fb = Qb(1014),
+       mb = Qb(4862),
+       Ab = Qb(8682),
+       Fb = Qb(8671),
+       wb = Qb(4886),
+       Xb = Qb(8678),
+       Gb = Qb(4892),
+       Tb = Qb(8567),
+       kb = Qb(7026),
+       ib = Qb(4449),
+       ab = Qb(7066),
+ ... (85 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L24-L27` → after: `L110-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L110-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L110-L196) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L24-L27)

```diff
-         PRESET_SOURCES: cF
-       } = await IF.e(233).then((() => IF(36201)));
-       return (0, KF.f)(cF[FF])
-     }
+         gameState: bb
+       } = (0, Mb.m)(["gameState"]);
+       return "landingPage" === bb || "studio" === bb ? "inPlace" : Sb.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+     }
+ 
+     function Bb() {
+       const {
+         pathname: bb,
+         search: Lb
+       } = (0, Kb.v)();
+       return function() {
+         let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${bb}${Lb}`;
+         (0, Tb.I)(Qb), (0, jb.f)()
+       }
+     }
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L31-L57` → after: `L631-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L631-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L631-L643) · [Before (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L31-L57)

```diff
-         ...(0, sF.toStoredShaderPack)(FF, cF),
-         preset: IF
-       }
-     }
-     async function GF(FF, cF) {
-       var IF;
-       if (!bF(FF.preset)) return FF;
-       let KF;
-       try {
-         KF = rF(await oF(FF.preset), null, FF.preset)
-       } catch (GF) {
-         return console.error(`Failed to load shader pack preset ${FF.preset}`, GF), FF
-       }
-       const AF = null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.failedInGame,
-         iF = void 0 !== AF && (!0 === AF || AF.clientBuild !== (0, uF.g)());
-       return QF(FF, KF) && !iF ? FF : await (0, sF.replaceShaderPack)(FF, KF, cF) ? KF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
- ... (11 more removed lines; see GitHub link above)
+         loading: Qb,
+         error: Hb,
+         setError: Sb,
+         onFiles: async function(Qb) {
+           if (!rb.current) {
+             rb.current = !0, Vb(!0), Sb(null);
+             try {
+               await bb(await (0, Ab.d)(Qb))
+             } catch (Yb) {
+               Yb instanceof Fb.e ? Sb((0, wb.i)(Lb, Yb.translationKey, Yb.params)) : (console.error("Failed to load the shader pack", Yb), Sb(Lb("shaderPack:unexpectedError")))
+             } finally {
+               rb.current = !1, Vb(!1)
+             }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L60-L61` → after: `L646-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L646-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L646-L711) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L60-L61)

```diff
-       }, null)
-     }
+       }
+     }
+   },
+   8567: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       A: () => tb,
+       B: () => Gb,
+       E: () => ib,
+       F: () => eb,
+       I: () => Ab,
+       L: () => pb,
+       M: () => Tb,
+       P: () => hb,
+       S: () => Ob,
+       T: () => Sb,
+       V: () => Bb,
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L64-L90` → after: `L714-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L714-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L714-L730) · [Before (L64-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L64-L90)

```diff
-       const IF = Object.keys(FF.files);
-       return JSON.stringify(FF.manifest) === JSON.stringify(cF.manifest) && IF.length === Object.keys(cF.files).length && IF.every((IF => Object.hasOwn(cF.files, IF) && FF.files[IF] === cF.files[IF]))
-     }
-   },
-   8413: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => oF,
-       f: () => rF
-     });
-     var KF = IF(4446),
-       sF = IF(4443),
-       AF = IF(4980);
-     const uF = 33554432,
-       iF = 1024,
-       bF = 65536;
-     async function oF(FF) {
- ... (11 more removed lines; see GitHub link above)
+       return bb.withFeatures.includes(Lb) ? "with" : bb.withoutFeatures.includes(Lb) ? "without" : null
+     }
+ 
+     function ib(bb) {
+       return null === bb ? "with" : "with" === bb ? "without" : null
+     }
+ 
+     function ab(bb) {
+       return "with" === bb ? "only" : null === bb ? "include" : void 0
+     }
+ 
+     function lb(bb, Lb) {
+       const Qb = kb(bb, Lb),
+         Yb = bb => bb.filter((bb => bb !== Lb));
+       return {
+         withFeatures: null === Qb ? [...bb.withFeatures, Lb] : Yb(bb.withFeatures),
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L92-L125` → after: `L732-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L732-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L732-L812) · [Before (L92-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L92-L125)

```diff
-       return GF(FF.map((FF => ({
-         path: (0, AF.l)(FF),
-         read: cF => async function(FF, cF) {
-           return FF.size > cF ? null : new Uint8Array(await FF.arrayBuffer())
-         }(FF, cF)
-       }))))
-     }
-     async function rF(FF) {
-       return GF(Object.keys(FF).map((cF => {
-         const IF = (new TextEncoder).encode(FF[cF]);
-         return {
-           path: cF,
-           read: async FF => IF.byteLength > FF ? null : IF
-         }
-       })))
-     }
- ... (18 more removed lines; see GitHub link above)
+     }
+     const Nb = "section",
+       sb = "sort",
+       xb = "filters",
+       zb = "q",
+       Pb = "banned",
+       gb = "popular",
+       Jb = "strict";
+ 
+     function eb(bb) {
+       var Lb, Qb, Vb;
+       const Sb = bb.get(Nb),
+         rb = (null !== (Lb = bb.get(xb)) && void 0 !== Lb ? Lb : Jb).split(","),
+         fb = bb.get(Pb);
+       return {
+         section: "favourites" === Sb || "mine" === Sb ? Sb : "explore",
+ ... (65 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L127-L147` → after: `L814-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L814-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L814-L830) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L127-L147)

```diff
-       const oF = function(FF) {
-           let cF;
-           try {
-             cF = JSON.parse(FF)
-           } catch (oF) {
-             throw new AF.e("shaderPack:loadManifestNotJson", {
-               error: oF.message
-             }, {
-               cause: oF
-             })
-           }
-           if ("object" !== typeof cF || null === cF || Array.isArray(cF)) throw new AF.e("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: IF,
-             name: KF,
-             author: uF,
- ... (5 more removed lines; see GitHub link above)
+       const {
+         pending: Sb
+       } = bb;
+       if (null === bb.brokenError || Sb && !Sb.error || Hb.push({
+           tone: "warning",
+           text: Vb("shaderPackListing:ownerBroken"),
+           detail: bb.brokenError
+         }), null !== Sb && void 0 !== Sb && Sb.error) Hb.push({
+         tone: "warning",
+         text: Vb(Lb ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, Yb.k)(Sb.error) ? null : Sb.error
+       });
+       else if (Sb) {
+         const bb = null === Sb.renderNotBefore ? 0 : Sb.renderNotBefore - Qb,
+           Yb = String(Math.ceil(bb / 6e4)),
+           rb = Vb(Lb ? bb > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : bb > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L149-L183` → after: `L832-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L832-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L832-L835) · [Before (L149-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L149-L183)

```diff
-           if (!(0, sF.i)(IF)) throw new AF.e("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(IF),
-             version: String(sF.e)
-           });
-           if ("string" !== typeof KF || "" === KF.trim()) throw new AF.e("shaderPack:loadNoName");
-           if (void 0 !== uF && null !== uF && "string" !== typeof uF) throw new AF.e("shaderPack:loadAuthorNotString");
-           if (void 0 !== iF && null !== iF && "string" !== typeof iF) throw new AF.e("shaderPack:loadDescriptionNotString");
-           if (void 0 !== bF && "boolean" !== typeof bF) throw new AF.e("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: IF,
-             name: KF,
-             author: "string" === typeof uF ? uF : null,
-             description: "string" === typeof iF && "" !== iF.trim() ? iF : null,
-             keepCircleShadows: !0 === bF
-           }
-         }(kF(iF, uF.path)),
- ... (19 more removed lines; see GitHub link above)
+         Hb.push({
+           tone: "info",
+           text: rb,
+           detail: null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L187-L188` → after: `L910-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L910-L914) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L187-L188)

```diff
-         manifest: oF,
-         files: QF
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L193-L371` → after: `L932-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L932-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/157.js#L932-L940) · [Before (L193-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/157.js#L193-L371)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(FF)
-       } catch (IF) {
-         throw new AF.e("shaderPack:loadNotUtf8", {
-           path: cF
-         }, {
-           cause: IF
-         })
-       }
-     }
-   },
-   8463: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       forgetOwnShaderPack: () => tF,
- ... (163 more removed lines; see GitHub link above)
+       return `shaderPacks/${bb}/${Lb}.json`
+     }
+ 
+     function xb(bb, Lb, Qb, Yb) {
+       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+     }
+ 
+     function zb(bb, Lb, Qb, Yb) {
+       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L6)

```diff
-   8422: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       loadPageShaderPackCompiler: () => Yc
+   36569: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       startHarnessShaderPack: () => Fb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L44` → after: `L8-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L77) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L44)

```diff
-     var KF = {};
-     IF.r(KF), IF.d(KF, {
-       ouF: () => sF,
-       bZ: () => AF,
-       default: () => ZF,
-       ruF: () => uF,
-       GuF: () => iF,
-       initSync: () => nF,
-       wG: () => bF,
-       kuF: () => oF,
-       QuF: () => rF,
-       YuF: () => GF,
-       bC: () => kF,
-       zuF: () => QF,
-       HZ: () => YF,
-       BuF: () => zF
- ... (21 more removed lines; see GitHub link above)
+     var Yb = Qb(8572),
+       Vb = Qb(4877),
+       Hb = Qb(8663),
+       Sb = Qb(8637),
+       rb = Qb(4869),
+       fb = Qb(4848),
+       mb = Qb(4895),
+       Ab = Qb(8671);
+     async function Fb(bb, Lb) {
+       const {
+         stored: Qb,
+         info: Fb
+       } = await async function(bb, Lb) {
+         const Qb = await async function(bb) {
+           const Lb = await fetch(bb);
+           if (!Lb.ok) throw new Error(`Couldn't fetch the shader pack at ${bb}: HTTP ${Lb.status}`);
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L47-L110` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L80-L85) · [Before (L47-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L47-L110)

```diff
-       get features() {
-         const FF = UF.rU3P(this.__wbg_ptr);
-         var cF = VF(FF[0], FF[1]);
-         return UF.IBHN(FF[0], 4 * FF[1], 4), cF
-       }
-       get hooks() {
-         const FF = UF.L8aV(this.__wbg_ptr);
-         var cF = tF(FF[0], FF[1]).slice();
-         return UF.IBHN(FF[0], 1 * FF[1], 1), cF
-       }
-       mapValidationMessage(FF, cF, IF, KF, sF) {
-         let AF, uF;
-         try {
-           const oF = UF.qUew(this.__wbg_ptr, FF, cF, IF, SF(KF), SF(sF));
-           var iF = oF[0],
-             bF = oF[1];
- ... (48 more removed lines; see GitHub link above)
+       return Fb.runsInMode ? ((0, fb.setHarnessUrlShaderPack)(Qb, Lb), {
+         info: Fb,
+         problem: null
+       }) : {
+         info: Fb,
+         problem: `The shader pack runs nothing in ${Lb} mode`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L114-L131` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L132) · [Before (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L114-L131)

```diff
-     function AF(FF, cF, IF, KF, AF, uF, iF) {
-       const bF = PF(FF, UF.hIDs),
-         oF = hF,
-         rF = PF(cF, UF.hIDs),
-         GF = hF,
-         kF = PF(IF, UF.hIDs),
-         QF = hF,
-         YF = qF(KF, UF.hIDs),
-         zF = hF,
-         BF = PF(AF, UF.hIDs),
-         JF = hF,
-         SF = PF(uF, UF.hIDs),
-         VF = hF,
-         tF = PF(iF, UF.hIDs),
-         RF = hF,
-         pF = UF.GzOt(bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF);
- ... (2 more removed lines; see GitHub link above)
+     function mb(bb, Lb) {
+       return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L133-L184` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L134-L136) · [Before (L133-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L133-L184)

```diff
- 
-     function uF() {
-       const FF = UF.HeM3();
-       var cF = VF(FF[0], FF[1]);
-       return UF.IBHN(FF[0], 4 * FF[1], 4), cF
-     }
- 
-     function iF() {
-       const FF = UF.sSMU();
-       var cF = VF(FF[0], FF[1]);
-       return UF.IBHN(FF[0], 4 * FF[1], 4), cF
-     }
- 
-     function bF() {
-       UF.WErp()
-     }
- ... (36 more removed lines; see GitHub link above)
+     const Ab = 64,
+       Fb = 512,
+       wb = 18e5;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L187-L210` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L139-L141) · [Before (L187-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L187-L210)

```diff
-       let cF, IF;
-       try {
-         const AF = UF.bBM6(FF);
-         var KF = AF[0],
-           sF = AF[1];
-         if (AF[3]) throw KF = 0, sF = 0, TF(AF[2]);
-         return cF = KF, IF = sF, fF(KF, sF)
-       } finally {
-         UF.IBHN(cF, IF, 1)
-       }
-     }
- 
-     function kF() {
-       return UF.KJaw() >>> 0
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       const Lb = bb,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
+       return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L214-L226` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L145-L150) · [Before (L214-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L214-L226)

```diff
-       let IF, KF;
-       try {
-         const uF = PF(FF, UF.hIDs),
-           iF = hF,
-           bF = qF(cF, UF.hIDs),
-           oF = hF,
-           rF = UF.gS3A(uF, iF, bF, oF);
-         var sF = rF[0],
-           AF = rF[1];
-         if (rF[3]) throw sF = 0, AF = 0, TF(rF[2]);
-         return IF = sF, KF = AF, fF(sF, AF)
-       } finally {
-         UF.IBHN(IF, KF, 1)
+       return {
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L231-L240` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L157) · [Before (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L231-L240)

```diff
-       let cF, IF;
-       try {
-         const AF = UF.LP0f(SF(FF));
-         var KF = AF[0],
-           sF = AF[1];
-         if (AF[3]) throw KF = 0, sF = 0, TF(AF[2]);
-         return cF = KF, IF = sF, fF(KF, sF)
-       } finally {
-         UF.IBHN(cF, IF, 1)
-       }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L242-L310` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L159-L160) · [Before (L242-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L242-L310)

```diff
- 
-     function BF() {
-       return {
-         __proto__: null,
-         fXFw: {
-           __proto__: null,
-           zRf2: function(FF, cF) {
-             return SF(Error(fF(FF, cF)))
-           },
-           nRzH: function(FF) {
-             return null === CF(FF)
-           },
-           LAnZ: function(FF) {
-             return "string" === typeof CF(FF)
-           },
-           ezIs: function(FF, cF) {
- ... (53 more removed lines; see GitHub link above)
+     const ab = "Screenshot generation failed.",
+       lb = "Its screenshots couldn't be generated:";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L313-L315` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L163-L164) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L313-L315)

```diff
-       aF === xF.length && xF.push(xF.length + 1);
-       const cF = aF;
-       return aF = xF[cF], xF[cF] = FF, cF
+       var Lb;
+       return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L319-L323` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L168) · [Before (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L319-L323)

```diff
-       FF >>>= 0;
-       const IF = pF(),
-         KF = [];
-       for (let sF = FF; sF < FF + 4 * cF; sF += 4) KF.push(TF(IF.getUint32(sF, !0)));
-       return KF
+       return `shaderPacks/${bb}/${Lb}.json`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L326-L332` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L171-L172) · [Before (L326-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L326-L332)

```diff
-     function tF(FF, cF) {
-       return FF >>>= 0, LF().subarray(FF / 1, FF / 1 + cF)
-     }
-     let RF = null;
- 
-     function pF() {
-       return null !== RF && RF.buffer === UF.memory.buffer || (RF = new DataView(UF.memory.buffer)), RF
+     function xb(bb, Lb, Qb, Yb) {
+       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L335-L799` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/158.js#L175-L176) · [Before (L335-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/158.js#L335-L799)

```diff
-     function fF(FF, cF) {
-       return function(FF, cF) {
-         yF += cF, yF >= XF && (dF = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), dF.decode(), yF = cF);
-         return dF.decode(LF().subarray(FF, FF + cF))
-       }(FF >>> 0, cF)
-     }
-     let MF = null;
-     let eF = null;
-     let DF = null;
- 
-     function LF() {
-       return null !== DF && 0 !== DF.byteLength || (DF = new Uint8Array(UF.memory.buffer)), DF
-     }
- ... (449 more removed lines; see GitHub link above)
+     function zb(bb, Lb, Qb, Yb) {
+       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159];
+ export const ids = [159, 335];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   38770: (FF, cF, IF) => {
+   44689: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6` → after: `L6-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L198) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L6)

```diff
-       e: () => gF,
+       b: () => wb,
+       installListedShaderPack: () => Fb
+     });
+     var Yb = Qb(8572),
+       Vb = Qb(4877),
+       Hb = Qb(1484),
+       Sb = Qb(8637),
+       rb = Qb(4869),
+       fb = Qb(4862),
+       mb = Qb(8682),
+       Ab = Qb(8671);
+     async function Fb(bb) {
+       const Lb = await (0, Sb.loadPageShaderPackCompiler)();
+       if (null === Lb) return {
+         kind: "failed",
+         reason: "compiler"
+ ... (177 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L8` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L200-L201) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L8)

```diff
-       l: () => NF,
+       k: () => Nb,
+       n: () => Gb,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L10-L11` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L203-L204) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L10-L11)

```diff
-       q: () => wF,
-       u: () => EF
+       s: () => fb,
+       w: () => Vb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L13-L32` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L206-L218) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L13-L32)

```diff
-     var KF = IF(2727),
-       sF = IF(2745),
-       AF = IF(8427),
-       uF = IF(6362),
-       iF = IF(2737),
-       bF = IF(2729),
-       oF = IF(38775),
-       rF = IF(38777);
-     const GF = Reflect.apply,
-       kF = "undefined" === typeof Worker ? void 0 : Worker,
-       QF = kF?.prototype.postMessage,
-       YF = kF?.prototype.terminate,
-       zF = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       BF = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       JF = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       SF = function() {
- ... (4 more removed lines; see GitHub link above)
+     const Yb = ["forest", "desert", "water", "night", "cave"];
+     const Vb = {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L34-L278` → after: `L220-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L220-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L220-L231) · [Before (L34-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L34-L278)

```diff
-       }();
-     let VF = !1;
- 
-     function tF() {
-       return SF && !VF
-     }
-     class RF {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (tF()) try {
-           this.worker = fF(), GF(zF, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
- ... (229 more removed lines; see GitHub link above)
+       },
+       Hb = ["popular", "updated", "newest"],
+       Sb = 3,
+       rb = 32,
+       fb = 300;
+ 
+     function mb(bb, Lb) {
+       return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Ab = 64,
+       Fb = 512,
+       wb = 18e5;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L281-L348` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L234-L236) · [Before (L281-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L281-L348)

```diff
-       try {
-         (0, bF.P)(FF.cancel())
-       } catch {}
-     }
-     const PF = ".zst.bin",
-       TF = 1e3;
-     let dF = null;
- 
-     function XF(FF) {
-       return dF ??= function() {
-         const FF = new Map,
-           cF = "bloxd_wasm_webgpu:5634151,bloxd_wasm_webgl:5870844,bloxd_wasm_webgl1:5090481,bloxd_wasm_workers:218803,bloxd_wasm_models:479395,bloxd_wasm_client:3814004";
-         for (const IF of cF?.split(",") ?? []) {
-           const [cF = "", KF] = IF.split(":"), sF = Number(KF);
-           Number.isInteger(sF) && sF > 0 && FF.set(cF, sF)
-         }
- ... (52 more removed lines; see GitHub link above)
+       const Lb = bb,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
+       return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L353-L355` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L241-L245) · [Before (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L353-L355)

```diff
-         __proto__: null,
-         module: FF,
-         path: cF
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L358-L382` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L248-L249) · [Before (L358-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L358-L382)

```diff
- 
-     function HF(FF, cF, IF) {
-       return void 0 === XF(FF.name) ? (0, bF.E)(FF.url(), cF, IF) : (0, bF.E)(FF.url(), cF, {
-         ...IF,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, rF.l)(FF.url()), IF.onDownloaded?.()
-         }
-       })
-     }
-     async function OF(FF, cF, IF, KF) {
-       if (!xF || !tF()) return null;
-       const sF = FF.url(),
-         AF = `${sF.href}${PF}`;
-       try {
-         return await (0, bF.ab)(AF, ((FF, sF, uF) => aF(AF, cF, FF, sF, uF, IF, KF)))
- ... (9 more removed lines; see GitHub link above)
+     const Tb = "Bloxdhub",
+       kb = "https://bloxdhub.com/shaders";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L385-L396` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L252-L255) · [Before (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L385-L396)

```diff
-       const cF = cF => FF.filter((FF => mF.get(FF)?.state === cF)).length,
-         IF = cF("compiled");
-       return IF > 0 && IF === FF.length ? "compiled" : IF + cF("compiling") > 0 ? "compiling" : "none"
-     }
- 
-     function NF() {
-       return ZF ?? jF([...mF.keys()])
-     }
- 
-     function wF(FF, cF, IF) {
-       return null === UF ? UF = WF(FF, cF, IF?.memoryMaximumBytes) : FF !== UF.build ? console.warn(`Bloxd wasm: ${FF.name} was asked for after ${UF.build.name} started loading, which this thread keeps`) : cF.name !== UF.workers.name && console.warn(`Bloxd wasm: ${cF.name} was as … [truncated]
-     }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+     }
+     const ab = "Screenshot generation failed.",
+       lb = "Its screenshots couldn't be generated:";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L399-L401` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L258-L259) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L399-L401)

```diff
-       return null === UF ? (0, sF.d)((FF => {
-         FF(!1)
-       })) : ((0, KF.$)() && (UF = WF(UF.build, UF.workers, FF ?? UF.memoryMaximumBytes)), UF.loaded)
+       var Lb;
+       return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L405-L674` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/159.js#L263-L271) · [Before (L405-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/159.js#L405-L674)

```diff
-       if (null !== UF) return (0, sF.c)([]);
-       const IF = FF.filter((FF => !mF.has(FF.name))).map((FF => {
-         const IF = new AbortController,
-           KF = {
-             compiled: HF(FF, (0, AF.d)(FF.name), {
-               priority: cF,
-               NF: IF.signal,
-               onDownloaded: () => {
-                 KF.downloaded = !0
-               },
-               retries: {
-                 onRetry: () => {
-                   KF.downloaded = !1, null !== UF && IF.abort()
-                 }
-               }
-             }),
- ... (254 more removed lines; see GitHub link above)
+       return `shaderPacks/${bb}/${Lb}.json`
+     }
+ 
+     function xb(bb, Lb, Qb, Yb) {
+       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+     }
+ 
+     function zb(bb, Lb, Qb, Yb) {
+       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
```
