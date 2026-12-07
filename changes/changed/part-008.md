# Changed — Bundle Modifications Report (Part 008 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `8 / 82` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L654-L662` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1366-L1368) · [Before (L654-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L654-L662)

```diff
-     function iC() {
-       const {
-         gameNameWithVariation: ss
-       } = (0, sC.z)();
-       if ((0, Ts.useEffect)(BC.i, []), ss && (0, PC.x)(ss)) return (0, Rs.jsx)(rC, {
-         urlId: ss
-       }, ss);
-       const Cs = ss && (0, OC.j)(ss) ? ss : "firstParty";
-       return (0, Rs.jsx)(QC, {}, Cs)
+     function DL(bb) {
+       let Lb = bb.x;
+       bb.x = bb.y, bb.y = Lb
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L666-L702` → after: `L1372-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1372-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1372-L1388) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L666-L702)

```diff
-       let {
-         urlId: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)(), {
-         userContext: ks,
-         isUserContextUpdating: os
-       } = (0, Ss.b)(), Es = (0, Ts.useMemo)((() => (0, ms.h)(Cs)), [Cs]);
-       (0, Ts.useMemo)((() => {
-         if (null === Es) return;
-         const ss = es.userContextManager.peekCurrentUserContext();
-         (null !== ss ? as.e.getGame(ss, Es.schematicId) : es.userContextManager.getCurrentUserContext().then((ss => as.e.getGame(ss, Es.schematicId)))).catch((ss => {
-           null === (0, as.k)(ss) && console.error(`Failed to get the custom game ${Es.schematicId}`, ss), (0, ms.e)(Cs)
-         }))
-       }), [Es, Cs]);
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

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L706` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1392-L1394) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L706)

```diff
-       (0, CC.navigateToHomePage)(), (0, cC.g)(ss, Cs)
+       let Qb = 0;
+       for (let Yb = 1; Yb < Lb.length; ++Yb) Qb += nL(bb, Lb[Yb - 1], Lb[Yb]);
+       return Qb
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L709-L742` → after: `L1397-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1397-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1397-L1449) · [Before (L709-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L709-L742)

```diff
-     function QC(ss) {
-       var Cs, ts, Ps, qs, Gs, Fs, Bs, bs;
-       let {
-         gameNameWithVariation: Ks,
-         knownCustomGame: Ls = null
-       } = ss;
-       const {
-         t: gs
-       } = (0, zs.F)();
-       (0, qC.h)();
-       const ys = (0, qC.j)(),
-         {
-           userContext: is,
-           isUserContextUpdating: rs
-         } = (0, Ss.b)(),
-         Zs = (0, FC.f)(),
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

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L744-L819` → after: `L1451-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1451-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1451-L1474) · [Before (L744-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L744-L819)

```diff
-         }), [ms]);
-       (0, Ts.useEffect)((() => {
-         const ss = ms.gameNameWithVariation;
-         kC.gameNameWithVariation !== ss && ss !== (0, zC.mc)(ss) && Qs((0, Ws.x)(kC.gameNameWithVariation), {
-           replace: !0
-         })
-       }), [kC.gameNameWithVariation, ms.gameNameWithVariation, Qs]);
-       const [PC, HC] = (0, Ts.useState)(""), wC = Ts.useRef(null), [XC, nC] = (0, Ts.useState)(), vC = (0, OC.j)(kC.gameNameWithVariation), lC = (0, Ts.useMemo)((() => vC ? null : function(ss, Cs, ts) {
-         var ks, os;
-         const Ps = fC.d[ss];
-         return (0, LC.N)(Ps) ? null : {
-           listedVariations: yC(ss),
-           backgroundImage: (0, Es.k)(ss, (0, Es.e)(Ps)),
-           badges: (0, ps.filterBadges)(Ps.badges),
-           category: Ps.type,
-           title: ts(Ps.title),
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

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L821-L848` → after: `L1476-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1476-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1476-L1494) · [Before (L821-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L821-L848)

```diff
-         return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", Cs, !0), () => {
-           document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", Cs, !0)
-         }
-       }), []), (0, us.c)("Enter", (ss => {
-         const Cs = ss.target instanceof Element ? ss.target : null;
-         if (ss.defaultPrevented || null !== Cs && void 0 !== Cs && Cs.closest("input, textarea, select")) return;
-         const ts = null === Cs || void 0 === Cs ? void 0 : Cs.closest("a, button");
-         ts && ts !== Ot.current || (ss.preventDefault(), wt())
-       })), (0, ns.d)(CC.navigateToHomePage);
-       const zt = dC.length > 0 || eC.length > 0,
-         ht = dC[0],
-         pt = !QC.useRejoinLastLobbyButton || 0 === dC.length,
-         xt = vC && null === QC.ownerSocialPreviewWithoutLocation,
-         Dt = is.getPlayerName() === (null === XC || void 0 === XC || null === (Cs = XC.owner) || void 0 === Cs ? void 0 : Cs.name),
-         qt = null !== (ts = null === (Ps = QC.badges.find((ss => "event" === ss.type))) || void 0 === Ps ? void 0 : Ps.event) && void 0 !== ts ? ts : null,
-         ft = pt ? Ds.h : Ds.c,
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

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L850-L899` → after: `L1496-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1496-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1496-L1510) · [Before (L850-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L850-L899)

```diff
-         }(PC, ht, !pt, gs),
-         Tt = (0, Rs.jsx)(xs.g, {
-           tooltipInner: (0, Rs.jsx)("div", {
-             children: gs("homePage:quickPlayInfo")
-           }),
-           hoverOnly: !0,
-           children: (0, Rs.jsx)(ft, {
-             className: "GameInformationButton",
-             padDefaultFocus: pt,
-             showPress: !0,
-             onClick: () => {
-               wt()
-             },
-             children: (0, Rs.jsxs)("div", {
-               className: "GameInformationButtonInner",
-               children: [pt && (0, Rs.jsxs)(Rs.Fragment, {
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

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L901-L931` → after: `L1512-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1512-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1512-L1551) · [Before (L901-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L901-L931)

```diff
-       function wt(ss) {
-         (0, bC.c)(), Qs((0, Xs.b)(kC.gameNameWithVariation, ss))
-       }(0, Ts.useEffect)((() => {
-         Mt && (0, CC.navigateToHomePage)()
-       }), [Mt]), (0, Ts.useEffect)((() => {
-         if (!1 === QC.canCreateCustomLobbies) return;
-         let ss = !0;
-         return null !== QC.showWorldsInsteadOfCustomLobbies && !1 === rs && (mC(!0), as.e.getFavouriteLobbies(is).then((ss => {
-           tt(ss)
-         })), as.e.getOpenCustomLobbies(is, {
-           gameNameWithVariation: QC.showWorldsInsteadOfCustomLobbies ? "classic" : kC.gameNameWithVariation,
-           onlyOwnedLobbies: "owned" === kt,
-           onlyFavouriteLobbies: "favourite" === kt
-         }).then((Cs => {
-           ss && (0, Ms.unstable_batchedUpdates)((() => {
-             st(Cs), mC(!1)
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

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L933-L941` → after: `L1553-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1553-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1553-L1638) · [Before (L933-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L933-L941)

```diff
-         }), [is, Ct]),
-         At = (null === XC || void 0 === XC ? void 0 : XC.schematicId) === (0, OC.p)(ms.gameNameWithVariation) ? XC : null,
-         St = At && (0, Ws.C)(ms.gameNameWithVariation, (ss => gs(ss)), At);
-       (0, tC.i)(At && (0, Ws.x)(ms.gameNameWithVariation, At));
-       const ut = ds.featureFlags.canUseCustomLobbies && !0 === QC.canCreateCustomLobbies,
-         nt = (0, Rs.jsx)("div", {
-           className: "GameInformationPageContentAnchor",
-           children: (0, Rs.jsx)(Is, {
-             gameNameWithVariation: kC.gameNameWithVariation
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

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L943-L1333` → after: `L1640-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1640-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1640-L1641) · [Before (L943-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L943-L1333)

```diff
-         });
-       return (0, Rs.jsx)(Rs.Fragment, {
-         children: (0, Rs.jsxs)("article", {
-           className: fs()("GameInformation", {
-             GameInformationFadeIn: IC,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (qs = QC.countdownInformation) || void 0 === qs ? void 0 : qs.type)
-           }),
-           children: [St && (0, Rs.jsx)(As.c, {
-             meta: St
-           }), (0, Rs.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, Rs.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, Rs.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, Rs.jsx)("div", {
- ... (375 more removed lines; see GitHub link above)
+         }
+       })), Hb
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1337-L1365` → after: `L1645-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1645-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1645-L1660) · [Before (L1337-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1337-L1365)

```diff
-       let {
-         variation: Cs,
-         isSelected: ts,
-         children: ks
-       } = ss;
-       const zs = fC.d[Cs],
-         ps = (0, Es.k)(Cs, (0, Es.o)(zs)),
-         xs = (0, os.f)(ps),
-         Ds = (0, Ps.f)([(0, Es.i)(Cs, (0, Es.e)(zs))]);
-       return (0, Rs.jsxs)(CC.LinkPreserveSearch, {
-         to: (0, Ws.x)(Cs),
-         replace: !0,
-         className: fs()("GameInformationVariation", Os.l, {
-           SelectedGameInformationVariation: ts
-         }),
-         onClick: ss => {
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

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1385-L1427` → after: `L1663-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1663-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1663-L1675) · [Before (L1385-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1385-L1427)

```diff
-     function Hs(ss) {
-       let {
-         info: Cs,
-         className: ts
-       } = ss;
-       const {
-         statusText: ks,
-         rowText: os
-       } = (0, qs.d)();
-       return (0, fs.jsxs)("div", {
-         className: Ds()("GameApprovalInfoDetails", ts),
-         children: [(0, fs.jsxs)("div", {
-           className: Ds()("GameApprovalInfoSummary", Cs.overallPassed ? "Passed" : "Failed"),
-           children: [(0, fs.jsx)(ps.c, {
-             name: Cs.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, fs.jsx)("span", {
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

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1432-L1440` → after: `L1678-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1678-L1699) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1432-L1440)

```diff
-     function ws(ss) {
-       Ms.NotificationProvider.showCustomPopup({
-         body: () => (0, fs.jsx)(Xs, {
-           ...ss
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

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1443-L1533` → after: `L1702-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1702-L1703) · [Before (L1443-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1443-L1533)

```diff
-     function Xs(ss) {
-       let {
-         schematicId: Cs,
-         canOverride: ts,
-         onApprovalChanged: xs
-       } = ss;
-       const {
-         t: Ds
-       } = (0, Ts.F)(), {
-         userContext: qs
-       } = (0, Os.b)(), Ms = (0, Ps.e)(), [ws, Xs] = (0, ks.useState)(null), [As, Ss] = (0, ks.useState)(null), [us, ns] = (0, ks.useState)(!1), vs = (0, ks.useCallback)((() => {
-         Ss(null), Es.e.getGameApprovalInfo(qs, Cs).then((ss => {
-           Ms.current && Xs(ss)
-         })).catch((ss => {
-           console.error("Failed to get game approval info", ss), Ms.current && Ss(Ds("studio:approvalLoadFailed"))
-         }))
- ... (75 more removed lines; see GitHub link above)
+     function HQ(bb, Lb) {
+       Object.values(Lb).forEach((Lb => Lb.forEach(((Lb, Qb) => bb.node(Lb).order = Qb))))
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1552-L1572` → after: `L1706-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1706-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1706-L1749) · [Before (L1552-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1552-L1572)

```diff
-     function Ps() {
-       const {
-         t: ss,
-         selectedLanguage: Cs
-       } = (0, os.F)();
-       return {
-         statusText: Cs => ss(Es[Cs]),
-         rowText: ts => {
-           const Es = (ss, ts) => (0, ks.nb)((0, os.q)(Cs.code, ss), 0, ts),
-             Ps = (Cs, ts) => null === ts ? Cs : ss("studio:approvalWithMinDays", {
-               value: Cs,
-               days: ts
-             });
-           switch (ts.kind) {
-             case "ownerAccountAge": {
-               const Cs = ts.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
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

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1574-L1606` → after: `L1751-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1751-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1751-L1764) · [Before (L1574-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1574-L1606)

```diff
-             }
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: ss("studio:approvalSinceUnbannedLabel"), value: Ps(Es("studio:approvalSinceUnbannedLabel", ts.sinceMs), ts.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: Cs
-               } = ts;
-               if (null === Cs) return {
-                 label: ss("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const ks = Cs.weightedReporters.toFixed(1),
-                 os = Cs.threshold.toFixed(1),
-                 Ps = ss("studio:approvalReportHoldLabel", {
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

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1608` → after: `L1766-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1766-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1766-L1779) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1608)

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

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1614-L1615` → after: `L1813-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1813-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1813-L1967) · [Before (L1614-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1614-L1615)

```diff
-     function Os(ss) {
-       return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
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

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1656-L1687` → after: `L1970-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1970-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1970-L1977) · [Before (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1656-L1687)

```diff
-     function Ts(ss, Cs) {
-       const ts = !0 === Cs.debugResult.gameRefused,
-         Es = ts || Cs.code === ks.j.REQUEST_TO_MATCHMAKING ? (0, qs.o)(Cs.message) : null;
-       if (null !== Es) return Ss(ss, ss((0, qs.v)(Es)), ss(qs.s[Es])), !0;
-       if (ts) return async function(ss) {
-         const {
-           gameNameWithVariation: Cs,
-           lobbyName: ts,
-           shownLobbyName: ks
-         } = zs.gameBridge.latest("connectedGame"), os = "classic" === Cs && (0, Os.x)(ts) ? ks : await (0, hs.h)(ss, Cs, ts);
-         return "" !== os ? ss("general:cantJoinGame", {
-           game: os
-         }) : ss("general:cantJoinThisGame")
-       }(ss).then((ts => {
-         Ss(ss, ts, Cs.message)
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

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1691-L1693` → after: `L1981-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1981-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L1981-L2001) · [Before (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1691-L1693)

```diff
-       !0 !== (null === Cs || void 0 === Cs ? void 0 : Cs.takenDown) ? Ss(ss, ss("general:cantJoinThisGame"), os.b.customGameTakenDown.text) : Xs(ss, "lock", ss("studio:gameTakenDownTitle", {
-         game: Cs.name
-       }), ss("studio:viewInStudio"), Cs.schematicId)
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

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1696-L1705` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2005-L2006) · [Before (L1696-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1696-L1705)

```diff
-     function ws() {
-       return (0, Es.p)(zs.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Xs(ss, Cs, ts, ks, os) {
-       !0 === await xs.NotificationProvider.showPromptPopup({
-         icon: Cs,
-         title: ts,
-         confirmText: ks,
-         cancelText: ss("general:cancel")
-       }).getResult() && (0, fs.navigatePreserveSearch)((0, Hs.q)((0, Ps.b)(os), "manage"))
+     function XQ(bb) {
+       return TQ(bb, vb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), bb
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1707-L1711` → after: `L2008-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2008-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2008-L2014) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1707-L1711)

```diff
-     async function As(ss) {
-       try {
-         return await ps.e.getGame(await Ds.userContextManager.getCurrentUserContext(), ss, !0)
-       } catch (Cs) {
-         return (0, ps.g)(Cs) || console.error(`Failed to get game ${ss}`, Cs), null
+ 
+     function GQ(bb, Lb, Qb) {
+       let Yb = Lb;
+       for (; void 0 !== Yb;) {
+         let Lb = bb.parent(Yb);
+         if (Lb === Qb) return Yb;
+         Yb = Lb
```

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1716-L1722` → after: `L2019-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2019-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2019-L2216) · [Before (L1716-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1716-L1722)

```diff
-       xs.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Cs,
-         subtitle: ts,
-         confirmText: ss("general:ok"),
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

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1738-L1739` → after: `L2219-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2219-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2219-L2494) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1738-L1739)

```diff
-     function Es(ss) {
-       return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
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

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1742-L1743` → after: `L2497-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2497-L2506) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1742-L1743)

```diff
-     function Ps(ss) {
-       return "object" === typeof ss && null !== ss ? ss.code : void 0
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

#### 45. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1745` → after: `L2508-L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2508-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2508-L2531) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1745)

```diff
-     const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);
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

#### 46. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1748` → after: `L2534-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2534-L2549) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1748)

```diff
-       return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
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

#### 47. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1752-L1753` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2552-L2553) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1752-L1753)

```diff
-     function ps() {
-       return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function eQ(bb, Lb) {
+       return QL(LL(bb, Lb), Number)
```

#### 48. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1757-L1758` → after: `L2557-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2557-L2561) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1757-L1758)

```diff
-       var Cs;
-       return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
+       let Lb = {};
+       return bb && Object.entries(bb).forEach((bb => {
+         let [Qb, Yb] = bb;
+         "string" == typeof Qb && (Qb = Qb.toLowerCase()), Lb[Qb] = Yb
+       })), Lb
```

#### 49. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1762-L1777` → after: `L2565-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2565-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/143.js#L2565-L2596) · [Before (L1762-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/143.js#L1762-L1777)

```diff
-       return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const qs = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   39272: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => os,
-       g: () => ks
-     });
-     const ks = "skyblockSkills",
-       os = "skills_test_gym"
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L87` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L4-L212) · [Before (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L4-L87)

```diff
-   39667: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps,
-       i: () => Es
-     });
-     var ks = ts(2083);
-     let os = !1;
- 
-     function Es(ss) {
-       os = ss
-     }
- 
-     function Ps() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return os || (0, ks.isTextEntry)(ss)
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

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L90-L91` → after: `L215-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L215-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L215-L260) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L90-L91)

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

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L93` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L262) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L93)

```diff
-       return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
+       return bb.includes("Leaf Bed")
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L97-L104` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L266-L267) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L97-L104)

```diff
-       return Math.round(10 * ss) / 10
-     }
-   },
-   43107: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os
-     });
-     var ks = ts(1551);
+       return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L107-L123` → after: `L270-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L270-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L270-L283) · [Before (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L107-L123)

```diff
-       if ("error" === ss.type) {
-         const {
-           error: Cs,
-           filename: ts
-         } = ss;
-         return Cs instanceof Error && (ts.startsWith(window.location.origin) || ts.startsWith("wasm://"))
-       }
-       const Cs = ss.reason;
-       if (Cs instanceof Error) {
-         var ts;
-         const ss = `${Cs.name}: ${Cs.message}`;
-         return !(0, ks.m)(null !== (ts = Cs.stack) && void 0 !== ts ? ts : "") && !(0, ks.j)(ss) && !(0, ks.l)(ss)
-       }
-       return "string" === typeof Cs && !(0, ks.j)(Cs)
-     }
-   },
- ... (1 more removed lines; see GitHub link above)
+       return bb.includes(" Strongbed")
+     }
+ 
+     function Sb(bb) {
+       return Yb(bb) || Vb(bb) || Hb(bb)
+     }
+     Qb.d(Lb, {
+       c: () => Sb,
+       e: () => Yb,
+       i: () => Hb,
+       l: () => Vb
+     })
+   },
+   40458: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L127-L348` → after: `L287-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L287-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L287-L305) · [Before (L127-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L127-L348)

```diff
-     var ks = ts(12),
-       os = ts(2380),
-       Es = ts(39584),
-       Ps = ts(14),
-       Os = ts(1974),
-       zs = ts(42832),
-       hs = ts(39667),
-       ps = ts(10930),
-       xs = ts(2312),
-       Ds = ts(21),
-       qs = ts(43043),
-       fs = ts(2319),
-       Hs = ts(8435),
-       Ts = ts(4482);
-     const Ms = [...Object.values(fs.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
-       ws = [
- ... (206 more removed lines; see GitHub link above)
+     var Yb = Qb(40465),
+       Vb = Qb(11506);
+     const Hb = [],
+       Sb = [],
+       rb = [],
+       fb = [];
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
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L351-L427` → after: `L309-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L309-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/144.js#L309-L334) · [Before (L351-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/144.js#L351-L427)

```diff
-       j: () => zs
-     });
-     const ks = new Map,
-       os = [];
- 
-     function Es() {
-       for (const ss of os) ss()
-     }
- 
-     function Ps(ss) {
-       var Cs;
-       return ks.set(ss, (null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : 0) + 1), Es(), () => {
-         const Cs = ks.get(ss) - 1;
-         0 === Cs ? ks.delete(ss) : ks.set(ss, Cs), Es()
-       }
-     }
- ... (61 more removed lines; see GitHub link above)
+       l: () => mb,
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
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 146];
+ export const ids = [145];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L4-L8)

```diff
-   8462: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os
-     });
-     var ks = ts(1516);
+   40210: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb) {
+       return !(Qb && !bb.aimable) && (!Lb || bb.gun && "head" !== Yb)
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L11-L24` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L10-L14) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L11-L24)

```diff
-       let {
-         href: Cs,
-         children: ts
-       } = ss;
-       return (0, ks.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Cs,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [ts, " ", (0, ks.jsx)("span", {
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

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L27` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L22) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L27)

```diff
-   8459: (ss, Cs, ts) => {
+   40217: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L33-L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L25) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L33-L36)

```diff
-       e: () => ps,
-       f: () => hs,
-       h: () => zs,
-       l: () => Os
+       g: () => Sb
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L45` → after: `L27-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L27-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L27-L46) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L38-L45)

```diff
-     var ks = ts(1428),
-       os = ts(8462),
-       Es = ts(1516);
-     const Ps = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Os = "https://openai.com/policies/terms-of-use/",
-       zs = "https://openai.com/policies/privacy-policy/",
-       hs = "https://openai.com/enterprise-privacy/",
-       ps = "https://legal.mistral.ai/terms/privacy-policy";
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

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L47-L59` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L48-L59) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L47-L59)

```diff
-     function xs() {
-       const {
-         t: ss
-       } = (0, ks.F)();
-       return (0, Es.jsxs)(Es.Fragment, {
-         children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Es.jsx)(os.c, {
-           href: hs,
-           children: ss("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Es.jsx)(os.c, {
-           href: ps,
-           children: ss("aiHelperSafetyCheck:privacyPolicy")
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

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L63-L71` → after: `L63-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L63-L74) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L63-L71)

```diff
-       const {
-         t: ss
-       } = (0, ks.F)();
-       return (0, Es.jsxs)(Es.Fragment, {
-         children: [ss("superBotXd:deepSeekNotice"), " ", (0, Es.jsx)(os.c, {
-           href: Ps,
-           children: ss("superBotXd:deepSeekPrivacyPolicy")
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

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L75-L86` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L78) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L75-L86)

```diff
-       const {
-         t: ss
-       } = (0, ks.F)();
-       return (0, Es.jsxs)(Es.Fragment, {
-         children: [ss("aiHelperChatGpt:notice"), " ", (0, Es.jsx)(os.c, {
-           href: Os,
-           children: ss("aiHelperChatGpt:terms")
-         }), " ", (0, Es.jsx)(os.c, {
-           href: zs,
-           children: ss("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return Vb(Yb.c.get("isTouchScreen"), Yb.c.get("clientEscMenuOptions").touchActionButtons)
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L89-L91` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L81-L84) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L89-L91)

```diff
-   8450: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => cs
+   41402: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Fb,
+       g: () => Sb
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L93-L105` → after: `L86-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L86-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L86-L3483) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L93-L105)

```diff
-     const ks = 36;
-     var os = ts(49),
-       Es = ts(1428),
-       Ps = ts(763),
-       Os = ts(836),
-       zs = ts(1766),
-       hs = ts(1610),
-       ps = ts(12),
-       xs = ts(2030),
-       Ds = ts(4469),
-       qs = ts(4473),
-       fs = ts(5060),
-       Hs = ts(1516);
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

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L108-L223` → after: `L3486-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L3486-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L3486-L3643) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: Cs
-       } = ss;
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, Hs.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, Hs.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, Hs.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, Hs.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, Hs.jsxs)("table", {
-           children: [(0, Hs.jsxs)("tr", {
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

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L227-L585` → after: `L3647-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L3647-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L3647-L3741) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: Cs
-       } = ss;
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, Hs.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, Hs.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, Hs.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, Hs.jsxs)("table", {
-           children: [(0, Hs.jsxs)("tr", {
-             children: [(0, Hs.jsx)("td", {
-               children: (0, Hs.jsx)("p", {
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
+ ... (79 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L590` → after: `L3879-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L3879-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L3879-L3880) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L590)

```diff
-         allowsPersonalizedAds: Cs
+         dx: Lb,
+         dz: Qb
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L592-L1018` → after: `L3882-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L3882-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L3882-L4026) · [Before (L592-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L592-L1018)

```diff
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, Hs.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, Hs.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, Hs.jsxs)("table", {
-           children: [(0, Hs.jsxs)("tr", {
-             children: [(0, Hs.jsx)("td", {
-               children: (0, Hs.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Hs.jsx)("td", {
-               children: (0, Hs.jsx)("p", {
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
+ ... (129 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1021-L1071` → after: `L4112-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4112-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4112-L4126) · [Before (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1021-L1071)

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
- ... (35 more removed lines; see GitHub link above)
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

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1073-L1143` → after: `L4128-L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4128-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4128-L4143) · [Before (L1073-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1073-L1143)

```diff
-         FR: {
-           name: "France",
-           status: "off"
-         },
-         GB: {
-           name: "the United Kingdom",
-           status: "off"
-         },
-         GF: {
-           name: "French Guiana",
-           status: "off"
-         },
-         GG: {
-           name: "Guernsey",
-           status: "off"
-         },
- ... (55 more removed lines; see GitHub link above)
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

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1145-L1147` → after: `L4145-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4145-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4145-L4185) · [Before (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1145-L1147)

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

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1149-L1151` → after: `L4187-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4187-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4187-L4210) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1149-L1151)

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

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1153-L1155` → after: `L4212-L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4212-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4212-L4231) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1153-L1155)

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

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1157-L1159` → after: `L4233-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4233-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4233-L4252) · [Before (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1157-L1159)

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

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1161-L1163` → after: `L4254-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4254-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4254-L4258) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1161-L1163)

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

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1165-L1167` → after: `L4260-L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4260-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4260-L4265) · [Before (L1165-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1165-L1167)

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

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1169-L1171` → after: `L4267-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4267-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4267-L4282) · [Before (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1169-L1171)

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

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1173-L1175` → after: `L4284-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4284-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4284-L4291) · [Before (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1173-L1175)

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

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1177-L1179` → after: `L4293-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4293-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4293-L4324) · [Before (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1177-L1179)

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

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1181-L1183` → after: `L4326-L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4326-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4326-L4329) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1181-L1183)

```diff
-         SE: {
-           name: "Sweden",
-           status: "off"
+         airborneMode: {
+           activeMovementType: Yb.l.GLIDING,
+           durationMs: null,
+           exitsVehicleOnEnd: !1
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1185-L1187` → after: `L4331-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4331-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4331-L4336) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1185-L1187)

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

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1189-L1191` → after: `L4338-L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4338-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4338-L4339) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1189-L1191)

```diff
-         SK: {
-           name: "Slovakia",
-           status: "off"
+         [Yb.h.GOLD]: {
+           airborneMovement: Gb(21)
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1193-L1195` → after: `L4341-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4341-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4341-L4342) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1193-L1195)

```diff
-         YT: {
-           name: "Mayotte",
-           status: "off"
+         [Yb.h.DIAMOND]: {
+           airborneMovement: Gb(25)
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1199-L1221` → after: `L4346-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4346-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4346-L4352) · [Before (L1199-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1199-L1221)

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
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (7 more removed lines; see GitHub link above)
+         gravityMultiplier: 0,
+         upwardImpulseOnUse: 20,
+         ...lb("Red"),
+         airborneMode: {
+           activeMovementType: Yb.l.FLOATING,
+           durationMs: 16e3,
+           exitsVehicleOnEnd: !0
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1223-L1225` → after: `L4354-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4354-L4355) · [Before (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1223-L1225)

```diff
-         "CA-NS": {
-           name: "Nova Scotia",
-           status: "linked"
+         airborneMovement: {
+           model: "heading"
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1227-L1249` → after: `L4357-L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4357-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4357-L4526) · [Before (L1227-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1227-L1249)

```diff
-         "CA-NT": {
-           name: "the Northwest Territories",
-           status: "linked"
-         },
-         "CA-NU": {
-           name: "Nunavut",
-           status: "linked"
-         },
-         "CA-ON": {
-           name: "Ontario",
-           status: "linked"
-         },
-         "CA-PE": {
-           name: "Prince Edward Island",
-           status: "linked"
-         },
- ... (7 more removed lines; see GitHub link above)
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

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1251-L1253` → after: `L4528-L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4528-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4528-L4542) · [Before (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1251-L1253)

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

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1255-L1257` → after: `L4544-L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4544-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4544-L4563) · [Before (L1255-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1255-L1257)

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

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1259-L1261` → after: `L4565-L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4565-L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4565-L4927) · [Before (L1259-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1259-L1261)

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

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1263-L1265` → after: `L4929-L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4929-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4929-L4948) · [Before (L1263-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1263-L1265)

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

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1267-L1269` → after: `L4950-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4950-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4950-L4975) · [Before (L1267-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1267-L1269)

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

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1271-L1273` → after: `L4977-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4977-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4977-L4985) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1271-L1273)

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

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1275-L1277` → after: `L4987-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4987-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4987-L4995) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1275-L1277)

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

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1279-L1281` → after: `L4997-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4997-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L4997-L5005) · [Before (L1279-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1279-L1281)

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

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1283-L1285` → after: `L5007-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5007-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5007-L5009) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1283-L1285)

```diff
-         "US-DE": {
-           name: "Delaware",
-           status: "linked"
+         "Yellow Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Yellow Kart"
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1287-L1289` → after: `L5011-L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5011-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5011-L5013) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1287-L1289)

```diff
-         "US-FL": {
-           name: "Florida",
-           status: "linked"
+         "White Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_White Kart"
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1291-L1293` → after: `L5015-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5015-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5015-L5017) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1291-L1293)

```diff
-         "US-GA": {
-           name: "Georgia",
-           status: "linked"
+         "Red Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Red Kart"
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1295-L1297` → after: `L5019-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5019-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5019-L5021) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1295-L1297)

```diff
-         "US-HI": {
-           name: "Hawaii",
-           status: "linked"
+         "Purple Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Purple Kart"
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1299-L1301` → after: `L5023-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5023-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5023-L5025) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1299-L1301)

```diff
-         "US-IA": {
-           name: "Iowa",
-           status: "linked"
+         "Pink Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Pink Kart"
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1303-L1305` → after: `L5027-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5027-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5027-L5029) · [Before (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1303-L1305)

```diff
-         "US-ID": {
-           name: "Idaho",
-           status: "linked"
+         "Orange Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Orange Kart"
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1307-L1309` → after: `L5031-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5031-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5031-L5033) · [Before (L1307-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1307-L1309)

```diff
-         "US-IL": {
-           name: "Illinois",
-           status: "linked"
+         "Magenta Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Magenta Kart"
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1311-L1313` → after: `L5035-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5035-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5035-L5037) · [Before (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1311-L1313)

```diff
-         "US-IN": {
-           name: "Indiana",
-           status: "linked"
+         "Lime Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Lime Kart"
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1315-L1317` → after: `L5039-L5041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5039-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5039-L5041) · [Before (L1315-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1315-L1317)

```diff
-         "US-KS": {
-           name: "Kansas",
-           status: "linked"
+         "Light Gray Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Light Gray Kart"
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1319-L1321` → after: `L5043-L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5043-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5043-L5045) · [Before (L1319-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1319-L1321)

```diff
-         "US-KY": {
-           name: "Kentucky",
-           status: "linked"
+         "Light Blue Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Light Blue Kart"
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1323-L1325` → after: `L5047-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5047-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5047-L5049) · [Before (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1323-L1325)

```diff
-         "US-LA": {
-           name: "Louisiana",
-           status: "linked"
+         "Green Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Green Kart"
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1327-L1329` → after: `L5051-L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5051-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5051-L5053) · [Before (L1327-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1327-L1329)

```diff
-         "US-MA": {
-           name: "Massachusetts",
-           status: "linked"
+         "Gray Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Gray Kart"
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1331-L1333` → after: `L5055-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5055-L5057) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1331-L1333)

```diff
-         "US-MD": {
-           name: "Maryland",
-           status: "linked"
+         "Cyan Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Cyan Kart"
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1335-L1337` → after: `L5059-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5059-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5059-L5061) · [Before (L1335-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1335-L1337)

```diff
-         "US-ME": {
-           name: "Maine",
-           status: "linked"
+         "Brown Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Brown Kart"
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1339-L1341` → after: `L5063-L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5063-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5063-L5065) · [Before (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1339-L1341)

```diff
-         "US-MI": {
-           name: "Michigan",
-           status: "linked"
+         "Blue Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Blue Kart"
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1343-L1345` → after: `L5067-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5067-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5067-L5069) · [Before (L1343-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1343-L1345)

```diff
-         "US-MN": {
-           name: "Minnesota",
-           status: "linked"
+         "Black Kart": {
+           ...Ab,
+           meshItemName: "INTERNAL_MESH_Black Kart"
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1347-L1349` → after: `L5071-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5071-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5071-L5086) · [Before (L1347-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1347-L1349)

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

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1351-L1353` → after: `L5088-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5088-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5088-L5094) · [Before (L1351-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1351-L1353)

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

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1355-L1357` → after: `L5096-L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5096-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5096-L5102) · [Before (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1355-L1357)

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

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1359-L1361` → after: `L5104-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5104-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5104-L5110) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1359-L1361)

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

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1363-L1365` → after: `L5112-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5112-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5112-L5118) · [Before (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1363-L1365)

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

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1367-L1369` → after: `L5120-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5120-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5120-L5135) · [Before (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1367-L1369)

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

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1371-L1373` → after: `L5137-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5137-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5137-L5145) · [Before (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1371-L1373)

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

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1375-L1377` → after: `L5147-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5147-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5147-L5168) · [Before (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1375-L1377)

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

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1379-L1381` → after: `L5170-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5170-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5170-L5201) · [Before (L1379-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1379-L1381)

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

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1383-L1385` → after: `L5203-L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5203-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5203-L5208) · [Before (L1383-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1383-L1385)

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

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1387-L1389` → after: `L5210-L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5210-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5210-L5215) · [Before (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1387-L1389)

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

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1391-L1393` → after: `L5217-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5217-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5217-L5222) · [Before (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1391-L1393)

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

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1395-L1397` → after: `L5224-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5224-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5224-L5229) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1395-L1397)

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

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1399-L1401` → after: `L5231-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5231-L5236) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1399-L1401)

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

#### 72. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1403-L1405` → after: `L5238-L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5238-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5238-L5243) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1403-L1405)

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

#### 73. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1407-L1409` → after: `L5245-L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5245-L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5245-L5250) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1407-L1409)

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

#### 74. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1411-L1413` → after: `L5252-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5252-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5252-L5257) · [Before (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1411-L1413)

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

#### 75. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1415-L1417` → after: `L5259-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5259-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5259-L5264) · [Before (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1415-L1417)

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

#### 76. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1419-L1421` → after: `L5266-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5266-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5266-L5271) · [Before (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1419-L1421)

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

#### 77. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1423-L1425` → after: `L5273-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5273-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5273-L5278) · [Before (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1423-L1425)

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

#### 78. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1427-L1429` → after: `L5280-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5280-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5280-L5285) · [Before (L1427-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1427-L1429)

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

#### 79. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1431-L1433` → after: `L5287-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5287-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5287-L5292) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1431-L1433)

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

#### 80. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1435-L1437` → after: `L5294-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5294-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5294-L5299) · [Before (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1435-L1437)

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

#### 81. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1439-L1441` → after: `L5301-L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5301-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5301-L5327) · [Before (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1439-L1441)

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

#### 82. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1443-L1445` → after: `L5329-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5329-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5329-L5334) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1443-L1445)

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

#### 83. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1447-L1449` → after: `L5336-L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5336-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5336-L5341) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1447-L1449)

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

#### 84. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1451-L1453` → after: `L5343-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5343-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5343-L5348) · [Before (L1451-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1451-L1453)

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

#### 85. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1459-L1558` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5353) · [Before (L1459-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1459-L1558)

```diff
-       return ss.replace(/^the /, "").localeCompare(Cs.replace(/^the /, ""))
-     }
-     const us = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
-     });
- 
-     function ns() {
-       const {
-         countries: ss,
-         subdivisions: Cs
-       } = function(ss) {
-         const Cs = [],
-           ts = [];
-         for (const [ks, os] of Object.entries(Xs))
-           if ("bySubdivision" === os.status) {
-             const Cs = Object.entries(As).filter((Cs => {
- ... (84 more removed lines; see GitHub link above)
+       return null === bb ? `none:${Lb}` : `${bb.physicsState.type}:${bb.physicsState.tier}:${Lb}`
```

#### 86. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1561-L1641` → after: `L5356-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5356-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5356-L5358) · [Before (L1561-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1561-L1641)

```diff
-     function Vs() {
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Hs.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Hs.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Hs.jsxs)("ul", {
-           children: [(0, Hs.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Hs.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Hs.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Hs.jsx)("li", {
- ... (65 more removed lines; see GitHub link above)
+     function zb(bb) {
+       var Lb;
+       return null === bb || void 0 === bb ? null : null !== (Lb = sb[bb]) && void 0 !== Lb ? Lb : null
```

#### 87. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1643` → after: `L5360-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5360-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5360-L5361) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1643)

```diff
-     var Gs = ts(8459);
+     const Pb = new Set(Object.values(ab).map((bb => bb.physicsState.type))),
+       gb = new Set(Object.values(sb).map((bb => bb.physicsState.type)));
```

#### 88. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1645-L1685` → after: `L5363-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5363-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5363-L5364) · [Before (L1645-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1645-L1685)

```diff
-     function as(ss) {
-       let {
-         section: Cs
-       } = ss;
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsxs)("h3", {
-           children: [Cs, " The AI Helper in the Code Editor"]
-         }), (0, Hs.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Hs.jsxs)("ul", {
-           children: [(0, Hs.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Gs.f,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Hs.jsx)("li", {
- ... (25 more removed lines; see GitHub link above)
+     function Jb(bb) {
+       return Pb.has(bb)
```

#### 89. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1689-L1777` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5368) · [Before (L1689-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1689-L1777)

```diff
-       let {
-         section: Cs
-       } = ss;
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Hs.jsxs)("table", {
-           children: [(0, Hs.jsxs)("tr", {
-             children: [(0, Hs.jsx)("td", {
-               children: (0, Hs.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Hs.jsx)("td", {
-               children: (0, Hs.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       return gb.has(bb)
```

#### 90. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1780-L1939` → after: `L5371-L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5371-L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5371-L5374) · [Before (L1780-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1780-L1939)

```diff
-     function Bs() {
-       const {
-         t: ss
-       } = (0, Es.F)(), Cs = !(0, Os.shouldUseUkPrivacyPolicy)(), ts = qs.c ? "2.7" : "2.5";
-       return (0, Hs.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Hs.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ss("homePage:privacyPolicy")
-         }), (0, Hs.jsx)("p", {
-           children: (0, Hs.jsxs)("em", {
-             children: ["Last updated: ", Ds.l.toLocaleDateString()]
-           })
-         }), (0, Hs.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Hs.jsx)("h2", {
- ... (144 more removed lines; see GitHub link above)
+     function Kb(bb) {
+       return bb === Yb.p.DEFAULT || function(bb) {
+         return Pb.has(bb) || gb.has(bb)
+       }(bb)
```

#### 91. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1942-L1959` → after: `L5377-L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5377-L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5377-L5378) · [Before (L1942-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1942-L1959)

```diff
-     function bs() {
-       const {
-         adMobPrivacyOptionsRequired: ss
-       } = (0, ps.j)(["adMobPrivacyOptionsRequired"]);
-       if (!ss) return null;
-       return (0, Hs.jsx)(zs.c, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await xs.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (ss) {
-               console.error("Failed to open AdMob privacy options:", ss)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function pb(bb) {
+       return !Kb(bb) && bb !== Yb.p.SLEEPING
```

#### 92. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1962-L1979` → after: `L5425-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L5425-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/145.js#L5425-L5433) · [Before (L1962-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/145.js#L1962-L1979)

```diff
-     function cs() {
-       return (0, os.useEffect)((() => {
-         const ss = window.location.hash.slice(1);
-         var Cs;
-         "" !== ss && (null === (Cs = document.getElementById(ss)) || void 0 === Cs || Cs.scrollIntoView())
-       }), []), (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Ps.isDiscordClient)() && (0, Hs.jsx)(Hs.Fragment, {
-           children: (0, Hs.jsx)(zs.c, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, hs.p)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Hs.jsx)(bs, {}), (0, Hs.jsx)(fs.c, {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   8459: (ss, Cs, ts) => {
+   8467: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L6-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/146.js#L6) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/146.js#L6-L13)

```diff
-       WorldCodeAiChatGptNotice: () => qs,
-       WorldCodeAiDeepSeekNotice: () => Ds,
-       WorldCodeAiMistralNotice: () => xs,
-       d: () => Ps,
-       e: () => ps,
-       f: () => hs,
-       h: () => zs,
-       l: () => Os
+       e: () => Yb
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L15-L63` → after: `L8-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/146.js#L8-L177) · [Before (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/146.js#L15-L63)

```diff
-     var ks = ts(1428),
-       os = ts(8462),
-       Es = ts(1516);
-     const Ps = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Os = "https://openai.com/policies/terms-of-use/",
-       zs = "https://openai.com/policies/privacy-policy/",
-       hs = "https://openai.com/enterprise-privacy/",
-       ps = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function xs() {
-       const {
-         t: ss
-       } = (0, ks.F)();
-       return (0, Es.jsxs)(Es.Fragment, {
-         children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Es.jsx)(os.c, {
-           href: hs,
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [146, 147, 746];
+ export const ids = [147];
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/147.js#L4)

```diff
-   8462: (ss, Cs, ts) => {
+   8486: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L38-L86` → after: `L360-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L360-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/147.js#L360-L700) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/147.js#L38-L86)

```diff
-     var ks = ts(1428),
-       os = ts(8462),
-       Es = ts(1516);
-     const Ps = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Os = "https://openai.com/policies/terms-of-use/",
-       zs = "https://openai.com/policies/privacy-policy/",
-       hs = "https://openai.com/enterprise-privacy/",
-       ps = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function xs() {
-       const {
-         t: ss
-       } = (0, ks.F)();
-       return (0, Es.jsxs)(Es.Fragment, {
-         children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Es.jsx)(os.c, {
-           href: hs,
- ... (33 more removed lines; see GitHub link above)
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
+ 
+     function Ab(bb) {
+       return "floor" === bb ? rb : Sb
+     }
+     class Fb {
+ ... (325 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148];
+ export const ids = [148, 756];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   8464: (ss, Cs, ts) => {
+   39584: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L9` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L8-L41) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L8-L9)

```diff
-     var ks = ts(1428),
-       os = ts(1516);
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

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L11` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L43-L48) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L11)

```diff
-     function Es() {
+     function hb(bb) {
+       var Lb;
+       let {
+         eventName: Qb,
+         children: Yb
+       } = bb;
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L14-L45` → after: `L51-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L51-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L51-L177) · [Before (L14-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L14-L45)

```diff
-       } = (0, ks.F)();
-       return (0, os.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, os.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ss("homePage:termsOfService")
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, os.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, os.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, os.jsx)("p", {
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

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L59` → after: `L179-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L179-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L179-L247) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L47-L59)

```diff
-           })
-         }), (0, os.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, os.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, os.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, os.jsx)("li", {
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

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L61-L75` → after: `L249-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L249-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L249-L352) · [Before (L61-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L61-L75)

```diff
-           })
-         }), (0, os.jsx)("h3", {
-           children: "5. User Conduct and Community Guidelines"
-         }), (0, os.jsx)("p", {
-           children: "We are committed to creating a fun, safe, and inclusive environment for everyone. By using Bloxd.io, you agree to follow our Community Conduct Guidelines and adhere to the following rules:"
-         }), (0, os.jsx)("h4", {
-           children: "Expected Behavior"
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "Show Respect: Treat others with kindness and consideration in all interactions."
-             }), (0, os.jsx)("li", {
-               children: "Promote Positivity: Engage in activities that contribute to a positive community experience."
-             }), (0, os.jsx)("li", {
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

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L77-L95` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L354-L361) · [Before (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L77-L95)

```diff
-           })
-         }), (0, os.jsx)("h4", {
-           children: "Prohibited Behavior"
-         }), (0, os.jsxs)("p", {
-           children: ["To maintain a safe and welcoming environment, the following actions are strictly prohibited:", (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "Harassment and Threats: Any form of bullying, stalking, or harassment, including making threats or inciting violence."
-             }), (0, os.jsx)("li", {
-               children: "Discrimination and Hate Speech: Discriminating against or mocking others based on age, race, ethnicity, gender, sexual orientation, religion, disability, or any other protected characteristic."
-             }), (0, os.jsx)("li", {
-               children: "Inappropriate Content and Behavior: Sharing or promoting content that is sexually explicit, violent, or otherwise inappropriate."
-             }), (0, os.jsx)("li", {
-               children: "Impersonation: Impersonating other players, staff, or developers with the intent to deceive or harm."
-             }), (0, os.jsx)("li", {
-               children: "Account Security and Privacy: Sharing, selling, or trading accounts, or using someone else's account without permission."
-             }), (0, os.jsx)("li", {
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

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L97-L111` → after: `L363-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L363-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L363-L397) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L97-L111)

```diff
-           })]
-         }), (0, os.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, os.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, os.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, os.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, os.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, os.jsx)("li", {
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

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L114-L122` → after: `L400-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L400-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L400-L556) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L114-L122)

```diff
-         }), (0, os.jsx)("h3", {
-           children: "6. Software License and IP Restrictions"
-         }), (0, os.jsxs)("ul", {
-           children: [(0, os.jsx)("li", {
-             children: "License Grant: We grant you a limited, non-exclusive, non-transferable right to download and run the Bloxd game client solely to access and play our Services."
-           }), (0, os.jsx)("li", {
-             children: "What You Can't Do: You may not copy, modify, distribute, or create derivative works of the game client, or attempt to reverse-engineer, decompile, disassemble, hack, bypass security, inject cheats, bots, scripts, or any unauthorized tools. Any such action a … [truncated]
-           }), (0, os.jsx)("li", {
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

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L124-L193` → after: `L558-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L558-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L558-L870) · [Before (L124-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L124-L193)

```diff
-         }), (0, os.jsx)("h3", {
-           children: "7. Virtual Goods and In-Game Purchases"
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsxs)("ul", {
-             children: [(0, os.jsxs)("li", {
-               children: ["Purchases and refunds: Virtual Goods can be purchased within the Services. All purchases are final unless required by law. Refund requests for purchases made on Bloxd.io must be submitted through", " ", (0, os.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
-                 children: "Xsolla Support"
-               }), "; for purchases made in our iOS or Android app, contact the App Store or Google Play."]
-             }), (0, os.jsxs)("li", {
-               children: ["Payment disputes: If you believe a payment was unauthorised or something went wrong with a purchase, contact", " ", (0, os.jsx)("a", {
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

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L195-L203` → after: `L872-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L872-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L872-L941) · [Before (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L195-L203)

```diff
-         }), (0, os.jsx)("h3", {
-           children: "12. Limitation of Liability"
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "No Liability: To the maximum extent permitted by law, we are not liable for any indirect, incidental, special, or consequential damages arising from your use of the Services."
-             }), (0, os.jsx)("li", {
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

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L205-L218` → after: `L943-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L943-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L943-L1329) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L205-L218)

```diff
-         }), (0, os.jsx)("h3", {
-           children: "13. Governing Law and Dispute Resolution"
-         }), (0, os.jsx)("p", {
-           children: (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "Governing Law: These Terms are governed by the laws of England and Wales."
-             }), (0, os.jsx)("li", {
-               children: "Small-Claims Court Option: If you or we seek only money damages up to the small-claims track limit set by the Civil Procedure Rules (currently \xa310,000), you may choose to bring that claim in the County Court small-claims track in England and Wales. Thi … [truncated]
-             }), (0, os.jsx)("li", {
-               children: "Dispute Resolution: Any other disputes arising from these Terms will be resolved through binding arbitration in London, United Kingdom. You waive any right to participate in a class action or jury trial."
-             }), (0, os.jsx)("li", {
-               children: "Equitable Relief for Bloxd: Even though we agree to arbitrate all other non-small claim disputes, only Bloxd LTD (not you) may go to an English or Welsh court for urgent orders - like injunctions or specific-performance - to protect our IP, confidential d … [truncated]
-             }), (0, os.jsx)("li", {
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

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L220-L232` → after: `L1331-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1331-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/148.js#L1331-L1529) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/148.js#L220-L232)

```diff
-           })
-         }), (0, os.jsx)("h3", {
-           children: "14. Severability"
-         }), (0, os.jsx)("p", {
-           children: "If any part of these Terms is found to be unenforceable, the remaining provisions will continue to be in full force and effect."
-         }), (0, os.jsx)("h3", {
-           children: "15. Contact Information"
-         }), (0, os.jsxs)("p", {
-           children: ["If you have any questions about these Terms, please contact us at:", (0, os.jsxs)("ul", {
-             children: [(0, os.jsx)("li", {
-               children: "Email: privacy@bloxd.io"
-             }), (0, os.jsx)("li", {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L22` → after: `L4-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/149.js#L4-L221) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/149.js#L4-L22)

```diff
-   8471: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => Ds
-     });
-     var ks = ts(1778),
-       os = ts(49),
-       Es = ts(100),
-       Ps = ts(1853),
-       Os = ts(389),
-       zs = ts(392),
-       hs = ts(994);
-     const ps = new URL(Os.u[zs.b.PRODUCTION]).origin;
-     var xs = ts(1516);
- 
-     function Ds() {
-       const ss = (0, Ps.z)();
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

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L24-L25` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/149.js#L223-L224) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/149.js#L24-L25)

```diff
-           type: `oauth_authentication_${ss.providerName}`,
-           code: Cs
+           capture: !0,
+           passive: !0
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L29` → after: `L226-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L226-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/149.js#L226-L260) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/149.js#L27-L29)

```diff
-         for (const ss of (os = window.location.origin) === ps ? [os, `https://${hs.b}`] : [os]) {
-           var ks;
-           null === (ks = window.opener) || void 0 === ks || ks.postMessage(ts, ss)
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

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L32-L41` → after: `L467-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L467-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/149.js#L467-L657) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/149.js#L32-L41)

```diff
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, xs.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, xs.jsx)(ks.b, {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150];
+ export const ids = [150, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   8477: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => Ls
+   8537: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L32` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L8) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L8-L32)

```diff
-     var ks = ts(49),
-       os = ts(1853),
-       Es = ts(1325),
-       Ps = ts.n(Es),
-       Os = ts(392),
-       zs = ts(8486),
-       hs = ts(1679),
-       ps = ts(1839),
-       xs = ts(6004),
-       Ds = ts(1766),
-       qs = ts(5070),
-       fs = ts(6006),
-       Hs = ts(2025),
-       Ts = ts(5995),
-       Ms = ts(1343),
-       ws = ts(12),
- ... (9 more removed lines; see GitHub link above)
+     var Yb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L34` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L10) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L34)

```diff
-     function as(ss) {
+     function Vb(bb) {
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L36-L39` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L12-L13) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L36-L39)

```diff
-         pack: Cs,
-         view: ts,
-         favourite: ks,
-         notice: os
+         href: Lb,
+         children: Qb
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L42-L45` → after: `L76-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L76-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L76-L109) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L42-L45)

```diff
-         width: Es,
-         height: Os
-       } = zs.x.thumb, {
-         live: xs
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

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L47-L91` → after: `L111-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L111-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L111-L205) · [Before (L47-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L47-L91)

```diff
-       return (0, Gs.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, Gs.jsxs)("div", {
-           className: "ShaderPackCardTile",
-           children: [(0, Gs.jsxs)(ps.LinkPreserveSearch, {
-             to: (0, ls.S)(Cs.packId),
-             className: "ShaderPackCardLink",
-             children: [xs && (0, Gs.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, zs.B)(As.clientSideServerUrls.s3Url, xs, ts, "thumb"),
-               width: Es,
-               height: Os,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), xs && (0, Gs.jsx)(Vs.e, {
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

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L94` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L208-L222) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L94)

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

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L101-L106` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L228) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L101-L106)

```diff
-         results: Cs,
-         loading: ts,
-         failed: ks,
-         onRetry: os,
-         view: Es,
-         previewView: Os
+         allowsPersonalizedAds: Lb
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L108-L122` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L230-L309) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L108-L122)

```diff
-       const {
-         t: zs
-       } = (0, us.F)(), hs = (0, Fs.k)(), ps = Date.now(), xs = null === Cs ? 0 : "owned" === Cs.kind ? Cs.packs.length : Cs.page.results.length;
-       return (0, Gs.jsxs)("div", {
-         className: Ps()("ShaderPackBrowseResults", {
-           Loading: ts && null !== Cs
-         }),
-         children: [ts && null === Cs && (0, Gs.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, Gs.jsx)(ns.b, {})
-         }), ks && (0, Gs.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [zs("shaderPackListing:loadFailed"), (0, Gs.jsx)(Ds.c, {
-             onClick: os,
-             children: zs("general:tryAgain")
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

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L124-L152` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L311-L583) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L124-L152)

```diff
-         }), "listing" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && xs > 0 && (0, Gs.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Cs.page.results.map((ss => (0, Gs.jsx)(as, {
-             pack: {
-               packId: ss.packId,
-               name: ss.name,
-               live: ss
-             },
-             view: Os,
-             favourite: {
-               isFavourite: hs.isFavourite(ss.packId),
-               onToggle: () => {
-                 hs.toggle(ss.packId)
-               }
-             }
-           }, ss.packId)))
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

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L158` → after: `L589-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L589-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L589-L1018) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L158)

```diff
-       return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, ls.t)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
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

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L160-L161` → after: `L1020-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1020-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1020-L1197) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L160-L161)

```diff
-     var cs = ts(8512);
-     const Ks = 24,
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

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L163-L164` → after: `L1199-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1199-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1199-L1454) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L163-L164)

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

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L170-L180` → after: `L1467-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1467-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1467-L1512) · [Before (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L170-L180)

```diff
-         t: ns
-       } = (0, us.F)(), vs = (0, ps.useNavigatePreserveSearch)(), Vs = (0, os.r)(), {
-         userContext: as,
-         isUserContextUpdating: bs
-       } = (0, Ms.b)(), [Ls, gs] = (0, Fs.j)(), [Us, ys] = (0, Fs.f)(), Ws = (0, ks.useRef)(!1), [is, rs] = (0, xs.m)(), Zs = (0, ls.x)(is), [Qs, Is] = (0, ks.useState)(null !== (ss = Zs.searchQuery) && void 0 !== ss ? ss : ""), Ys = (0, ks.useRef)(null), {
-         searchQuery: ds
-       } = Zs;
-       (0, ks.useEffect)((() => {
-         Is(null !== ds && void 0 !== ds ? ds : ""), Ys.current && (Ys.current.value = null !== ds && void 0 !== ds ? ds : "")
-       }), [ds]);
-       const [es, Ns] = (0, ks.useState)(null), [ms, sC] = (0, ks.useState)(!1), [CC, tC] = (0, ks.useState)(!1), [kC, oC] = (0, ks.useState)(0), EC = (0, ks.useRef)(0), PC = JSON.stringify(Zs), OC = (0, ls.m)();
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

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L182-L187` → after: `L1514-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1514-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1514-L1547) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L182-L187)

```diff
-       function zC() {
-         null !== OC ? (vs(OC), ws.c.set({
-           openEverythingMenuName: Os.l.SETTINGS,
-           openSettingsCategory: "Wf"
-         })) : vs("/")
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

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L189-L197` → after: `L1549-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1549-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1549-L1559) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L189-L197)

```diff
-       function hC(ss) {
-         rs((Cs => {
-           (0, ls.$)(Cs, {
-             ...Zs,
-             pageNumber: 1,
-             ...ss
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

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L199-L393` → after: `L1561-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1561-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1561-L1583) · [Before (L199-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L199-L393)

```diff
-       function pC() {
-         const ss = Qs.trim() || null;
-         hC({
-           searchQuery: ss,
-           ...null !== ss && !Ws.current && (0, ls.o)(Zs) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, Ts.d)(zC), (0, Fs.d)(), (0, ks.useEffect)((() => {
-         if (bs) return;
-         const ss = ++EC.current,
-           Cs = JSON.parse(PC);
-         sC(!0), tC(!1), async function(ss) {
-           if ("mine" === ss.section) return {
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

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L395-L425` → after: `L1585-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1585-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1585-L1639) · [Before (L395-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L395-L425)

```diff
-         }), (!fC || null !== xC) && (0, Gs.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, Gs.jsx)(cs.d, {
-             selected: Ls,
-             onSelect: gs,
-             imageUrl: ss => null === xC ? null : (0, zs.s)(As.clientSideServerUrls.s3Url, xC, ss, "thumb")
-           })
-         }), (0, Gs.jsx)(Bs, {
-           results: es,
-           loading: ms,
-           failed: CC,
-           onRetry: () => {
-             oC((ss => ss + 1))
-           },
-           view: Zs,
-           previewView: Ls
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

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L429-L437` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1643) · [Before (L429-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L429-L437)

```diff
-   },
-   8494: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os
-     });
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(1516);
+     var eb = Qb(8532);
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L441-L442` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1647) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L441-L442)

```diff
-         item: Cs,
-         className: ts
+         section: Lb
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L444-L452` → after: `L1649-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1649-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1649-L1685) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L444-L452)

```diff
-       const {
-         t: ks
-       } = (0, Es.F)();
-       return null === Cs.renderId || Cs.previewsOutdated ? (0, Ps.jsx)("div", {
-         className: os()("ShaderPackPreviewsNotice", ts),
-         children: (0, Ps.jsx)("span", {
-           children: ks(null === Cs.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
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

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L468-L470` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1690) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L468-L470)

```diff
-         selected: Cs,
-         onSelect: ts,
-         imageUrl: ks
+         section: Lb
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L474-L484` → after: `L1783-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1783-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1783-L1970) · [Before (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L474-L484)

```diff
-       } = (0, Ps.F)();
-       return (0, zs.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Es.I.map((ss => {
-           const Es = ks(ss);
-           return (0, zs.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ss === Cs,
-             className: os()("ShaderPackViewOption", {
-               Selected: ss === Cs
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

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L486` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1972) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L486)

```diff
-               ts(ss)
+               (0, mb.v)()
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L488-L498` → after: `L1974-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L1974-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/150.js#L1974-L1978) · [Before (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/150.js#L488-L498)

```diff
-             children: [null !== Es && (0, zs.jsx)("img", {
-               src: Es,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, zs.jsx)("span", {
-               className: "SmallTextBold",
-               children: hs(Os.V[ss])
-             })]
-           }, ss)
-         }))
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, Tb.jsx)(ob, {}), (0, Tb.jsx)(Gb.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, Tb.jsx)(Mb, {})]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L4)

```diff
-   8501: (ss, Cs, ts) => {
+   8532: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L6)

```diff
-       d: () => Ds,
+       WorldCodeAiChatGptNotice: () => Xb,
+       WorldCodeAiDeepSeekNotice: () => wb,
+       WorldCodeAiMistralNotice: () => Fb,
+       c: () => Sb,
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L9` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L12-L13) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L9)

```diff
-       k: () => fs
+       n: () => fb,
+       p: () => rb
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L11-L18` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L15-L22) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L11-L18)

```diff
-     var ks = ts(49),
-       os = ts(8486),
-       Es = ts(1824),
-       Ps = ts(8484),
-       Os = ts(8504),
-       zs = ts(1343);
-     const hs = "shaderPackListingView",
-       ps = "shaderPackListingFilterOpen";
+     var Yb = Qb(1477),
+       Vb = Qb(8537),
+       Hb = Qb(1569);
+     const Sb = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       rb = "https://openai.com/policies/terms-of-use/",
+       fb = "https://openai.com/policies/privacy-policy/",
+       mb = "https://openai.com/enterprise-privacy/",
+       Ab = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L21-L33` → after: `L25-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L25-L36) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L21-L33)

```diff
-       var ss;
-       const [Cs, ts] = (0, Os.e)(hs, os.I[0]);
-       return [null !== (ss = os.I.find((ss => ss === Cs))) && void 0 !== ss ? ss : os.I[0], ts]
-     }
- 
-     function Ds() {
-       (0, ks.useEffect)((() => () => {
-         window.location.pathname.startsWith(Ps.L) || (0, Ps.i)()
-       }), [])
-     }
- 
-     function qs() {
-       return (0, Os.e)(ps, !1)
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

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L38-L113` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L41-L48) · [Before (L38-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L38-L113)

```diff
-         userContext: ss,
-         isUserContextUpdating: Cs
-       } = (0, zs.b)(), [ts, os] = (0, ks.useState)(null), Ps = (0, ks.useRef)(new Set);
- 
-       function Os(ss, Cs) {
-         os((ts => {
-           const ks = new Set(ts);
-           return Cs ? ks.add(ss) : ks.delete(ss), ks
-         }))
-       }
-       return (0, ks.useEffect)((() => {
-         if (Cs) return;
-         let ts = !1;
-         return Es.e.getFavouriteShaderPacks(ss).then((ss => {
-           ts || os(new Set(ss))
-         })).catch((ss => {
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

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L239-L379` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L53-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/151.js#L53-L63) · [Before (L239-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/151.js#L239-L379)

```diff
-         pending: Ps
-       } = ss;
-       if (null === ss.brokenError || Ps && !Ps.error || Es.push({
-           tone: "warning",
-           text: os("shaderPackListing:ownerBroken"),
-           detail: ss.brokenError
-         }), null !== Ps && void 0 !== Ps && Ps.error) Es.push({
-         tone: "warning",
-         text: os(Cs ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, ks.m)(Ps.error) ? null : Ps.error
-       });
-       else if (Ps) {
-         const ss = null === Ps.renderNotBefore ? 0 : Ps.renderNotBefore - ts,
-           ks = String(Math.ceil(ss / 6e4)),
-           Os = os(Cs ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: ks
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [151, 152, 754];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L4-L6)

```diff
-   44604: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       ShaderPackCategory: () => sC
+   8537: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L61` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L8) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L8-L61)

```diff
-     var ks = ts(49),
-       os = ts(1766),
-       Es = ts(1428),
-       Ps = ts(91),
-       Os = ts(8550),
-       zs = ts(955),
-       hs = ts(4548),
-       ps = ts(8592),
-       xs = ts(8579),
-       Ds = ts(4570),
-       qs = ts(8587),
-       fs = ts(4573),
-       Hs = ts(8484),
-       Ts = ts(6876),
-       Ms = ts(4910),
-       ws = ts(6917),
- ... (38 more removed lines; see GitHub link above)
+     var Yb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L65-L71` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L12-L13) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L65-L71)

```diff
-         value: Cs,
-         onChange: ts,
-         busy: ks,
-         presetsDisabled: os,
-         onlyNone: Es,
-         ownPackName: Ps,
-         t: Os
+         href: Lb,
+         children: Qb
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L73-L96` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L15-L23) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L73-L96)

```diff
-       const zs = As.map((ss => {
-         const Cs = ls[ss];
-         return {
-           value: ss,
-           label: (0, vs.jsxs)(vs.Fragment, {
-             children: [(0, vs.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: Os(Cs.title)
-             }), (0, vs.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === ss && null !== Ps ? (0, ws.g)(Os, "shaderPack:customSubtitlePack", {
-                 name: Ps
-               }) : Os(Cs.subtitle)
-             })]
-           }),
-           disabled: ks || Es && "none" !== ss || (0, qs.isShaderPackPreset)(ss) && os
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

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L99-L104` → after: `L26-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L26-L45) · [Before (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L99-L104)

```diff
-     var Gs = ts(8537),
-       as = ts(1853),
-       Fs = ts(1839),
-       Bs = ts(12),
-       bs = ts(1974),
-       cs = ts(100);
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

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L108-L110` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L49-L59) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L108-L110)

```diff
-         gameState: ss
-       } = (0, Bs.j)(["gameState"]);
-       return "landingPage" !== ss && "studio" !== ss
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

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L179-L189` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L65) · [Before (L179-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L179-L189)

```diff
-       } = ss;
-       const hs = function(ss, Cs, ts, ks, os) {
-           const Es = (0, ps.storedPackOutcome)(ss, os);
-           return "none" === Es.kind ? "noCompiler" === Es.reason ? Cs ? "checking" : "noCompiler" : "presetOff" === Es.reason ? (0, ps.shaderPackNeedsCheck)(ss, os) ? us(Cs, ts) : "failedRecheck" : "otherApiVersion" === Es.reason ? "wrongApiVersion" : "failed" : (0, Xs.e)() ? "ha … [truncated]
-         }(ks, os, Es, Ps, Os),
-         Ds = "failed" === hs || "failedRecheck" === hs,
-         qs = Ds || "wrongApiVersion" === hs || "noCompiler" === hs,
-         fs = "ready" === hs || "readyAfterReload" === hs,
-         Hs = fs ? ks.validation.offInStrict : [],
-         Ts = Ds ? (0, xs.d)(ks.validation) : null,
-         Ms = null !== (Cs = null === Ts || void 0 === Ts ? void 0 : Ts.warnings) && void 0 !== Cs ? Cs : fs && null !== (ts = ks.validation.warnings) && void 0 !== ts ? ts : [];
+       } = (0, Yb.F)();
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L191-L504` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L67-L69) · [Before (L191-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L191-L504)

```diff
-         children: [(0, vs.jsxs)("div", {
-           className: Us()("ShaderPackStatus", {
-             Ready: "ready" === hs,
-             Failed: qs
-           }),
-           children: ["ready" === hs && (0, vs.jsx)(Ws.c, {
-             name: "circle-check"
-           }), qs && (0, vs.jsx)(Ws.c, {
-             name: "triangle-exclamation"
-           }), "harnessBuild" === hs ? (0, Xs.d)() : zs(Qs(hs, ks, !0 === (null === Ts || void 0 === Ts ? void 0 : Ts.forWarnings)), {
-             packVersion: String(ks.manifest.apiVersion),
-             version: String(ys.b)
-           })]
-         }), Ts && (0, vs.jsx)(is.c, {
-           diagnostics: Ts.errors,
-           more: ks.validation.moreErrors,
- ... (298 more removed lines; see GitHub link above)
+         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: Sb,
+           children: bb("superBotXd:deepSeekPrivacyPolicy")
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L509-L513` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L74-L75) · [Before (L509-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L509-L513)

```diff
-     function zs(ss) {
-       let {
-         className: Cs,
-         label: ts,
-         diagnostics: os,
+     function Xb() {
+       const {
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L515-L524` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/152.js#L77-L84) · [Before (L515-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/152.js#L515-L524)

```diff
-       } = ss;
-       return 0 === os.length ? null : (0, Es.jsxs)(Es.Fragment, {
-         children: [(0, Es.jsxs)("div", {
-           className: Cs,
-           children: [(0, Es.jsx)(ks.c, {
-             name: "triangle-exclamation"
-           }), " ", Ps(ts)]
-         }), (0, Es.jsx)(Os, {
-           diagnostics: os,
-           t: Ps
+       } = (0, Yb.F)();
+       return (0, Hb.jsxs)(Hb.Fragment, {
+         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+           href: rb,
+           children: bb("aiHelperChatGpt:terms")
+         }), " ", (0, Hb.jsx)(Vb.b, {
+           href: fb,
+           children: bb("aiHelperChatGpt:privacyPolicy")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   36291: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       startHarnessShaderPack: () => xs
+   8543: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/153.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/153.js#L8-L16)

```diff
-     var ks = ts(8486),
-       os = ts(4560),
-       Es = ts(8576),
-       Ps = ts(8550),
-       Os = ts(4557),
-       zs = ts(4537),
-       hs = ts(4579),
-       ps = ts(8579);
-     async function xs(ss, Cs) {
+     var Yb = Qb(1477),
+       Vb = Qb(1569);
+ 
+     function Hb() {
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18-L176` → after: `L13-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L13-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/153.js#L13-L240) · [Before (L18-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/153.js#L18-L176)

```diff
-         stored: ts,
-         info: xs
-       } = await async function(ss, Cs) {
-         const ts = await async function(ss) {
-           const Cs = await fetch(ss);
-           if (!Cs.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${Cs.status}`);
-           const ts = await Cs.json();
-           if (!(0, ks.i)(ts)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
-           return ts
-         }(ss);
-         if (!(0, Os.g)(ts.apiVersion)) throw new Error(`The pack is for shader pack API version ${ts.apiVersion}; this build runs version ${Os.b}`);
-         const zs = {
-             manifest: {
-               apiVersion: ts.apiVersion,
-               name: ts.name,
-               author: ts.author,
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 328];
+ export const ids = [154];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/154.js#L4-L7)

```diff
-   44060: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ds,
-       installListedShaderPack: () => xs
+   8552: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => wb
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L9-L45` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/154.js#L8-L29) · [Before (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/154.js#L9-L45)

```diff
-     var ks = ts(8486),
-       os = ts(4560),
-       Es = ts(1438),
-       Ps = ts(8550),
-       Os = ts(4557),
-       zs = ts(4548),
-       hs = ts(8592),
-       ps = ts(8579);
-     async function xs(ss) {
-       const Cs = await (0, Ps.loadPageShaderPackCompiler)();
-       if (null === Cs) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const ts = await Ds(ss, Cs);
-       return "failed" === ts.kind ? ts : await (0, hs.saveShaderPack)(ts.stored, Cs) ? ((0, zs.h)(), ts) : {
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

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L47-L81` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/154.js#L31-L39) · [Before (L47-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/154.js#L47-L81)

```diff
-       }(ss);
-       if (null === ts) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: Ps,
-         keepCircleShadows: zs
-       } = ts;
-       if (!(0, Os.g)(Ps)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const xs = (0, os.v)(ts.files);
-       if ("string" === typeof xs) return console.error(`A listed shader pack breaks the pack rules: ${xs}`), {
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

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L83-L271` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/154.js#L41) · [Before (L83-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/154.js#L83-L271)

```diff
-       }
-     }
-   },
-   55981: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       followListingUpdates: () => fs
-     });
-     var ks = ts(110),
-       os = ts(12),
-       Es = ts(1824),
-       Ps = ts(1350),
-       Os = ts(8550),
-       zs = ts(4557),
-       hs = ts(4548),
-       ps = ts(44060),
-       xs = ts(8592),
- ... (173 more removed lines; see GitHub link above)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 238, 239];
+ export const ids = [155];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L359` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L4-L359)

```diff
-   36513: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Es
-     });
-     var ks = ts(404),
-       os = ts(36519);
- 
-     function Es(ss, Cs, ts) {
-       const Es = Object.entries(Cs).sort(((ss, Cs) => Cs[1] - ss[1])),
-         Ps = (0, ks.Qb)(ss);
-       Ps.push(ss ? "\n\n" : "\n");
-       for (const [os, fs] of Es) {
-         var Os, zs, hs;
-         const ss = null !== (Os = null === ts || void 0 === ts || null === (zs = ts[os]) || void 0 === zs ? void 0 : zs.icon) && void 0 !== Os ? Os : `${os} Enchantment`;
-         Ps.push({
-           icon: ss,
- ... (340 more removed lines; see GitHub link above)
+   8560: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ob
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L361-L366` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L8-L32) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L361-L366)

```diff
-     var ks = ts(49),
-       os = ts(5742),
-       Es = ts(1428),
-       Ps = ts(4248),
-       Os = ts(1766),
-       zs = ts(1516);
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

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L370` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L36-L39) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L370)

```diff
-         text: Cs
+         pack: Lb,
+         view: Qb,
+         favourite: Yb,
+         notice: Vb
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L373-L402` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L42-L45) · [Before (L373-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L373-L402)

```diff
-         t: ts
-       } = (0, Es.F)(), [ks, hs] = (0, Ps.g)();
-       return (0, zs.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, zs.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Cs
-         }), (0, zs.jsx)(Os.c, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             (0, os.e)(Cs).catch((ss => {
-               console.error("Failed to copy text:", ss)
-             })), hs()
-           },
-           disabled: ks,
-           children: ts(ks ? "general:copied" : "general:copy")
- ... (14 more removed lines; see GitHub link above)
+         width: Hb,
+         height: rb
+       } = fb.w.thumb, {
+         live: Fb
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L404-L416` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L47-L48) · [Before (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L404-L416)

```diff
-       const {
-         requestedGameNameWithVariation: ks,
-         lobbyName: os,
-         shownLobbyName: Es
-       } = (0, fs.g)("connectedGame"), Ps = (0, Ds.e)(ks, os, !1);
-       return qs.featureFlags.canUseInviteLinks && (0, zs.jsx)(xs.c, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: Cs,
-         close: ts,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         globallyUniqueKey: "InviteLinkBox",
-         doGameplayStartStopOnShow: !0,
+       return (0, eb.jsx)("div", {
+         className: "ShaderPackCard",
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L418-L429` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L50-L91) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L418-L429)

```diff
-           className: "InviteLinkBox AnimFadeInScaleUp",
-           children: [(0, zs.jsx)("div", {
-             className: "InviteLinkBoxHeader SmallTextBold",
-             children: "Invite Friends"
-           }), (0, zs.jsxs)("div", {
-             className: "InviteLinkBoxDescription SmallTextLight",
-             children: [(0, zs.jsx)("div", {
-               className: "InviteLinkBoxSubheader SmallTextBold",
-               children: '"Join Lobby Name" Button Info'
-             }), "Game: ", null === Ps ? (0, zs.jsx)(Hs.b, {}) : Ps, (0, zs.jsx)("br", {}), "Lobby Name: ", Es, (0, zs.jsx)("br", {}), (0, zs.jsx)("br", {}), (0, zs.jsx)("br", {}), (0, zs.jsx)("div", {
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
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L431` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L93) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L431)

```diff
-           }), (0, zs.jsx)(Ms, {})]
+           })]
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L435-L442` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L97) · [Before (L435-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L435-L442)

```diff
- 
-     function Ms() {
-       var ss;
-       const Cs = null !== (ss = ws(qs.featureFlags.canUseInviteLinks)) && void 0 !== ss ? ss : "Loading Link...";
-       return qs.featureFlags.canUseInviteLinks && (0, zs.jsx)(hs, {
-         text: Cs
-       })
-     }
+     var pb = Qb(8588);
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L478` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L101-L106) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L478)

```diff
-         className: Cs
+         results: Lb,
+         loading: Qb,
+         failed: Yb,
+         onRetry: Vb,
+         view: Hb,
+         previewView: rb
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L481-L564` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L109-L122) · [Before (L481-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L481-L564)

```diff
-         recording: ts,
-         clipping: ks,
-         seconds: os
-       } = (0, Ps.g)("replayRecorder");
-       return ts || ks ? (0, Os.jsxs)("div", {
-         className: Es()("RecordingIndicator", {
-           RecordingIndicatorClipping: !ts
-         }, Cs),
-         "data-camera-keeper": "",
-         children: [(0, Os.jsx)("span", {
-           className: "RecordingIndicatorDot"
-         }), (0, Os.jsx)("span", {
-           className: "RecordingIndicatorLabel",
-           children: ts ? "REC" : "CLIP"
-         }), ts && (0, Os.jsx)("span", {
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

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L566-L568` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L124-L152) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L566-L568)

```diff
-         }), (0, Es.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: Cs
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

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L580-L607` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L157-L158) · [Before (L580-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L580-L607)

```diff
-     function Es(ss, Cs) {
-       var ts;
-       const [Es, Ps] = (0, ks.useState)(null !== (ts = os.i.getItem(ss)) && void 0 !== ts ? ts : Cs);
-       return [Es, Cs => {
-         os.i.setItem(ss, Cs), Ps(Cs)
-       }]
-     }
-   },
-   36568: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ps,
-       g: () => xs
-     });
-     var ks = ts(10961),
-       os = ts(14),
-       Es = ts(1762),
- ... (12 more removed lines; see GitHub link above)
+     function ob(bb) {
+       return "mine" === bb.section ? "shaderPackListing:noOwnPacks" : (0, gb.w)(bb) ? "general:noResults" : "favourites" === bb.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L609-L629` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L160-L161) · [Before (L609-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L609-L629)

```diff
-   },
-   36558: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       B: () => Ds,
-       C: () => xs,
-       d: () => Ps,
-       e: () => Es,
-       i: () => zs,
-       l: () => qs,
-       n: () => hs,
-       r: () => Os,
-       u: () => fs,
-       y: () => Ts
-     });
-     var ks = ts(36561),
-       os = ts(36535);
- ... (5 more removed lines; see GitHub link above)
+     var jb = Qb(8597);
+     const Ib = 24,
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L631-L633` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L163-L164) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L631-L633)

```diff
-         columns: 4,
-         boardRows: 2,
-         maxRows: 4
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L750-L824` → after: `L168-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L168-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L168-L196) · [Before (L750-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L750-L824)

```diff
-       return !(0, Es.isMobileApp)() || ks.appBridge.supports("photos")
-     }
-     async function hs(ss) {
-       var Cs, ts;
-       if ((0, Es.isMobileApp)()) {
-         const {
-           saved: Cs
-         } = await ks.appBridge.request("photos.save", {
-           data: await (0, os.d)(ss),
-           mimeType: Os.e
-         });
-         return Cs ? "saved" : "denied"
-       }
-       return (0, Es.isIOS)() && null !== (Cs = (ts = navigator).canShare) && void 0 !== Cs && Cs.call(ts, {
-         files: [ss]
-       }) ? ps(ss) : ((0, Ps.c)(ss, ss.name), "saved")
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

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L828-L860` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L199-L205) · [Before (L828-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L828-L860)

```diff
-     function Hs() {
-       (0, Es.e)(), ks.c.set({
-         screenshotMode: !0
-       })
-     }
- 
-     function Ts() {
-       ks.c.set({
-         screenshotMode: !1
-       })
-     }
-     async function Ms() {
-       const ss = performance.now(),
-         Cs = await async function(ss, Cs) {
-           let ts = 0;
-           for (; ts < qs;) {
- ... (17 more removed lines; see GitHub link above)
+       function fL() {
+         const bb = yb.trim() || null;
+         rL({
+           searchQuery: bb,
+           ...null !== bb && !Cb.current && (0, gb.q)(cb) && {
+             withFeatures: [],
+             withoutFeatures: []
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L863-L864` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L230-L231) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L863-L864)

```diff
-             outcome: "refused",
-             blanks: ts
+             kind: "listing",
+             page: Yb
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L866-L893` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L233-L234) · [Before (L866-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L866-L893)

```diff
-         }((async () => {
-           const {
-             width: ss,
-             height: Cs,
-             scale: ts
-           } = function(ss, Cs, ts) {
-             const ks = Math.max(1, ss),
-               os = Math.max(1, Cs),
-               Es = Math.min(Math.max(1, ts), Math.sqrt(xs / (ks * os)));
-             return {
-               width: Math.round(ks * Es),
-               height: Math.round(os * Es),
-               scale: Es
-             }
-           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
-           return (await os.devTools.capturePhoto(ss, Cs, {
- ... (12 more removed lines; see GitHub link above)
+         }(Lb).then((Lb => {
+           YL.current === bb && nb(Lb)
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L895` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L236-L238) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L895)

```diff
-           console.warn("Screenshot mode: couldn't report a blank photo", ss)
+           YL.current === bb && (console.error("Failed to get shader packs", Lb), nb(null), bL(!0))
+         })).finally((() => {
+           YL.current === bb && Rb(!1)
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L897-L912` → after: `L240-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L240-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L240-L427) · [Before (L897-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L897-L912)

```diff
-       }
-       switch (Cs.outcome) {
-         case "saved":
-           return new File([Cs.blob], function(ss) {
-             const Cs = ss => String(ss).padStart(2, "0"),
-               ts = `${ss.getFullYear()}${Cs(ss.getMonth()+1)}${Cs(ss.getDate())}`,
-               ks = `${Cs(ss.getHours())}${Cs(ss.getMinutes())}${Cs(ss.getSeconds())}`;
-             return `bloxd-${ts}-${ks}.${ps.c}`
-           }(new Date), {
-             type: ps.e
-           });
-         case "refused":
-           throw new fs(Cs.blanks);
-         case "failed":
-           throw Cs.error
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

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L915` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L430) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L915)

```diff
-   36535: (ss, Cs, ts) => {
+   8581: (bb, Lb, Qb) => {
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L917-L921` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L432) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L917-L921)

```diff
-       b: () => Os,
-       c: () => Es,
-       f: () => os,
-       j: () => zs,
-       l: () => Ps
+       e: () => rb
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L923-L932` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L434-L437) · [Before (L923-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L923-L932)

```diff
-     var ks = ts(707);
- 
-     function os(ss, Cs) {
-       return !(0, ks.N)(Cs) && !(0, ks.N)(ss) && Cs in ss
-     }
- 
-     function Es(ss, Cs, ts) {
-       var os, Es;
-       return (isNaN(ts) || (0, ks.N)(Cs.currency) || !(0, ks.N)(ss) && Cs.currency in ss && ts <= ss[Cs.currency].amount) && (null === (os = Cs.canBuy) || void 0 === os || os) && !(null !== (Es = Cs.hidden) && void 0 !== Es && Es)
-     }
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L935-L984` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L440-L443) · [Before (L935-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L935-L984)

```diff
-       return ss ? Object.keys(ss).sort(((Cs, ts) => {
-         var ks, os, Es, Ps;
-         const Os = (null !== (ks = null === (os = ss[ts]) || void 0 === os ? void 0 : os.sortPriority) && void 0 !== ks ? ks : 0) - (null !== (Es = null === (Ps = ss[Cs]) || void 0 === Ps ? void 0 : Ps.sortPriority) && void 0 !== Es ? Es : 0);
-         return 0 !== Os ? Os : Cs.localeCompare(ts)
-       })) : []
-     }
-     const Os = 3e3,
-       zs = "openShopOnCategory"
-   },
-   36610: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es
-     });
-     const ks = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
- ... (34 more removed lines; see GitHub link above)
+       let {
+         item: Lb,
+         className: Qb
+       } = bb;
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L986-L988` → after: `L445-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L445-L452) · [Before (L986-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L986-L988)

```diff
-         noaDevTools: ss
-       } = await ts.e(296).then((() => ts(44593)));
-       return ss
+         t: Yb
+       } = (0, Hb.F)();
+       return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
+         className: Vb()("ShaderPackPreviewsNotice", Qb),
+         children: (0, Sb.jsx)("span", {
+           children: Yb(null === Lb.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1034` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L455) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L1034)

```diff
-   36605: (ss, Cs, ts) => {
+   8597: (bb, Lb, Qb) => {
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1036-L1038` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L457) · [Before (L1036-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L1036-L1038)

```diff
-       b: () => os.d,
-       d: () => Es,
-       e: () => hs
+       b: () => mb
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1040-L1041` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L459-L464) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L1040-L1041)

```diff
-     var ks = ts(1902),
-       os = ts(36610);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(8572),
+       Sb = Qb(1477),
+       rb = Qb(8567),
+       fb = Qb(1569);
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1044-L1081` → after: `L467-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L467-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L467-L497) · [Before (L1044-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L1044-L1081)

```diff
-       var Cs;
-       return {
-         ...os.d.store,
-         yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
-       }
-     }
- 
-     function Ps(ss, Cs) {
-       ss instanceof Promise ? ss.then(Cs).catch((ss => {
-         console.error("Couldn't open the preview", ss)
-       })) : Cs(ss)
-     }
-     class Os {
-       constructor(ss) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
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

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1083-L1254` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/155.js#L499) · [Before (L1083-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/155.js#L1083-L1254)

```diff
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ss, Cs;
-         return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
-       }
-       setCosmetic(ss, Cs) {
-         var ts;
-         null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
-       }
-       setNametag(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
-       }
- ... (156 more removed lines; see GitHub link above)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157, 162];
+ export const ids = [156];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L4-L11)

```diff
-   8587: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       SHADER_PACK_PRESETS: () => Os,
-       isShaderPackPreset: () => zs,
-       loadShaderPackPreset: () => hs,
-       toStoredPreset: () => ps,
-       turnOffFailedPreset: () => Ds,
-       withCurrentPreset: () => xs
+   8588: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => wb,
+       f: () => Xb,
+       i: () => Fb,
+       j: () => Gb
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L13-L22` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L11-L36) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L13-L22)

```diff
-     var ks = ts(8542),
-       os = ts(8592),
-       Es = ts(4570),
-       Ps = ts(1022);
-     const Os = ["low", "high", "ultra"];
- 
-     function zs(ss) {
-       return Os.includes(ss)
-     }
-     async function hs(ss) {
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

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L24-L26` → after: `L38-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L38-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L38-L270) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L24-L26)

```diff
-         PRESET_SOURCES: Cs
-       } = await ts.e(233).then((() => ts(36285)));
-       return (0, ks.e)(Cs[ss])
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

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L31-L35` → after: `L349-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L349-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L349-L365) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L31-L35)

```diff
-         ...(0, os.toStoredShaderPack)(ss, Cs),
-         preset: ts
-       }
-     }
-     async function xs(ss, Cs) {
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

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L37-L487` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/156.js#L367-L379) · [Before (L37-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/156.js#L37-L487)

```diff
-       if (!zs(ss.preset)) return ss;
-       let ks;
-       try {
-         ks = ps(await hs(ss.preset), null, ss.preset)
-       } catch (xs) {
-         return console.error(`Failed to load shader pack preset ${ss.preset}`, xs), ss
-       }
-       const Es = null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.failedInGame,
-         Os = void 0 !== Es && (!0 === Es || Es.clientBuild !== (0, Ps.e)());
-       return qs(ss, ks) && !Os ? ss : await (0, os.replaceShaderPack)(ss, ks, Cs) ? ks : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
-     }
-     async function Ds(ss) {
-       var Cs;
-       const ts = await (0, Es.g)(!0);
-       zs(ss.preset) && (null === ts || void 0 === ts ? void 0 : ts.preset) === ss.preset && !0 === (null === (Cs = ts.validation) || void 0 === Cs ? void 0 : Cs.ok) && qs(ts, ss) && await (0, os.replaceShaderPack)(ts, {
-         ...ts,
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 162];
+ export const ids = [157];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   8587: (ss, Cs, ts) => {
+   45173: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => Os,
-       isShaderPackPreset: () => zs,
-       loadShaderPackPreset: () => hs,
-       toStoredPreset: () => ps,
-       turnOffFailedPreset: () => Ds,
-       withCurrentPreset: () => xs
+       ShaderPackCategory: () => YL
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13-L22` → after: `L8-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L8-L108) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L13-L22)

```diff
-     var ks = ts(8542),
-       os = ts(8592),
-       Es = ts(4570),
-       Ps = ts(1022);
-     const Os = ["low", "high", "ultra"];
- 
-     function zs(ss) {
-       return Os.includes(ss)
-     }
-     async function hs(ss) {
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

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L24-L27` → after: `L110-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L110-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L110-L196) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L24-L27)

```diff
-         PRESET_SOURCES: Cs
-       } = await ts.e(233).then((() => ts(36285)));
-       return (0, ks.e)(Cs[ss])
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

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L31-L57` → after: `L631-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L631-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L631-L643) · [Before (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L31-L57)

```diff
-         ...(0, os.toStoredShaderPack)(ss, Cs),
-         preset: ts
-       }
-     }
-     async function xs(ss, Cs) {
-       var ts;
-       if (!zs(ss.preset)) return ss;
-       let ks;
-       try {
-         ks = ps(await hs(ss.preset), null, ss.preset)
-       } catch (xs) {
-         return console.error(`Failed to load shader pack preset ${ss.preset}`, xs), ss
-       }
-       const Es = null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.failedInGame,
-         Os = void 0 !== Es && (!0 === Es || Es.clientBuild !== (0, Ps.e)());
-       return qs(ss, ks) && !Os ? ss : await (0, os.replaceShaderPack)(ss, ks, Cs) ? ks : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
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

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L60-L61` → after: `L646-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L646-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L646-L711) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L60-L61)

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

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L64-L90` → after: `L714-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L714-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L714-L730) · [Before (L64-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L64-L90)

```diff
-       const ts = Object.keys(ss.files);
-       return JSON.stringify(ss.manifest) === JSON.stringify(Cs.manifest) && ts.length === Object.keys(Cs.files).length && ts.every((ts => Object.hasOwn(Cs.files, ts) && ss.files[ts] === Cs.files[ts]))
-     }
-   },
-   8542: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => hs,
-       e: () => ps
-     });
-     var ks = ts(4560),
-       os = ts(4557),
-       Es = ts(5107);
-     const Ps = 33554432,
-       Os = 1024,
-       zs = 65536;
-     async function hs(ss) {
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

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L92-L125` → after: `L732-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L732-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L732-L812) · [Before (L92-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L92-L125)

```diff
-       return xs(ss.map((ss => ({
-         path: (0, Es.m)(ss),
-         read: Cs => async function(ss, Cs) {
-           return ss.size > Cs ? null : new Uint8Array(await ss.arrayBuffer())
-         }(ss, Cs)
-       }))))
-     }
-     async function ps(ss) {
-       return xs(Object.keys(ss).map((Cs => {
-         const ts = (new TextEncoder).encode(ss[Cs]);
-         return {
-           path: Cs,
-           read: async ss => ts.byteLength > ss ? null : ts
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

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L127-L147` → after: `L814-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L814-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L814-L830) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L127-L147)

```diff
-       const hs = function(ss) {
-           let Cs;
-           try {
-             Cs = JSON.parse(ss)
-           } catch (hs) {
-             throw new Es.d("shaderPack:loadManifestNotJson", {
-               error: hs.message
-             }, {
-               cause: hs
-             })
-           }
-           if ("object" !== typeof Cs || null === Cs || Array.isArray(Cs)) throw new Es.d("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: ts,
-             name: ks,
-             author: Ps,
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

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L149-L183` → after: `L832-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L832-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L832-L835) · [Before (L149-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L149-L183)

```diff
-           if (!(0, os.g)(ts)) throw new Es.d("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(ts),
-             version: String(os.b)
-           });
-           if ("string" !== typeof ks || "" === ks.trim()) throw new Es.d("shaderPack:loadNoName");
-           if (void 0 !== Ps && null !== Ps && "string" !== typeof Ps) throw new Es.d("shaderPack:loadAuthorNotString");
-           if (void 0 !== Os && null !== Os && "string" !== typeof Os) throw new Es.d("shaderPack:loadDescriptionNotString");
-           if (void 0 !== zs && "boolean" !== typeof zs) throw new Es.d("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: ts,
-             name: ks,
-             author: "string" === typeof Ps ? Ps : null,
-             description: "string" === typeof Os && "" !== Os.trim() ? Os : null,
-             keepCircleShadows: !0 === zs
-           }
-         }(Ds(Os, Ps.path)),
- ... (19 more removed lines; see GitHub link above)
+         Hb.push({
+           tone: "info",
+           text: rb,
+           detail: null
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L187-L188` → after: `L910-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L910-L914) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L187-L188)

```diff
-         manifest: hs,
-         files: qs
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L193-L371` → after: `L932-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L932-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/157.js#L932-L940) · [Before (L193-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/157.js#L193-L371)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(ss)
-       } catch (ts) {
-         throw new Es.d("shaderPack:loadNotUtf8", {
-           path: Cs
-         }, {
-           cause: ts
-         })
-       }
-     }
-   },
-   8592: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       forgetOwnShaderPack: () => As,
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L4-L6)

```diff
-   8550: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       loadPageShaderPackCompiler: () => TC
+   36569: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       startHarnessShaderPack: () => Fb
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L44` → after: `L8-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L8-L77) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L8-L44)

```diff
-     var ks = {};
-     ts.r(ks), ts.d(ks, {
-       ePs: () => os,
-       JI: () => Es,
-       default: () => Is,
-       NPs: () => Ps,
-       mPs: () => Os,
-       initSync: () => Qs,
-       NO: () => zs,
-       jPs: () => hs,
-       COs: () => ps,
-       tOs: () => xs,
-       hK: () => Ds,
-       kOs: () => qs,
-       EY: () => fs,
-       oOs: () => Hs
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

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L47-L110` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L80-L85) · [Before (L47-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L47-L110)

```diff
-       get features() {
-         const ss = is.rYQR(this.__wbg_ptr);
-         var Cs = Xs(ss[0], ss[1]);
-         return is.mxFn(ss[0], 4 * ss[1], 4), Cs
-       }
-       get hooks() {
-         const ss = is.EiBF(this.__wbg_ptr);
-         var Cs = As(ss[0], ss[1]).slice();
-         return is.mxFn(ss[0], 1 * ss[1], 1), Cs
-       }
-       mapValidationMessage(ss, Cs, ts, ks, os) {
-         let Es, Ps;
-         try {
-           const hs = is.Obyu(this.__wbg_ptr, ss, Cs, ts, ws(ks), ws(os));
-           var Os = hs[0],
-             zs = hs[1];
- ... (48 more removed lines; see GitHub link above)
+       return Fb.runsInMode ? ((0, fb.setHarnessUrlShaderPack)(Qb, Lb), {
+         info: Fb,
+         problem: null
+       }) : {
+         info: Fb,
+         problem: `The shader pack runs nothing in ${Lb} mode`
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L114-L131` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L131-L132) · [Before (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L114-L131)

```diff
-     function Es(ss, Cs, ts, ks, Es, Ps, Os) {
-       const zs = cs(ss, is.Pq7s),
-         hs = rs,
-         ps = cs(Cs, is.Pq7s),
-         xs = rs,
-         Ds = cs(ts, is.Pq7s),
-         qs = rs,
-         fs = bs(ks, is.Pq7s),
-         Hs = rs,
-         Ts = cs(Es, is.Pq7s),
-         Ms = rs,
-         ws = cs(Ps, is.Pq7s),
-         Xs = rs,
-         As = cs(Os, is.Pq7s),
-         Ss = rs,
-         us = is.Z0oX(zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss);
- ... (2 more removed lines; see GitHub link above)
+     function mb(bb, Lb) {
+       return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L133-L184` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L134-L136) · [Before (L133-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L133-L184)

```diff
- 
-     function Ps() {
-       const ss = is.lPS5();
-       var Cs = Xs(ss[0], ss[1]);
-       return is.mxFn(ss[0], 4 * ss[1], 4), Cs
-     }
- 
-     function Os() {
-       const ss = is.jkrk();
-       var Cs = Xs(ss[0], ss[1]);
-       return is.mxFn(ss[0], 4 * ss[1], 4), Cs
-     }
- 
-     function zs() {
-       is.l1Y9()
-     }
- ... (36 more removed lines; see GitHub link above)
+     const Ab = 64,
+       Fb = 512,
+       wb = 18e5;
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L187-L210` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L139-L141) · [Before (L187-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L187-L210)

```diff
-       let Cs, ts;
-       try {
-         const Es = is.M9RC(ss);
-         var ks = Es[0],
-           os = Es[1];
-         if (Es[3]) throw ks = 0, os = 0, Ks(Es[2]);
-         return Cs = ks, ts = os, ns(ks, os)
-       } finally {
-         is.mxFn(Cs, ts, 1)
-       }
-     }
- 
-     function Ds() {
-       return is.Mz7O() >>> 0
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       const Lb = bb,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
+       return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L214-L226` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L145-L150) · [Before (L214-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L214-L226)

```diff
-       let ts, ks;
-       try {
-         const Ps = cs(ss, is.Pq7s),
-           Os = rs,
-           zs = bs(Cs, is.Pq7s),
-           hs = rs,
-           ps = is.HyS6(Ps, Os, zs, hs);
-         var os = ps[0],
-           Es = ps[1];
-         if (ps[3]) throw os = 0, Es = 0, Ks(ps[2]);
-         return ts = os, ks = Es, ns(os, Es)
-       } finally {
-         is.mxFn(ts, ks, 1)
+       return {
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L231-L240` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L157) · [Before (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L231-L240)

```diff
-       let Cs, ts;
-       try {
-         const Es = is.F0UP(ws(ss));
-         var ks = Es[0],
-           os = Es[1];
-         if (Es[3]) throw ks = 0, os = 0, Ks(Es[2]);
-         return Cs = ks, ts = os, ns(ks, os)
-       } finally {
-         is.mxFn(Cs, ts, 1)
-       }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L242-L310` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L159-L160) · [Before (L242-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L242-L310)

```diff
- 
-     function Ts() {
-       return {
-         __proto__: null,
-         DGjf: {
-           __proto__: null,
-           AVTn: function(ss, Cs) {
-             return ws(Error(ns(ss, Cs)))
-           },
-           iq7D: function(ss) {
-             return null === as(ss)
-           },
-           GEW4: function(ss) {
-             return "string" === typeof as(ss)
-           },
-           mnwW: function(ss, Cs) {
- ... (53 more removed lines; see GitHub link above)
+     const ab = "Screenshot generation failed.",
+       lb = "Its screenshots couldn't be generated:";
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L313-L315` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L163-L164) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L313-L315)

```diff
-       Bs === Fs.length && Fs.push(Fs.length + 1);
-       const Cs = Bs;
-       return Bs = Fs[Cs], Fs[Cs] = ss, Cs
+       var Lb;
+       return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L319-L323` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L168) · [Before (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L319-L323)

```diff
-       ss >>>= 0;
-       const ts = us(),
-         ks = [];
-       for (let os = ss; os < ss + 4 * Cs; os += 4) ks.push(Ks(ts.getUint32(os, !0)));
-       return ks
+       return `shaderPacks/${bb}/${Lb}.json`
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L326-L332` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L171-L172) · [Before (L326-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L326-L332)

```diff
-     function As(ss, Cs) {
-       return ss >>>= 0, Gs().subarray(ss / 1, ss / 1 + Cs)
-     }
-     let Ss = null;
- 
-     function us() {
-       return null !== Ss && Ss.buffer === is.memory.buffer || (Ss = new DataView(is.memory.buffer)), Ss
+     function xb(bb, Lb, Qb, Yb) {
+       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L335-L799` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/158.js#L175-L176) · [Before (L335-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/158.js#L335-L799)

```diff
-     function ns(ss, Cs) {
-       return function(ss, Cs) {
-         gs += Cs, gs >= Ls && (Rs = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), Rs.decode(), gs = Cs);
-         return Rs.decode(Gs().subarray(ss, ss + Cs))
-       }(ss >>> 0, Cs)
-     }
-     let vs = null;
-     let ls = null;
-     let Vs = null;
- 
-     function Gs() {
-       return null !== Vs && 0 !== Vs.byteLength || (Vs = new Uint8Array(is.memory.buffer)), Vs
-     }
- ... (449 more removed lines; see GitHub link above)
+     function zb(bb, Lb, Qb, Yb) {
+       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159];
+ export const ids = [159, 335];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   38844: (ss, Cs, ts) => {
+   44689: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L7-L11` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L197-L204) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L7-L11)

```diff
-       e: () => kC,
-       i: () => ds,
-       m: () => CC,
-       p: () => es,
-       s: () => Ns
+       d: () => ib,
+       g: () => kb,
+       h: () => Xb,
+       k: () => Nb,
+       n: () => Gb,
+       o: () => zb,
+       s: () => fb,
+       w: () => Vb
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L13-L32` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L206-L218) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L13-L32)

```diff
-     var ks = ts(2822),
-       os = ts(2843),
-       Es = ts(8556),
-       Ps = ts(6511),
-       Os = ts(2834),
-       zs = ts(2829),
-       hs = ts(38848),
-       ps = ts(38856);
-     const xs = Reflect.apply,
-       Ds = "undefined" === typeof Worker ? void 0 : Worker,
-       qs = Ds?.prototype.postMessage,
-       fs = Ds?.prototype.terminate,
-       Hs = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       Ts = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       Ms = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       ws = function() {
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

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L34-L278` → after: `L220-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L220-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L220-L231) · [Before (L34-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L34-L278)

```diff
-       }();
-     let Xs = !1;
- 
-     function As() {
-       return ws && !Xs
-     }
-     class Ss {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (As()) try {
-           this.worker = ns(), xs(Hs, this.worker, ["error", () => {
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

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L281-L348` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L234-L236) · [Before (L281-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L281-L348)

```diff
-       try {
-         (0, zs.Y)(ss.cancel())
-       } catch {}
-     }
-     const cs = ".zst.bin",
-       Ks = 1e3;
-     let Rs = null;
- 
-     function Ls(ss) {
-       return Rs ??= function() {
-         const ss = new Map,
-           Cs = "bloxd_wasm_webgpu:5634151,bloxd_wasm_webgl:5870844,bloxd_wasm_webgl1:5090481,bloxd_wasm_workers:218803,bloxd_wasm_models:479395,bloxd_wasm_client:3814004";
-         for (const ts of Cs?.split(",") ?? []) {
-           const [Cs = "", ks] = ts.split(":"), os = Number(ks);
-           Number.isInteger(os) && os > 0 && ss.set(Cs, os)
-         }
- ... (52 more removed lines; see GitHub link above)
+       const Lb = bb,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
+       return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L353-L355` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L241-L245) · [Before (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L353-L355)

```diff
-         __proto__: null,
-         module: ss,
-         path: Cs
+         apiVersion: Lb.apiVersion,
+         name: bb.name,
+         author: bb.ownerName,
+         description: bb.description || null,
+         keepCircleShadows: !0 === Lb.keepCircleShadows
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L358-L382` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L248-L249) · [Before (L358-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L358-L382)

```diff
- 
-     function ys(ss, Cs, ts) {
-       return void 0 === Ls(ss.name) ? (0, zs.I)(ss.url(), Cs, ts) : (0, zs.I)(ss.url(), Cs, {
-         ...ts,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, ps.h)(ss.url()), ts.onDownloaded?.()
-         }
-       })
-     }
-     async function Ws(ss, Cs, ts, ks) {
-       if (!Fs || !As()) return null;
-       const os = ss.url(),
-         Es = `${os.href}${cs}`;
-       try {
-         return await (0, zs.jb)(Es, ((ss, os, Ps) => Bs(Es, Cs, ss, os, Ps, ts, ks)))
- ... (9 more removed lines; see GitHub link above)
+     const Tb = "Bloxdhub",
+       kb = "https://bloxdhub.com/shaders";
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L385-L396` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L252-L255) · [Before (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L385-L396)

```diff
-       const Cs = Cs => ss.filter((ss => Zs.get(ss)?.state === Cs)).length,
-         ts = Cs("compiled");
-       return ts > 0 && ts === ss.length ? "compiled" : ts + Cs("compiling") > 0 ? "compiling" : "none"
-     }
- 
-     function ds() {
-       return Is ?? Ys([...Zs.keys()])
-     }
- 
-     function es(ss, Cs, ts) {
-       return null === is ? is = sC(ss, Cs, ts?.memoryMaximumBytes) : ss !== is.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${is.build.name} started loading, which this thread keeps`) : Cs.name !== is.workers.name && console.warn(`Bloxd wasm: ${Cs.name} was as … [truncated]
-     }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+     }
+     const ab = "Screenshot generation failed.",
+       lb = "Its screenshots couldn't be generated:";
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L399-L401` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L258-L259) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L399-L401)

```diff
-       return null === is ? (0, os.j)((ss => {
-         ss(!1)
-       })) : ((0, ks._)() && (is = sC(is.build, is.workers, ss ?? is.memoryMaximumBytes)), is.loaded)
+       var Lb;
+       return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L405-L674` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/159.js#L263-L271) · [Before (L405-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/159.js#L405-L674)

```diff
-       if (null !== is) return (0, os.h)([]);
-       const ts = ss.filter((ss => !Zs.has(ss.name))).map((ss => {
-         const ts = new AbortController,
-           ks = {
-             compiled: ys(ss, (0, Es.d)(ss.name), {
-               priority: Cs,
-               kC: ts.signal,
-               onDownloaded: () => {
-                 ks.downloaded = !0
-               },
-               retries: {
-                 onRetry: () => {
-                   ks.downloaded = !1, null !== is && ts.abort()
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 240, 241];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   36315: (ss, Cs, ts) => {
+   36807: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L25` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L6) · [Before (L6-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L6-L25)

```diff
-       b: () => Os,
-       d: () => Ps
-     });
-     var ks = ts(870),
-       os = ts(758),
-       Es = ts(36321);
- 
-     function Ps() {
-       var ss, Cs, ts;
-       return null !== (ss = (0, ks.h)(null !== (Cs = null === (ts = (0, os.n)()) || void 0 === ts ? void 0 : ts.renderer) && void 0 !== Cs ? Cs : null, (0, os.k)())) && void 0 !== ss ? ss : "unknown"
-     }
- 
-     function Os(ss, Cs, ts, ks, os) {
-       const Ps = null === Cs ? "untimed" : `${Math.round(Cs)} ms`;
-       return `frames stalled, ${ts}, gpu ${(0,Es.c)(os)}, blocking ${Ps}, drawn ${Math.round(ss)} ms apart, timers ${ks.timers}, timer gap ${Math.round(ks.longestGapMs)} ms`
-     }
- ... (4 more removed lines; see GitHub link above)
+       c: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L27-L39` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L8-L9) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L27-L39)

```diff
-     var ks = ts(11156),
-       os = ts(8403),
-       Es = ts(39182);
-     const Ps = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       Os = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
-         socket: "socket_closed"
-       };
+     var Yb = Qb(445),
+       Vb = Qb(36812);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L41-L53` → after: `L11-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L11-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L11-L49) · [Before (L41-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L41-L53)

```diff
-     function zs(ss, Cs) {
-       if (ss instanceof os.d) return {
-         at: Ps[Cs],
-         code: 0
-       };
-       const ts = (0, ks.i)(ss),
-         zs = "number" === typeof ts ? ts : 0;
-       return null !== (0, Es.c)(zs).name ? {
-         at: "refused",
-         code: zs
-       } : {
-         at: Os[Cs],
-         code: zs
+     function Hb(bb, Lb, Qb) {
+       const Hb = Object.entries(Lb).sort(((bb, Lb) => Lb[1] - bb[1])),
+         Sb = (0, Yb.Ab)(bb);
+       Sb.push(bb ? "\n\n" : "\n");
+       for (const [Vb, Gb] of Hb) {
+         var rb, fb, mb;
+         const bb = null !== (rb = null === Qb || void 0 === Qb || null === (fb = Qb[Vb]) || void 0 === fb ? void 0 : fb.icon) && void 0 !== rb ? rb : `${Vb} Enchantment`;
+         Sb.push({
+           icon: bb,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), Sb.push({
+           str: `${Vb} ${null!==(mb=(0,Yb.R)(Gb))&&void 0!==mb?mb:Gb}\n`
+         })
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L57` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L54) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L57)

```diff
-   11156: (ss, Cs, ts) => {
+   36817: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L59-L60` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L56-L58) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L59-L60)

```diff
-       c: () => Es,
-       f: () => zs,
+       A: () => Fb,
+       b: () => mb,
+       e: () => ab,
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L63-L65` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L62-L64) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L63-L65)

```diff
-       o: () => xs,
-       s: () => qs,
-       v: () => Ds
+       q: () => Ab,
+       t: () => wb,
+       w: () => Tb
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L67-L68` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L66-L70) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L67-L68)

```diff
-     var ks = ts(831),
-       os = ts(6071);
+     var Yb = Qb(430),
+       Vb = Qb(745),
+       Hb = Qb(445),
+       Sb = Qb(3517),
+       rb = Qb(36807);
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L70-L71` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L72-L79) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L70-L71)

```diff
-     function Es(ss) {
-       return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
+     function fb(bb, Lb) {
+       var Qb;
+       let {
+         player: Yb,
+         chestOrCreative: Vb
+       } = bb;
+       var Hb;
+       return Lb < Yb.length ? null !== (Hb = Yb[Lb]) && void 0 !== Hb ? Hb : null : null !== (Qb = Vb[Lb - Yb.length]) && void 0 !== Qb ? Qb : null
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L75` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L83-L84) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L75)

```diff
-       return "object" === typeof ss && null !== ss ? ss.code : void 0
+       var Lb;
+       return null !== (Lb = bb.amount) && void 0 !== Lb ? Lb : 0
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L80` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L88) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L80)

```diff
-       return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
+       return 0 === bb.button || void 0 === bb.button
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L84-L85` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L91-L92) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L84-L85)

```diff
-     function ps() {
-       return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function Fb(bb) {
+       return !!bb.shiftKey
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L90` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L103-L104) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L90)

```diff
-       return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
+       const Yb = null === (Qb = bb[Lb]) || void 0 === Qb ? void 0 : Qb.displayName;
+       return (0, Vb.I)(Yb) ? "string" !== typeof Lb ? "" : (!Xb.has(Lb) && Xb.size < Gb && (Xb.add(Lb), console.warn(`No item called "${Lb}", so its hover shows the name as given`)), Lb) : Yb
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L93-L94` → after: `L107-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L107-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L107-L324) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L93-L94)

```diff
-     function Ds(ss) {
-       return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function kb(bb, Lb, Qb) {
+       var fb, mb, Ab, Fb, wb, Xb, Gb, kb, ib, ab, lb, Nb, sb, xb;
+       const zb = bb.attributes,
+         Pb = null !== (fb = null === (mb = Lb[bb.name]) || void 0 === mb ? void 0 : mb.rootName) && void 0 !== fb ? fb : bb.name,
+         gb = null !== (Ab = null !== (Fb = zb.customDisplayName) && void 0 !== Fb ? Fb : null === (wb = Lb[bb.name]) || void 0 === wb ? void 0 : wb.displayName) && void 0 !== Ab ? Ab : Tb(Lb, Pb);
+       let Jb = gb;
+       const eb = null === (Xb = zb.customAttributes) || void 0 === Xb ? void 0 : Xb.enchantmentTier;
+       eb && (Jb = (0, Hb.Ab)(gb, {
+         colour: Hb.tb[eb]
+       }));
+       const Kb = null !== (Gb = null !== (kb = null !== (ib = function(bb, Lb) {
+         var Qb;
+         if (void 0 === bb || null !== (Qb = Lb.customAttributes) && void 0 !== Qb && Qb.author) return bb;
+         const Vb = (0, Yb.lc)(bb);
+         return Vb.every((bb => "string" === typeof bb)) ? bb : Vb.map((bb => "string" === typeof bb ? bb : {
+           icon: bb.icon,
+ ... (202 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L96-L100` → after: `L326-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L326-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L326-L339) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L96-L100)

```diff
-     const qs = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+ 
+     function ib(bb, Lb, Qb, Yb) {
+       const Vb = fb(bb, Qb),
+         Hb = fb(bb, Yb);
+       if (!Vb) return !1;
+       const Sb = Lb[Vb.name].armourReduction,
+         rb = Lb[Hb.name].armourReduction;
+       if (rb === Sb) {
+         var mb, Ab, Fb, wb;
+         const bb = null !== (mb = null === (Ab = Vb.attributes.customAttributes) || void 0 === Ab ? void 0 : Ab.enchantmentTier) && void 0 !== mb ? mb : "Tier 0",
+           Lb = null !== (Fb = null === (wb = Hb.attributes.customAttributes) || void 0 === wb ? void 0 : wb.enchantmentTier) && void 0 !== Fb ? Fb : "Tier 0";
+         return parseInt(bb.replace("Tier ", "")) >= parseInt(Lb.replace("Tier ", ""))
+       }
+       return Sb > rb
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L102-L103` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L341) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L102-L103)

```diff
-   },
-   36321: (ss, Cs, ts) => {
+ 
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L105` → after: `L343-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L343-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L343-L352) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L105)

```diff
-       return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
+       let Lb;
+       if ("number" === typeof bb) {
+         const Qb = document.querySelector(`[data-inven-idx="${bb}"]`);
+         if (!Qb) return null;
+         Lb = Qb.getBoundingClientRect()
+       } else Lb = bb.getBoundingClientRect();
+       return {
+         x: Lb.left + Lb.width / 2,
+         y: Lb.top + Lb.height / 2
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L111` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L355) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L111)

```diff
-   39182: (ss, Cs, ts) => {
+   36664: (bb, Lb, Qb) => {
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L115-L116` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L358-L359) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L115-L116)

```diff
-       d: () => Ps,
-       e: () => os
+       e: () => Xb,
+       h: () => Gb
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L118` → after: `L361-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L361-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L361-L369) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L118)

```diff
-     var ks = ts(831);
+     var Yb = Qb(73),
+       Vb = Qb(36673),
+       Hb = Qb(1664),
+       Sb = Qb(6106),
+       rb = Qb(3764),
+       fb = Qb(111),
+       mb = Qb(2476),
+       Ab = Qb(1821),
+       Fb = Qb(1569);
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L121-L125` → after: `L372-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L372-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L372-L405) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L121-L125)

```diff
-       const Cs = ss.endsWith(ks.l);
-       return {
-         text: (Cs ? ss.slice(0, -ks.l.length) : ss) || null,
-         dropsCache: Cs
-       }
+       let {
+         show: Lb,
+         onClose: Qb
+       } = bb;
+       const {
+         requestedGameNameWithVariation: Yb,
+         lobbyName: Vb,
+         shownLobbyName: Hb
+       } = (0, mb.g)("connectedGame"), wb = (0, rb.c)(Yb, Vb, !1);
+       return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Sb.d, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: Lb,
+         close: Qb,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+         globallyUniqueKey: "InviteLinkBox",
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L129-L131` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L408-L413) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L129-L131)

```diff
-     function Ps(ss, Cs) {
-       const ts = zs(ss);
-       return null !== ts.name && "" === ks.b[ts.name].text && null !== Cs ? Cs : ts.reason
+     function Xb() {
+       var bb;
+       const Lb = null !== (bb = Gb(fb.featureFlags.canUseInviteLinks)) && void 0 !== bb ? bb : "Loading Link...";
+       return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Vb.c, {
+         text: Lb
+       })
```
