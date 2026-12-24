# Changed — Bundle Modifications Report (Part 018 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `18 / 84` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L282-L293) · [Before (L894-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L894-L959)

```diff
-     function fG(VV) {
-       let {
-         request: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, fV.D)(), {
-         userContext: iV
-       } = (0, eV.e)(), {
-         gift: wV,
-         preview: tV
-       } = GV, {
-         isTouchScreen: qV
-       } = (0, KV.l)(["isTouchScreen"]), AV = function(VV) {
-         var GV;
-         const FV = rV.i.find((GV => GV.id === VV));
- ... (50 more removed lines; see GitHub link above)
+       function mu() {
+         const ii = bi.current;
+         "fly" === Ji.current ? (0, Zi.h)(Ui) : "show" === Ji.current && null !== ii && performance.now() - ii >= Ni && Wu()
+       }
+       const lu = (0, ei.useRef)(mu);
+       lu.current = mu;
+       const Gu = (0, ei.useRef)(Wu);
+       Gu.current = Wu, (0, ei.useEffect)((() => {
+         const ii = document.activeElement;
+         ii instanceof HTMLElement && !ii.matches("input, textarea, [contenteditable]") && ii.blur();
+         const ui = ii => {
+           (yi.has(ii.key) || "Tab" === ii.key) && (ii.preventDefault(), ii.stopImmediatePropagation(), yi.has(ii.key) && !ii.repeat && lu.current())
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L295-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L295-L312) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L961-L964)

```diff
-       (0, gV.e)("paused"), (0, kV.useEffect)((() => {
-         const VV = setTimeout((() => {
-           zV(!0)
-         }), lG);
+         return window.addEventListener("keydown", ui, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", ui, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [Iu, vu] = (0, ei.useState)(!1);
+       (0, ei.useEffect)((() => {
+         let ii = !0;
+         const ui = () => {
+             ii && vu(!0)
+           },
+           Ui = setTimeout(ui, fi),
+           ei = Mi.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L314) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L966)

```diff
-           clearTimeout(VV)
+           ii = !1, clearTimeout(Ui)
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L317-L335) · [Before (L969-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L969-L1004)

```diff
-         const VV = (0, iG.e)(),
-           FV = fG.canvas.current,
-           kV = FV && !VV ? new QV(FV, {
-             wrap: AV,
-             tier: TV,
-             phone: qV
-           }) : null,
-           iV = () => {
-             null === kV || void 0 === kV || kV.resize()
-           };
-         window.addEventListener("resize", iV),
-           function(VV) {
-             for (const GV of ["wobble", "pop", "sparkle", "sting"]) BV.soundManager.preload(UV(GV, VV))
-           }(TV), EV("arrive");
-         const lV = new uV({
-           box: fG.box.current,
- ... (20 more removed lines; see GitHub link above)
+         Iu && Ci && Qi((ii => "load" === ii ? "show" : ii))
+       }), [Iu, Ci]), (0, ei.useEffect)((() => {
+         if ("show" === Xi) {
+           bi.current = performance.now();
+           const ii = [setTimeout((() => {
+             Ti(wi.sting, .7)
+           }), Ki), setTimeout((() => {
+             Ti("exp_collect", .4)
+           }), oi), setTimeout((() => {
+             gi(!0)
+           }), xi), setTimeout((() => {
+             Li && Ti("harp_pling", .35)
+           }), Fi), setTimeout((() => {
+             uu && Gu.current()
+           }), Vi), setTimeout((() => {
+             Qi("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1019-L1035` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L338-L347) · [Before (L1019-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1019-L1035)

```diff
-       }), [WV]);
-       const KG = () => {
-           (0, OV.e)(GV)
-         },
-         yG = () => {
-           var VV;
-           tV || (0, yV.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${DV}:${JV}`
-           }), null === (VV = hV.current) || void 0 === VV || VV.skip()
-         },
-         IG = HV || NV,
-         dG = "arrive" === JV || "wait" === JV || "charge" === JV,
-         XG = "charge" === JV || "reveal" === JV || "card" === JV || "wait" === JV && IG,
-         MG = {
-           "--gift-tier": SV[TV]
- ... (1 more removed lines; see GitHub link above)
+         if ("exit" === Xi) {
+           const ii = setTimeout((() => {
+             (0, Zi.h)(Ui)
+           }), ri ? 0 : Hi);
+           return () => {
+             clearTimeout(ii)
+           }
+         }
+       }), [Xi, wi, Li, Ui, ri, uu]);
+       const Su = Ui.amount + Ui.bonus;
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1037-L1038` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L349-L350) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1037-L1038)

```diff
-         className: "GiftOpeningScreen",
-         close: "done" === JV ? KG : XG ? yG : () => {},
+         className: "GemsBoughtScreen",
+         close: mu,
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L353) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L357-L369) · [Before (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1044-L1046)

```diff
-           className: lV()("GiftOpening", `GiftOpeningTier${TV}`, `GiftOpeningPhase_${JV}`),
-           style: MG,
-           ref: fG.shake,
+           className: Wi()("GemsBought", `GemsBought_${Xi}`, `GemsBought_tier${Ui.tier}`, {
+             GemsBoughtBig: wi.big,
+             GemsBoughtOwnWallet: eu
+           }),
+           style: {
+             "--reachScale": wi.reach,
+             "--stampFrom": wi.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Ri("gemsBought:label", {
+             amount: Su.toLocaleString()
+           }),
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L371-L374) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, YV.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: ii => {
+               ii.target === ii.currentTarget && iu(!0)
+             }
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L376) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L378-L398) · [Before (L1054-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: fG.beam
-             }), (0, YV.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: fG.character,
-               children: [(0, YV.jsx)(jV.b, {
-                 ref: bV,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: dG ? null : IV.e.store.yaw,
-                 onReady: () => {
-                   var VV, GV;
-                   null === (VV = bV.current) || void 0 === VV || VV.resetCamera(), null === (GV = bV.current) || void 0 === GV || GV.setAllCosmetics(CV.cosmetics)
-                 },
-                 onDrawn: () => {
-                   nV(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), wi.big && (0, Yi.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: ai.slice(0, wi.shards).map(((ii, ui) => {
+                 let [Ui, ei] = ii;
+                 return (0, Yi.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Ui}deg`,
+                     "--reach": ei,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L400-L407) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: fG.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Yi.jsx)("img", {
+                 ref: Mi,
+                 className: "GemsBoughtPile",
+                 src: Bi,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L409-L410) · [Before (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1098-L1105)

```diff
-           }), (0, YV.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: fG.canvas
-           }), (0, YV.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: fG.flash
-           }), dG && (0, YV.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Yi.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L412-L432) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: FV("giftOpening:sentYou", {
-                 name: wV.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Ri("gemsBought:title")
+             }), (0, Yi.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Yi.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Yi.jsx)(vi.k, {}), (0, Yi.jsx)("span", {
+                 children: Ui.amount.toLocaleString()
+               })]
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Ri("gemsBought:superGems")
+             }), Li && (0, Yi.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Yi.jsx)(Si.c, {
+                 track: Ui.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L440-L447) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1112)

```diff
-               gift: wV
+               flight: si,
+               count: wi.walletGems,
+               total: Su,
+               endAfterMs: eu ? Ei : void 0,
+               takeHeld: () => (0, Zi.I)(Ui),
+               onDone: () => {
+                 eu ? Qi("exit") : (0, Zi.h)(Ui)
+               }
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L449) · [Before (L1114-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1114-L1120)

```diff
-           }), "wait" === JV && IG && (0, YV.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: FV("giftOpening:tapToOpen")
-           }), (0, YV.jsx)(cV, {
-             gift: wV,
-             shown: "card" === JV || "done" === JV
-           }), "done" !== JV && (0, YV.jsx)("button", {
+           }), (0, Yi.jsx)("button", {
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L451) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1124-L1142` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L453-L454) · [Before (L1124-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1124-L1142)

```diff
-             "aria-label": FV("giftOpening:tapToOpen"),
-             onClick: () => {
-               var VV;
-               ("wait" !== JV || IG) && (null === (VV = hV.current) || void 0 === VV || VV.tap())
-             }
-           }), XG && (0, YV.jsxs)(XV.e, {
-             className: "GiftOpeningSkip",
-             onClick: yG,
-             children: [FV("giftOpening:skip"), " ", (0, YV.jsx)(MV.e, {
-               name: "arrow-right"
-             })]
-           }), "done" === JV && (0, YV.jsx)(aV, {
-             gift: wV,
-             preview: tV,
-             analyticsValue: DV,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Ri("gemsBought:tapToContinue"),
+             onClick: mu
```

#### 35. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1148` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L460) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1148)

```diff
-   38965: (VV, GV, FV) => {
+   39004: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1153-L1164` → after: `L465-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L465-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L465-L476) · [Before (L1153-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1153-L1164)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+       Gi = Ui(31),
+       Ii = Ui(22),
+       vi = Ui(39015),
+       Si = Ui(39018),
+       Pi = Ui(39022),
+       Di = Ui(39034),
+       Zi = Ui(39041);
```

#### 37. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1174-L1175` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L486-L487) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1174-L1175)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
-           src: [...(0, kV.v)(VV).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
+           src: [...(0, ei.n)(ii).src],
```

#### 38. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1180-L1181` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L492-L493) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1180-L1181)

```diff
-         const VV = this._howl.play(lV.d);
-         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
+         const ii = this._howl.play(Wi.b);
+         (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
```

#### 39. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1197` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L509) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1197)

```diff
-             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
+             const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
```

#### 40. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1199` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L511) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1199)

```diff
-             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
+             return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
```

#### 41. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1211` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L523) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1211)

```diff
-         (0, lV.g)(this._howl, (() => {
+         (0, Wi.f)(this._howl, (() => {
```

#### 42. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1221` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L533) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
```

#### 43. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1230-L1231` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L542-L543) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1230-L1231)

```diff
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
```

#### 44. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1235` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L547) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1235)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
```

#### 45. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1241` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L553) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1241)

```diff
-           uG: () => kV !== this.idlePreloadGeneration,
+           YU: () => ei !== this.idlePreloadGeneration,
```

#### 46. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1256` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L568) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1256)

```diff
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
```

#### 47. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1263-L1264` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L575-L576) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1263-L1264)

```diff
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
```

#### 48. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1268` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L580) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1268)

```diff
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 49. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1271` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L583) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/278.js#L1271)

```diff
-         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [277, 279];
+ export const ids = [279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L1336` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L4-L1336)

```diff
-   42040: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       openTeamRace: () => qG,
-       showTeamRaceResult: () => AG
-     });
-     FV(4759), FV(39460), FV(39469);
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(1565),
-       KV = FV(1863),
-       yV = FV(5167),
-       IV = FV(38965),
-       dV = FV(38945),
-       XV = FV(4634),
-       MV = FV(4170),
- ... (1317 more removed lines; see GitHub link above)
+   39004: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1341-L1352` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L9-L20) · [Before (L1341-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1341-L1352)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+       Gi = Ui(31),
+       Ii = Ui(22),
+       vi = Ui(39015),
+       Si = Ui(39018),
+       Pi = Ui(39022),
+       Di = Ui(39034),
+       Zi = Ui(39041);
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1362-L1363` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L30-L31) · [Before (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1362-L1363)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
-           src: [...(0, kV.v)(VV).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
+           src: [...(0, ei.n)(ii).src],
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1368-L1369` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L36-L37) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1368-L1369)

```diff
-         const VV = this._howl.play(lV.d);
-         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
+         const ii = this._howl.play(Wi.b);
+         (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1385` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L53) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1385)

```diff
-             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
+             const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1387` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L55) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1387)

```diff
-             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
+             return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1399` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L67) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1399)

```diff
-         (0, lV.g)(this._howl, (() => {
+         (0, Wi.f)(this._howl, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1409` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L77) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1409)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1418-L1419` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L86-L87) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1418-L1419)

```diff
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1423` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L91) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1423)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1429` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L97) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1429)

```diff
-           uG: () => kV !== this.idlePreloadGeneration,
+           YU: () => ei !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1444` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L112) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1444)

```diff
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1451-L1452` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L119-L120) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1451-L1452)

```diff
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1456` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L124) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1456)

```diff
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1459` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L127) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/279.js#L1459)

```diff
-         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L4-L27) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   39009: function(VV) {
-     var GV;
-     "undefined" !== typeof self && self, GV = function() {
-       return function(VV) {
-         var GV = {};
+   42105: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       GiftOpening: () => Gu
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(22),
+       Gi = Ui(1970),
+       Ii = Ui(4785),
+       vi = Ui(7291),
+       Si = Ui(1939),
+       Pi = Ui(1845),
+       Di = Ui(4469),
+       Zi = Ui(4776),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L29-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L29-L97) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L10-L158)

```diff
-         function FV(kV) {
-           if (GV[kV]) return GV[kV].exports;
-           var iV = GV[kV] = {
-             i: kV,
-             l: !1,
-             exports: {}
-           };
-           return VV[kV].call(iV.exports, iV, iV.exports, FV), iV.l = !0, iV.exports
-         }
-         return FV.m = VV, FV.c = GV, FV.d = function(VV, GV, kV) {
-           FV.o(VV, GV) || Object.defineProperty(VV, GV, {
-             configurable: !1,
-             enumerable: !0,
-             get: kV
-           })
-         }, FV.n = function(VV) {
- ... (133 more removed lines; see GitHub link above)
+     function si(ii) {
+       let {
+         wrap: ui,
+         className: Ui,
+         rootRef: ei,
+         bodyRef: Ri,
+         lidRef: mi,
+         seamRef: li
+       } = ii;
+       const Gi = di[ui];
+       return (0, Yi.jsxs)("div", {
+         className: Wi()("GiftBox", `GiftBoxWrap_${ui}`, Ui),
+         ref: ei,
+         children: [(0, Yi.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Yi.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L160-L188` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L99-L110) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L160-L188)

```diff
-         function KV(VV) {
-           var GV = fV.locate(VV);
-           if (!GV) return null;
-           for (var FV = 0, kV = GV; FV < kV.length; FV++) {
-             var KV = kV[FV],
-               yV = lV.extract(VV, KV),
-               IV = iV.decode(yV.matrix);
-             if (IV) return {
-               binaryData: IV.bytes,
-               data: IV.text,
-               chunks: IV.chunks,
-               version: IV.version,
-               location: {
-                 topRightCorner: yV.mappingFunction(KV.dimension, 0),
-                 topLeftCorner: yV.mappingFunction(0, 0),
-                 bottomRightCorner: yV.mappingFunction(KV.dimension, KV.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function qi(ii, ui) {
+       const [Ui] = ui.cosmeticPacks;
+       return void 0 !== Ui ? (0, Ti.k)(Ui) : ui.superDays > 0 ? ii("paymentHistory:superRankDays", {
+         count: ui.superDays
+       }) : ui.hyperDays > 0 ? ii("paymentHistory:hyperRankDays", {
+         count: ui.hyperDays
+       }) : void 0 !== ui.seasonPassLevel ? ii("paymentHistory:seasonPassLevel", {
+         level: ui.seasonPassLevel
+       }) : ii("paymentHistory:premiumCurrency", {
+         count: ui.premiumCurrency
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L190-L209` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L112-L121) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L190-L209)

```diff
-         function IV(VV, GV, FV, iV) {
-           void 0 === iV && (iV = {});
-           var lV = yV;
-           Object.keys(lV || {}).forEach((function(VV) {
-             lV[VV] = iV[VV] || lV[VV]
-           }));
-           var fV = "attemptBoth" === lV.inversionAttempts || "invertFirst" === lV.inversionAttempts,
-             IV = "onlyInvert" === lV.inversionAttempts || "invertFirst" === lV.inversionAttempts,
-             dV = kV.binarize(VV, GV, FV, fV),
-             XV = dV.binarized,
-             MV = dV.inverted,
-             LV = KV(IV ? MV : XV);
-           return LV || "attemptBoth" !== lV.inversionAttempts && "invertFirst" !== lV.inversionAttempts || (LV = KV(IV ? XV : MV)), LV
-         }
-         IV.default = IV, GV.default = IV
-       }, function(VV, GV, FV) {
- ... (4 more removed lines; see GitHub link above)
+     function gi(ii) {
+       var ui, Ui;
+       const {
+         t: ei
+       } = (0, mi.H)(), Ri = (0, ti.g)(null !== (ui = ii.message) && void 0 !== ui ? ui : "");
+       return null === Ri ? null : ei(Ri.key, {
+         name: ii.recipientName,
+         tier: null !== (Ui = ii.tierLabel) && void 0 !== Ui ? Ui : ""
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L211-L278` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L123-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L123-L146) · [Before (L211-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L211-L278)

```diff
-         function iV(VV, GV, FV) {
-           return VV < GV ? GV : VV > FV ? FV : VV
-         }
-         var lV = function() {
-           function VV(VV, GV) {
-             this.width = VV, this.data = new Uint8ClampedArray(VV * GV)
-           }
-           return VV.prototype.get = function(VV, GV) {
-             return this.data[GV * this.width + VV]
-           }, VV.prototype.set = function(VV, GV, FV) {
-             this.data[GV * this.width + VV] = FV
-           }, VV
-         }();
-         GV.binarize = function(VV, GV, FV, fV) {
-           if (VV.length !== GV * FV * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var KV = new lV(GV, FV), yV = 0; yV < GV; yV++)
- ... (52 more removed lines; see GitHub link above)
+     function ri(ii) {
+       let {
+         gift: ui,
+         shown: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, mi.H)(), Ri = gi(ui);
+       return (0, Yi.jsxs)("div", {
+         className: Wi()("GiftOpeningCard", {
+           GiftOpeningCardShown: Ui
+         }),
+         children: [(0, Yi.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: qi(ei, ui.items)
+         }), null !== Ri && (0, Yi.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L280-L283` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L148-L157) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L280-L283)

```diff
-         function KV(VV, GV) {
-           for (var FV = VV ^ GV, kV = 0; FV;) kV++, FV &= FV - 1;
-           return kV
-         }
+     function ki(ii) {
+       let {
+         gift: ui
+       } = ii;
+       const Ui = gi(ui);
+       return null === Ui ? null : (0, Yi.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Ui}"`
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L285-L497` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L159-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L159-L217) · [Before (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L285-L497)

```diff
-         function yV(VV, GV) {
-           return GV << 1 | VV
-         }
-         var IV = [{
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
- ... (197 more removed lines; see GitHub link above)
+     function ji(ii) {
+       let {
+         gift: ui,
+         preview: Ui,
+         analyticsValue: ei,
+         onReplay: Ri,
+         onClose: Wi
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)(), {
+         gameState: vi
+       } = (0, li.j)(["gameState"]), Di = !Ui && ui.items.cosmeticPacks.length > 0 && !(0, li.e)(vi);
+       return (0, Yi.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Ui && (0, Yi.jsxs)(Si.e, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L499-L527` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L219-L221) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L499-L527)

```diff
-         function XV(VV, GV, FV) {
-           for (var iV = dV[FV.dataMask], lV = VV.height, fV = function(VV) {
-               var GV = 17 + 4 * VV.versionNumber,
-                 FV = kV.BitMatrix.createEmpty(GV, GV);
-               FV.setRegion(0, 0, 9, 9, !0), FV.setRegion(GV - 8, 0, 8, 9, !0), FV.setRegion(0, GV - 8, 9, 8, !0);
-               for (var iV = 0, lV = VV.alignmentPatternCenters; iV < lV.length; iV++)
-                 for (var fV = lV[iV], KV = 0, yV = VV.alignmentPatternCenters; KV < yV.length; KV++) {
-                   var IV = yV[KV];
-                   6 === fV && 6 === IV || 6 === fV && IV === GV - 7 || fV === GV - 7 && 6 === IV || FV.setRegion(fV - 2, IV - 2, 5, 5, !0)
-                 }
-               return FV.setRegion(6, 9, 1, GV - 17, !0), FV.setRegion(9, 6, GV - 17, 1, !0), VV.versionNumber > 6 && (FV.setRegion(GV - 11, 0, 3, 6, !0), FV.setRegion(0, GV - 11, 6, 3, !0)), FV
-             }(GV), KV = [], IV = 0, XV = 0, MV = !0, LV = lV - 1; LV > 0; LV -= 2) {
-             6 === LV && LV--;
-             for (var jV = 0; jV < lV; jV++)
-               for (var RV = MV ? lV - 1 - jV : jV, eV = 0; eV < 2; eV++) {
-                 var gV = LV - eV;
- ... (13 more removed lines; see GitHub link above)
+     function fi(ii, ui) {
+       return "sting" === ii ? Vi[ui] : Hi[ii]
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L8438` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L223-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L223-L256) · [Before (L529-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L529-L8438)

```diff
-         function MV(VV) {
-           var GV = function(VV) {
-             var GV = VV.height,
-               FV = Math.floor((GV - 17) / 4);
-             if (FV <= 6) return fV.VERSIONS[FV - 1];
-             for (var kV = 0, iV = 5; iV >= 0; iV--)
-               for (var lV = GV - 9; lV >= GV - 11; lV--) kV = yV(VV.get(lV, iV), kV);
-             var IV = 0;
-             for (lV = 5; lV >= 0; lV--)
-               for (iV = GV - 9; iV >= GV - 11; iV--) IV = yV(VV.get(lV, iV), IV);
-             for (var dV, XV = 1 / 0, MV = 0, LV = fV.VERSIONS; MV < LV.length; MV++) {
-               var jV = LV[MV];
-               if (jV.infoBits === kV || jV.infoBits === IV) return jV;
-               var RV = KV(kV, jV.infoBits);
-               RV < XV && (dV = jV, XV = RV), (RV = KV(IV, jV.infoBits)) < XV && (dV = jV, XV = RV)
-             }
- ... (7894 more removed lines; see GitHub link above)
+     function Ni(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         ni.soundManager.play(fi(ii, ui), Ei[ii]).rate(Math.pow(2, 2 * Ui / 12))
+       } catch (ei) {
+         console.warn("[gift-opening] a sound failed to play", ei)
+       }
+     }
+     const yi = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Ki {
+       constructor(ii, ui) {
+         this.parts = ii, this.options = ui, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(ii) {
+         this.phase = ii, this.options.onPhase(ii)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8440-L8479` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L258-L262) · [Before (L8440-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L8440-L8479)

```diff
-           infoBits: 70749,
-           versionNumber: 17,
-           alignmentPatternCenters: [6, 30, 54, 78],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 107
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 108
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8481-L8520` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L264-L266) · [Before (L8481-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L8481-L8520)

```diff
-           infoBits: 76311,
-           versionNumber: 18,
-           alignmentPatternCenters: [6, 30, 56, 82],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 5,
-               dataCodewordsPerBlock: 120
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 121
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 9,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8522-L8640` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L268-L269) · [Before (L8522-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L8522-L8640)

```diff
-           infoBits: 79154,
-           versionNumber: 19,
-           alignmentPatternCenters: [6, 30, 58, 86],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 3,
-               dataCodewordsPerBlock: 113
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 114
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 3,
- ... (103 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8642-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L271-L293) · [Before (L8642-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L8642-L9003)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (346 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Ui, {
+           duration: ui ? 200 : ii.arriveMs,
+           fill: "none"
+         }), this.at(ui ? 200 : ii.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L295-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L295-L300) · [Before (L9005-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L302-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L302-L370) · [Before (L9046-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Ni("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: ii,
+           tier: ui,
+           fx: Ui
+         } = this.options;
+         this.setPhase("charge");
+         const ei = ii.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L372-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L372-L407) · [Before (L9084-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Ri,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: Ii,
+           y: vi
+         } = this.boxCentre();
+         null === Ui || void 0 === Ui || Ui.charge(Ii, vi, ii.chargeMs), this.at(Ri, (() => {
+           this.burst(Ri)
+         }))
+       }
+       boxCentre() {
+         const ii = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L409-L410) · [Before (L9125-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L412-L415) · [Before (L9166-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Wi);
+         for (const Ii of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Ii, [{
+           opacity: 1
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L417-L418) · [Before (L9207-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L420-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L420-L513) · [Before (L9248-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Wi);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L515-L517) · [Before (L9289-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L519-L526) · [Before (L9330-L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: yi
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L528-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L528-L598) · [Before (L9371-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Ni("sting", ui), null === Ui || void 0 === Ui || Ui.linger(this.boxCentre().x, ii.buttonsAt - ii.revealAt + 1500, ii.rain)
+       }
+       skip() {
+         var ii;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ii = this.options.fx) || void 0 === ii || ii.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const ii of this.animations) ii.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L600-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L600-L611) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9418-L9509)

```diff
-         function iV(VV, GV, FV, kV) {
-           var iV = VV.x - GV.x + FV.x - kV.x,
-             lV = VV.y - GV.y + FV.y - kV.y;
-           if (0 === iV && 0 === lV) return {
-             a11: GV.x - VV.x,
-             a12: GV.y - VV.y,
-             a13: 0,
-             a21: FV.x - GV.x,
-             a22: FV.y - GV.y,
-             a23: 0,
-             a31: VV.x,
-             a32: VV.y,
-             a33: 1
-           };
-           var fV = GV.x - FV.x,
-             KV = kV.x - FV.x,
- ... (76 more removed lines; see GitHub link above)
+     function xi(ii) {
+       const ui = Fi[ii];
+       return {
+         ...ui,
+         burstAt: ui.chargeMs + ui.hitStopMs
+       }
+     }
+     const ai = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L613-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L613-L621) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9511-L9515)

```diff
-         function iV(VV) {
-           return VV.reduce((function(VV, GV) {
-             return VV + GV
-           }))
-         }
+     function Ai(ii, ui, Ui) {
+       const ei = document.createElement("canvas"),
+         Ri = Math.ceil(ii * ui);
+       ei.width = Ri, ei.height = Ri;
+       const Wi = ei.getContext("2d");
+       return Wi && Ui(Wi, Ri), {
+         image: ei
+       }
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L623-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L623-L627) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9517-L9538)

```diff
-         function lV(VV, GV, FV, iV) {
-           var lV, fV, KV, yV, IV = [{
-               x: Math.floor(VV.x),
-               y: Math.floor(VV.y)
-             }],
-             dV = Math.abs(GV.y - VV.y) > Math.abs(GV.x - VV.x);
-           dV ? (lV = Math.floor(VV.y), fV = Math.floor(VV.x), KV = Math.floor(GV.y), yV = Math.floor(GV.x)) : (lV = Math.floor(VV.x), fV = Math.floor(VV.y), KV = Math.floor(GV.x), yV = Math.floor(GV.y));
-           for (var XV = Math.abs(KV - lV), MV = Math.abs(yV - fV), LV = Math.floor(-XV / 2), jV = lV < KV ? 1 : -1, RV = fV < yV ? 1 : -1, eV = !0, gV = lV, YV = fV; gV !== KV + jV; gV += jV) {
-             var wV = dV ? YV : gV,
-               oV = dV ? gV : YV;
-             if (FV.get(wV, oV) !== eV && (eV = !eV, IV.push({
-                 x: wV,
-                 y: oV
-               }), IV.length === iV + 1)) break;
-             if ((LV += MV) > 0) {
-               if (YV === yV) break;
- ... (6 more removed lines; see GitHub link above)
+     function Mi(ii, ui) {
+       return Ai(16, ui, ((ui, Ui) => {
+         ui.fillStyle = ii, ui.fillRect(.3 * Ui, 0, .4 * Ui, Ui)
+       }))
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L629-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L629-L633) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9540-L9550)

```diff
-         function fV(VV, GV, FV, kV) {
-           var iV, fV = GV.y - VV.y,
-             KV = GV.x - VV.x,
-             yV = lV(VV, GV, FV, Math.ceil(kV / 2)),
-             IV = lV(VV, {
-               x: VV.x - KV,
-               y: VV.y - fV
-             }, FV, Math.ceil(kV / 2)),
-             dV = yV.shift() + IV.shift() - 1;
-           return (iV = IV.concat(dV)).concat.apply(iV, yV)
-         }
+     function bi(ii, ui, Ui) {
+       return Ai(14, Ui, ((Ui, ei) => {
+         Ui.fillStyle = ui, Ui.fillRect(0, 0, ei, ei), Ui.fillStyle = ii, Ui.fillRect(0, 0, ei, .35 * ei)
+       }))
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L635-L642) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9552-L9560)

```diff
-         function KV(VV, GV) {
-           var FV = iV(VV) / iV(GV),
-             kV = 0;
-           return GV.forEach((function(GV, iV) {
-             kV += Math.pow(VV[iV] - GV * FV, 2)
-           })), {
-             averageSize: FV,
-             error: kV
-           }
+     function Ji(ii, ui) {
+       return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ui, ((ui, Ui) => {
+         const ei = Ui / 2;
+         ui.fillStyle = ii, ui.beginPath();
+         for (let ii = 0; ii < 10; ii++) {
+           const Ui = ii % 2 === 0 ? ei : .45 * ei,
+             Ri = -Math.PI / 2 + ii * Math.PI / 5;
+           ui.lineTo(ei + Math.cos(Ri) * Ui, ei + Math.sin(Ri) * Ui)
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L648-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L648-L697) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9563-L9591)

```diff
-         function yV(VV, GV, FV) {
-           try {
-             var kV = fV(VV, {
-                 x: -1,
-                 y: VV.y
-               }, FV, GV.length),
-               iV = fV(VV, {
-                 x: VV.x,
-                 y: -1
-               }, FV, GV.length),
-               lV = fV(VV, {
-                 x: Math.max(0, VV.x - VV.y) - 1,
-                 y: Math.max(0, VV.y - VV.x) - 1
-               }, FV, GV.length),
-               yV = fV(VV, {
-                 x: Math.min(FV.width, VV.x + VV.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function wi(ii, ui) {
+       return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ui, ((ui, Ui) => {
+         const ei = ui.createRadialGradient(Ui / 2, Ui / 2, 0, Ui / 2, Ui / 2, Ui / 2);
+         ei.addColorStop(0, "rgba(255,255,255,1)"), ei.addColorStop(.25, ii), ei.addColorStop(1, "rgba(0,0,0,0)"), ui.fillStyle = ei, ui.fillRect(0, 0, Ui, Ui)
+       }))
+     }
+     const Bi = {
+       classic: ii => [Mi("#e63946", ii), Mi("#ffffff", ii), Mi("#ffd166", ii), Mi("#2a9d8f", ii), Ji("#ffd166", ii, 14)],
+       blocks: ii => [bi("#6abe30", "#8a5a33", ii), bi("#8a5a33", "#6d4426", ii), bi("#9da3a6", "#7b8083", ii), bi("#7ff3f0", "#3fb7c0", ii)],
+       sweater: ii => [wi("#ffffff", ii, 18), wi("#dff3ff", ii, 12), Ji("#ffffff", ii, 12)],
+       festive: ii => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ui => function(ii, ui) {
+         return Ai(26, ui, ((ui, Ui) => {
+           ui.font = `${Math.round(.8*Ui)}px sans-serif`, ui.textAlign = "center", ui.textBaseline = "middle", ui.fillText(ii, Ui / 2, Ui / 2 + .05 * Ui)
+         }))
+       }(ui, ii)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L699-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L699-L758) · [Before (L9593-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9593-L9598)

```diff
-         function IV(VV, GV) {
-           for (var FV = Math.round(GV.x); VV.get(FV, Math.round(GV.y));) FV--;
-           for (var kV = Math.round(GV.x); VV.get(kV, Math.round(GV.y));) kV++;
-           for (var iV = (FV + kV) / 2, lV = Math.round(GV.y); VV.get(Math.round(iV), lV);) lV--;
-           for (var fV = Math.round(GV.y); VV.get(Math.round(iV), fV);) fV++;
-           return {
+     function Ci(ii) {
+       let [ui, Ui] = ii;
+       return ui + Math.random() * (Ui - ui)
+     }
+ 
+     function iu(ii) {
+       return ii[Math.floor(Math.random() * ii.length)]
+     }
+     class uu {
+       constructor(ii, ui) {
+         var Ui, ei, Ri;
+         this.canvas = ii, this.options = ui, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const ui = Math.min(ii - this.lastAt, 50);
+           this.lastAt = ii, this.spawnLingering(ui), this.step(ui), this.draw();
+           const Ui = ii < this.embersUntil || ii < this.rainUntil;
+           this.frame = this.particles.length > 0 || Ui ? requestAnimationFrame(this.xS) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L760-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L760-L881) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9600)

```diff
-             y: (lV + fV) / 2
+             y: ui,
+             fromX: ii + Math.cos(ei) * Ri,
+             fromY: ui + Math.sin(ei) * Ri,
+             size: Ci([.5, 1]),
+             lifeMs: Ui * Ci([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(ii, ui, Ui, ei) {
+         const Ri = Li[this.options.wrap];
+         for (let Wi = 0; Wi < this.count(Ui); Wi++) {
+           const Ui = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Wi = Ci(Ri.speed);
+           this.add({
+             sprite: iu(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L894-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L894-L928) · [Before (L9604-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9604-L9634)

```diff
-         function dV(VV, GV, FV, lV, KV) {
-           var IV, dV, XV;
-           try {
-             IV = function(VV, GV, FV, lV) {
-               var KV = (iV(fV(VV, FV, lV, 5)) / 7 + iV(fV(VV, GV, lV, 5)) / 7 + iV(fV(FV, VV, lV, 5)) / 7 + iV(fV(GV, VV, lV, 5)) / 7) / 4;
-               if (KV < 1) throw new Error("Invalid module size");
-               var yV = Math.round(kV(VV, GV) / KV),
-                 IV = Math.round(kV(VV, FV) / KV),
-                 dV = Math.floor((yV + IV) / 2) + 7;
-               switch (dV % 4) {
-                 case 0:
-                   dV++;
-                   break;
-                 case 2:
-                   dV--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function Gu(ii) {
+       let {
+         request: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, mi.H)(), {
+         userContext: Ri
+       } = (0, Qi.d)(), {
+         gift: di,
+         preview: ti
+       } = ui, {
+         isTouchScreen: Ti
+       } = (0, li.j)(["isTouchScreen"]), qi = function(ii) {
+         var ui;
+         const Ui = ci.f.find((ui => ui.id === ii));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L930-L934) · [Before (L9636-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9636-L9657)

```diff
-             gV = GV.map((function(GV) {
-               var FV = (GV.top.startX + GV.top.endX + GV.bottom.startX + GV.bottom.endX) / 4,
-                 lV = (GV.top.y + GV.bottom.y + 1) / 2;
-               if (VV.get(Math.floor(FV), Math.floor(lV))) {
-                 var fV = [GV.top.endX - GV.top.startX, GV.bottom.endX - GV.bottom.startX, GV.bottom.y - GV.top.y + 1];
-                 return iV(fV), {
-                   x: FV,
-                   y: lV,
-                   score: yV({
-                     x: Math.floor(FV),
-                     y: Math.floor(lV)
-                   }, [1, 1, 1], VV) + kV({
-                     x: FV,
-                     y: lV
-                   }, eV)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             li = new Set;
+           for (const Gi of (0, Wu.d)(Ui)) {
+             const [ii, ui] = Gi.split("|");
+             li.has(ii) || (li.add(ii), mi[ii] = ui)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L936-L937) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9659-L9660)

```diff
-             alignmentPattern: jV >= 15 && gV.length ? gV[0] : eV,
-             dimension: dV
+             cosmetics: mi,
+             badge: ei
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9663-L9758` → after: `L968-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L968-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L968-L1127) · [Before (L9663-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9663-L9758)

```diff
-         GV.locate = function(VV) {
-           for (var GV = [], FV = [], lV = [], fV = [], KV = function(kV) {
-               for (var KV = 0, yV = !1, IV = [0, 0, 0, 0, 0], dV = function(GV) {
-                   var lV = VV.get(GV, kV);
-                   if (lV === yV) KV++;
-                   else {
-                     IV = [IV[1], IV[2], IV[3], IV[4], KV], KV = 1, yV = lV;
-                     var dV = iV(IV) / 7,
-                       XV = Math.abs(IV[0] - dV) < dV && Math.abs(IV[1] - dV) < dV && Math.abs(IV[2] - 3 * dV) < 3 * dV && Math.abs(IV[3] - dV) < dV && Math.abs(IV[4] - dV) < dV && !lV,
-                       MV = iV(IV.slice(-3)) / 3,
-                       LV = Math.abs(IV[2] - MV) < MV && Math.abs(IV[3] - MV) < MV && Math.abs(IV[4] - MV) < MV && lV;
-                     if (XV) {
-                       var jV = GV - IV[3] - IV[4],
-                         RV = jV - IV[2],
-                         eV = {
-                           startX: RV,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, ei.useEffect)((() => {
+         const ii = (0, mu.e)(),
+           Ui = Gu.canvas.current,
+           ei = Ui && !ii ? new uu(Ui, {
+             wrap: qi,
+             tier: gi,
+             phone: Ti
+           }) : null,
+           Ri = () => {
+             null === ei || void 0 === ei || ei.resize()
+           };
+         window.addEventListener("resize", Ri),
+           function(ii) {
+             for (const ui of ["wobble", "pop", "sparkle", "sting"]) ni.soundManager.preload(fi(ui, ii))
+           }(gi), yi("arrive");
+         const Wi = new Ki({
+ ... (144 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9760-L9788` → after: `L1129-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1129-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1129-L1140) · [Before (L9760-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9760-L9788)

```diff
-           })).filter((function(VV) {
-             return !!VV
-           })).sort((function(VV, GV) {
-             return VV.score - GV.score
-           }));
-           if (0 === MV.length) return null;
-           var LV = function(VV, GV, FV) {
-               var iV, lV, fV, KV, yV, IV, dV, XV = kV(VV, GV),
-                 MV = kV(GV, FV),
-                 LV = kV(VV, FV);
-               return MV >= XV && MV >= LV ? (yV = (iV = [GV, VV, FV])[0], IV = iV[1], dV = iV[2]) : LV >= MV && LV >= XV ? (yV = (lV = [VV, GV, FV])[0], IV = lV[1], dV = lV[2]) : (yV = (fV = [VV, FV, GV])[0], IV = fV[1], dV = fV[2]), (dV.x - IV.x) * (yV.y - IV.y) - (dV.y - IV.y)  … [truncated]
-                 bottomLeft: yV,
-                 topLeft: IV,
-                 topRight: dV
-               }
-             }(MV[0].points[0], MV[0].points[1], MV[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }), Du && (0, Yi.jsxs)(Si.f, {
+             className: "GiftOpeningSkip",
+             onClick: vu,
+             children: [Ui("giftOpening:skip"), " ", (0, Yi.jsx)(Pi.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === Ni && (0, Yi.jsx)(ji, {
+             gift: di,
+             preview: ti,
+             analyticsValue: Hi,
+             onReplay: () => {
+               Ai(Fi + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9790-L9797` → after: `L1142-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1142-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1142-L1247) · [Before (L9790-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9790-L9797)

```diff
-             dimension: gV.dimension,
-             topLeft: {
-               x: RV.x,
-               y: RV.y
-             },
-             topRight: {
-               x: jV.x,
-               y: jV.y
+             onClose: Iu
+           })]
+         })
+       })
+     }
+   },
+   39004: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       soundManager: () => zi,
+       soundVolumes: () => Xi
+     });
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+ ... (90 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9799-L9822` → after: `L1249-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1249-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1249-L1258) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9799-L9822)

```diff
-           });
-           var wV = IV(VV, jV),
-             oV = IV(VV, RV),
-             OV = IV(VV, eV),
-             tV = dV(VV, lV, wV, oV, OV);
-           return tV && YV.push({
-             alignmentPattern: {
-               x: tV.alignmentPattern.x,
-               y: tV.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: OV.x,
-               y: OV.y
-             },
-             topLeft: {
-               x: oV.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(ii, ui) {
+         const Ui = ii[ui];
+         if (Ui) return Ui;
+         const Ri = this.makeSound(ii, ui);
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
+           var Wi;
+           ii[mi] || this.makeSound(ii, mi)
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9824-L9825` → after: `L1260-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1260-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1260-L1273) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/280.js#L9824-L9825)

```diff
-       }]).default
-     }, VV.exports = GV()
+         return Ri
+       }
+       makeSound(ii, ui) {
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
+         return ii[ui] = Ui, Ui
+       }
+       freeSoundsAfterGame() {
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [281];
+ export const ids = [279, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39091: (VV, GV, FV) => {
+   42136: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       coreDevTools: () => iV,
-       devTools: () => lV
+       openTeamRace: () => hu,
+       showTeamRaceResult: () => gu
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9` → after: `L9-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L9-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L9-L1352) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L9)

```diff
-     var kV = FV(1695);
+     Ui(4977), Ui(39497), Ui(39499);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(1470),
+       li = Ui(1803),
+       Gi = Ui(5434),
+       Ii = Ui(39004),
+       vi = Ui(38983),
+       Si = Ui(4864),
+       Pi = Ui(4359),
+       Di = Ui(1845),
+       Zi = Ui(3235),
+       Xi = Ui(1939),
+       Qi = Ui(1397),
+       zi = (Ui(5557), Ui(2696)),
+ ... (1328 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L23` → after: `L1354-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1354-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L1354-L1358) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L11-L23)

```diff
-       tools: FV(39098).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L27-L50` → after: `L1409-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1409-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L1409-L1461) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/281.js#L27-L50)

```diff
-         this.host = iV
-       }
-       setHost(VV) {
-         this.host = null !== VV && void 0 !== VV ? VV : iV
-       }
-       supports(VV) {
-         return this.host.tools.has(VV)
-       }
-       downloadScene(VV, GV) {
-         return this.host.downloadScene(VV, GV)
-       }
-       setAmbientLightIntensity(VV) {
-         return this.host.setAmbientLightIntensity(VV)
-       }
-       capturePhoto(VV, GV, FV) {
-         return this.host.capturePhoto(VV, GV, FV)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
+           for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
+         }))
+       }
+       play(ii, ui) {
+         const Ui = this.loadSound(this.stereoSounds, ii).play();
+         return Ui.setRelativeVolume(ui), Ui
+       }
+       preload(ii) {
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
+         for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
+       }
+       preloadAtIdle(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
+         const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/282.js#L4-L9825) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/282.js#L4-L56)

```diff
-   39098: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     const kV = new Set(["chunkBorders"])
-   },
-   39091: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       coreDevTools: () => iV,
-       devTools: () => lV
-     });
-     var kV = FV(1695);
-     const iV = {
-       tools: FV(39098).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39050: function(ii) {
+     var ui;
+     "undefined" !== typeof self && self, ui = function() {
+       return function(ii) {
+         var ui = {};
+ 
+         function Ui(ei) {
+           if (ui[ei]) return ui[ei].exports;
+           var Ri = ui[ei] = {
+             i: ei,
+             l: !1,
+             exports: {}
+           };
+           return ii[ei].call(Ri.exports, Ri, Ri.exports, Ui), Ri.l = !0, Ri.exports
+         }
+         return Ui.m = ii, Ui.c = ui, Ui.d = function(ii, ui, ei) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   39106: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => CV
+   39134: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       coreDevTools: () => Ri,
+       devTools: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L9-L22) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L8-L51)

```diff
-     var kV = FV(76),
-       iV = FV(39127),
-       lV = FV(21),
-       fV = FV(1565),
-       KV = FV(4713),
-       yV = FV(7270),
-       IV = FV(1981),
-       dV = FV(2984),
-       XV = FV(1988),
-       MV = FV(4260),
-       LV = FV(1979),
-       jV = FV(1683),
-       RV = FV(2351),
-       eV = FV(2991),
-       gV = FV(3024),
-       YV = FV(1472),
- ... (28 more removed lines; see GitHub link above)
+     var ei = Ui(1609);
+     const Ri = {
+       tools: Ui(39140).e,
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

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L24-L27) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L53-L65)

```diff
-       try {
-         iV = await VV(tV.c, {
-           code: FV,
-           trafficCode: kV
-         })
-       } catch (fV) {
-         return fV instanceof wV.e && 435 === fV.httpCode && fV.errorMessageForUser === tV.f ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", fV), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Wi = new class {
+       constructor() {
+         this.host = Ri
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L29-L30) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L67-L198)

```diff
-       const lV = function(VV) {
-         if ("object" !== typeof VV || null === VV) return null;
-         const GV = VV;
-         if (!0 === GV.ok) {
-           if ("number" !== typeof GV.gems || "number" !== typeof GV.balance) return null;
-           const VV = {
-             ok: !0,
-             gems: GV.gems,
-             balance: GV.balance
-           };
-           return !0 === GV.alreadyRedeemed ? {
-             ...VV,
-             alreadyRedeemed: !0
-           } : VV
-         }
-         if (!1 !== GV.ok || "string" !== typeof GV.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(ii) {
+         this.host = null !== ii && void 0 !== ii ? ii : Ri
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L32-L33) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L200-L298)

```diff
-       const GG = SV && (0, aV.jsx)("div", {
-           className: ("notYetRedeemable" === SV.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, pV.b)(tV, SV)
-         }),
-         FG = (0, aV.jsx)(eV.c, {
-           disabled: WV,
-           onClick: () => {
-             PV(null), ZV({
-               kind: "enter"
-             })
-           },
-           children: tV("giftCardRedeem:changeCode")
-         });
-       if ("done" === rV.kind) return (0, aV.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, aV.jsx)(IV.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(ii) {
+         return this.host.tools.has(ii)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L35-L36) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L300-L397)

```diff
-       const kG = null !== bV && bV !== HV,
-         iG = () => {
-           kG && (PV(null), ZV({
-             kind: "confirm"
-           }))
-         };
-       return (0, aV.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, aV.jsx)(jV.d, {
-           children: tV("giftCardRedeem:title")
-         }), (0, aV.jsx)(RV.c, {
-           className: "GiftCardRedeemInput",
-           domRef: NV,
-           defaultValue: EV,
-           placeholderText: tV("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(ii, ui) {
+         return this.host.downloadScene(ii, ui)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L38-L50) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/283.js#L399-L446)

```diff
-     }
- 
-     function KV(VV) {
-       return "invalid" === VV.reason || "notYetRedeemable" === VV.reason
-     }
-   },
-   39111: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       c: () => kV,
-       f: () => lV,
-       i: () => KV,
-       l: () => fV
-     });
-     const kV = "/index/gift-cards/redeem",
-       iV = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(ii) {
+         return this.host.setAmbientLightIntensity(ii)
+       }
+       capturePhoto(ii, ui, Ui) {
+         return this.host.capturePhoto(ii, ui, Ui)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, ei.eb)((() => {
+       Wi.setHost(Ri)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [283, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L807` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L4-L807)

```diff
-   42711: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => tG
-     });
-     FV(42713);
-     var kV = FV(2152),
-       iV = FV(1565),
-       lV = FV(7336),
-       fV = FV(6141),
-       KV = FV(2043),
-       yV = FV(39359),
-       IV = FV(1649),
-       dV = (FV(5045), FV(76)),
-       XV = FV(1414),
-       MV = FV.n(XV),
-       LV = FV(5056),
- ... (788 more removed lines; see GitHub link above)
+   39140: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L811-L824` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L8) · [Before (L811-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L811-L824)

```diff
-     var kV = FV(1444);
- 
-     function iV(VV) {
-       let {
-         title: GV
-       } = VV;
-       return (0, kV.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, kV.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: GV
-         })
-       })
-     }
+     const ei = new Set(["chunkBorders"])
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L826-L828` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L10-L13) · [Before (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L826-L828)

```diff
-   39138: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => yV
+   39134: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       coreDevTools: () => Ri,
+       devTools: () => Wi
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L830-L897` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L15) · [Before (L830-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L830-L897)

```diff
-     var kV = FV(5448),
-       iV = FV(1565),
-       lV = FV(5488),
-       fV = FV(1979),
-       KV = FV(1444);
- 
-     function yV(VV) {
-       let {
-         text: GV,
-         shareLabel: FV
-       } = VV;
-       const {
-         t: yV
-       } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
-       return (0, KV.jsxs)("div", {
-         className: "CopyTextRow",
- ... (52 more removed lines; see GitHub link above)
+     var ei = Ui(1609);
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L899-L926` → after: `L17-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L17-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L17-L57) · [Before (L899-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/284.js#L899-L926)

```diff
-       cancellationWaiver: "1"
-     }
-   },
-   39127: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV,
-       f: () => KV,
-       h: () => fV
-     });
-     const kV = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       iV = 16,
-       lV = 4;
- 
-     function fV(VV) {
-       const GV = VV.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (GV.length !== iV) return null;
- ... (12 more removed lines; see GitHub link above)
+       tools: Ui(39140).e,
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
+       }
+     };
+     const Wi = new class {
+       constructor() {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   39176: (VV, GV, FV) => {
+   39153: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L6-L8)

```diff
-       d: () => lV,
-       f: () => iV,
-       g: () => kV
+       b: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L79` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L8-L50) · [Before (L10-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L10-L79)

```diff
-     const kV = 64,
-       iV = 1e6;
-     class lV {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(VV, GV) {
-         const FV = VV - this.timedTotal >>> 0,
-           lV = GV - this.usTotal >>> 0,
-           fV = this.primed;
-         return this.timedTotal = VV, this.usTotal = GV, this.primed = !0, !(!fV || FV > kV || lV > FV * iV) && (this.timed = FV, this.us = lV, !0)
-       }
-       reset() {
-         this.primed = !1
-       }
-     }
- ... (54 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(39166),
+       Wi = Ui(22),
+       mi = Ui(1470),
+       li = Ui(4941),
+       Gi = Ui(7500),
+       Ii = Ui(1948),
+       vi = Ui(2975),
+       Si = Ui(1956),
+       Pi = Ui(4469),
+       Di = Ui(1939),
+       Zi = Ui(1590),
+       Xi = Ui(2304),
+       Qi = Ui(2990),
+       zi = Ui(3028),
+       Yi = Ui(1397),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L82-L259` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L53-L64) · [Before (L82-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L82-L259)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: gV,
-       target: YV,
-       stepDown: wV,
-       stepUp: oV,
-       noGain: OV,
-       probe: tV,
-       gpuBoundStep: qV
-     } = IV.c, AV = 1e3 / 60 * 1.08, TV = 1e3 / 55, cV = 1e3 / 45, pV = 1e3 / 30 * .92, aV = 1e3 / 30 * 1.08;
-     class BV {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (162 more removed lines; see GitHub link above)
+       try {
+         Ri = await ii(ti.h, {
+           code: Ui,
+           trafficCode: ei
+         })
+       } catch (mi) {
+         return mi instanceof di.d && 435 === mi.httpCode && mi.errorMessageForUser === ti.i ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", mi), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L262-L333` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L67-L80) · [Before (L262-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L262-L333)

```diff
-       decide(VV, GV, FV, kV) {
-         const {
-           dropping: iV,
-           masked: lV
-         } = FV;
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: kV,
-           step: this.step,
-           fps: Math.round(10 * VV) / 10,
-           windows: GV,
-           masked: lV,
-           dropping: iV
-         });
-         const fV = this.phase;
-         switch (fV.kind) {
-           case "watch": {
- ... (56 more removed lines; see GitHub link above)
+       const Wi = function(ii) {
+         if ("object" !== typeof ii || null === ii) return null;
+         const ui = ii;
+         if (!0 === ui.ok) {
+           if ("number" !== typeof ui.gems || "number" !== typeof ui.balance) return null;
+           const ii = {
+             ok: !0,
+             gems: ui.gems,
+             balance: ui.balance
+           };
+           return !0 === ui.alreadyRedeemed ? {
+             ...ii,
+             alreadyRedeemed: !0
+           } : ii
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L335-L370` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L82-L96) · [Before (L335-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L335-L370)

```diff
-       }
-       watch(VV, GV, FV, kV, iV) {
-         const {
-           dropping: lV,
-           masked: fV
-         } = kV, KV = this.climbed;
-         if (null !== KV && !lV && !fV && ++KV.heldWindows >= oV.heldWindows && (this.climbed = null, this.record(iV, VV, "held"), this.hooks.held(this.step)), lV ? this.dropRun.add(VV, GV, kV) : this.dropRun.reset(), "hold" !== FV && (this.cleanRun = "rise" === FV ? this.cleanRun … [truncated]
-         const yV = null !== this.climbed ? oV : wV,
-           IV = this.dropRun;
-         if (IV.windows >= (IV.masked ? yV.maskedWindows : yV.dropWindows)) {
-           const GV = IV.fps(),
-             FV = IV.clean >= wV.dropWindows && GV < this.noGainFps[this.step] * OV.heavierShare,
-             kV = IV.cause(GV);
-           this.dropRun.reset();
-           const lV = this.climbed;
-           if (this.step !== this.causeStep || null !== lV || this.slowReported || (this.slowReported = !0, this.hooks.slow(kV)), null !== lV) this.failUp(this.step, lV.from, VV, iV), this.climbed = lV.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== ui.ok || "string" !== typeof ui.reason) return null;
+         switch (ui.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof ui.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: ui.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof ui.retryAt ? {
+               ok: !1,
+               reason: ui.reason,
+               retryAt: ui.retryAt
+             } : null
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L372-L531` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L98-L112) · [Before (L372-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L372-L531)

```diff
-         const XV = this.step - 1;
-         XV < 0 || iV < this.upUntilMs[XV] || (this.cleanRun >= (this.climbing ? oV.climbWindows : oV.cleanWindows) ? this.tryUp(VV, iV, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= tV.windows && this.baseCount > 0 && iV >= this.probeUntilMs[XV … [truncated]
-       }
-       rungBlock(VV) {
-         let {
-           mainShare: GV,
-           gpuBusy: FV
-         } = VV;
-         return null !== GV && GV >= qV.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === FV ? "gpu_unread" : FV < qV.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(VV, GV, FV) {
-         const kV = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: qi.has(ui.reason) ? ui.reason : "unavailable"
+         }
+       }(Ri);
+       return null === Wi ? (console.error("Redeeming a gift card got an answer it can't read:", Ri), {
+         ok: !1,
+         reason: "failed"
+       }) : Wi
+     }
+     var ri = Ui(39145),
+       ki = Ui(39163),
+       ji = Ui(1366);
+     const ni = 6e4,
+       Vi = 5e3;
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L534-L537` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L115) · [Before (L534-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L534-L537)

```diff
-       var GV;
-       const FV = Math.floor(VV + 1e-6),
-         kV = null !== (GV = sV[FV]) && void 0 !== GV ? GV : "many";
-       return VV - FV < .001 ? kV : `${kV} plus`
+       return null === (0, Ri.i)(ii) && ii.replace(/[\s-]/g, "").length >= Ri.c
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L542-L543` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L120-L121) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L542-L543)

```diff
-         fps: GV,
-         targetFps: FV
+         initialCode: ui,
+         onSpend: Ui
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L547-L655` → after: `L124-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L124-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L124-L134) · [Before (L547-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L547-L655)

```diff
-         cleanShare: kV,
-         dropShare: iV
-       } = IV.c.target;
-       return GV >= FV * kV ? "fps at target" : GV < FV * iV ? "fps dropping" : "fps near target"
-     }
- 
-     function bV(VV) {
-       let {
-         dpr: GV,
-         displayScale: FV
-       } = VV;
-       return null === FV ? "display scale none" : Math.abs(GV - FV) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function hV() {
-       var VV, GV;
- ... (93 more removed lines; see GitHub link above)
+         t: ti
+       } = (0, mi.H)(), Ti = function() {
+         const ii = (0, ri.e)(),
+           [ui, Ui] = (0, ei.useState)(!1);
+         return (0, ei.useEffect)((() => {
+           if (null !== ii) return;
+           const ui = setTimeout((() => {
+             Ui(!0)
+           }), Vi);
+           return () => {
+             clearTimeout(ui)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L658-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L159-L161) · [Before (L658-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L658-L812)

```diff
-       }
-       return qG
-     }
- 
-     function TG() {
-       return AG().share
-     }
- 
-     function cG() {
-       return AG().byUrl ? XG : dG
-     }
- 
-     function pG() {
-       const VV = RV.j.getItem(cG());
-       return "object" !== typeof VV || null === VV || "string" !== typeof VV.gpu ? null : VV
-     }
- ... (139 more removed lines; see GitHub link above)
+       }), [Mi]);
+       const uu = null === ai || void 0 === ai ? void 0 : ai.reason;
+       if ((0, ei.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L163-L193) · [Before (L814-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L814-L866)

```diff
-           null === (VV = wG) || void 0 === VV || VV.stop(), null === (GV = PG) || void 0 === GV || GV.hidden()
-         } catch (FV) {
-           TF(), console.error("The quality steps stopped", FV)
-         }
-       }))
-     }
-     let lF = 0,
-       fF = !0,
-       KF = !0;
- 
-     function yF(VV) {
-       KF && RF(VV)
-     }
- 
-     function IF() {
-       var VV;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === ci.kind && "invalid" === uu && (null === (ii = Bi.current) || void 0 === ii || ii.focus(), null === (ui = Bi.current) || void 0 === ui || ui.select())
+         }), [ci.kind, uu]), "on" !== Ti) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:title")
+         }), null === Ti ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: ti("offSite" === Ti ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function Uu() {
+         if (null === Ci || Fi) return;
+         xi(!0), Ai(null);
+         const ii = await
+         function(ii) {
+           return gi(((ii, ui) => (0, Oi.postJsonWithMetricsCookiesAndJsonResponse)(`${si.clientSideServerUrls.indexUrl}${ii}`, ui, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L195-L208) · [Before (L868-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L868-L896)

```diff
-         }(VV, iV);
-         null !== GV && tG(GV, {
-           milestone: "desktop_floor_step",
-           value: GV,
-           atMs: performance.now()
-         })
-       };
-       PG = new vV({
-           changed: (VV, GV) => {
-             NG(), jF(GV.why, LF(GV)), lV(GV)
-           },
-           judged: VV => {
-             jF(VV.why, LF(VV), !0), lV(VV)
-           },
-           slow: VV => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           Ai(ui), (0, ki.f)(ui) && (bi(Ci), oi({
+             kind: "enter"
+           }))
+         }
+       }
+       const eu = ai && (0, ji.jsx)("div", {
+           className: ("notYetRedeemable" === ai.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, ki.d)(ti, ai)
+         }),
+         Ru = (0, ji.jsx)(Qi.d, {
+           disabled: Fi,
+           onClick: () => {
+             Ai(null), oi({
+               kind: "enter"
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L211-L245) · [Before (L899-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L899-L912)

```diff
-           held: VV => {
-             var GV;
-             const FV = eG()[VV],
-               kV = {
-                 heldN: FV,
-                 heldAt: Date.now(),
-                 heldTarget: jG()
-               };
-             (null === (GV = pG()) || void 0 === GV ? void 0 : GV.failedUpN) === FV && (kV.failedUpN = void 0), yF(kV)
-           },
-           upFailed: VV => {
-             yF({
-               failedUpN: eG()[VV],
-               failedUpAt: Date.now()
+           children: ti("giftCardRedeem:changeCode")
+         });
+       if ("done" === ci.kind) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, ji.jsx)(Ii.c, {
+           showSignal: Ji
+         }), ci.alreadyRedeemed ? (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:title")
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L248-L273) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L915-L917)

```diff
-           noGain: VV => {
-             RF({
-               noGain: null === VV ? void 0 : aG(VV)
+           children: ti("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === ci.kind && (Ei || !iu)) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:loginTitle")
+         }), Ei ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:loginText")
+           }), (0, ji.jsx)(vi.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Ru]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L919-L949` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L275-L283) · [Before (L919-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L919-L949)

```diff
-           }
-         }, {
-           lowest: vG(FV, lF, kV),
-           startStep: kV,
-           noGain: fF ? BG(GV.noGain) : null,
-           storesNoGain: fF,
-           upWait: SG(GV, FV),
-           probeShare: TG(),
-           fpsCap: (0, XV.h)(),
-           gpuBoundRung: iV,
-           gpuBoundOnly: "floor075_gpu" === (0, MV.j)(),
-           causeStep: YG(lF)
-         }), HG.reset(),
-         function(VV) {
-           const GV = {
-             get step() {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Ri.f)(Ci)
+           }), eu, (0, ji.jsx)(Di.j, {
+             className: "GiftCardRedeemPrimary",
+             loading: Fi,
+             padDefaultFocus: !0,
+             onClick: () => {
+               Uu()
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L951-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L285-L298) · [Before (L951-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L951-L964)

```diff
-             log: VV.log,
-             windows: VV.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: GV,
-             configurable: !0
-           })
-         }(PG), NG()
-     }
- 
-     function dF() {
-       if (null !== PG && jG() !== lF) {
-         const VV = MF();
-         uG = null, IF(), jF("target", VV)
+             children: ti("giftCardRedeem:redeem")
+           }), (0, ji.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Ru, !(0, Wi.e)(fi) && (0, ji.jsx)(Qi.d, {
+               disabled: Fi,
+               onClick: () => {
+                 (0, Gi.f)(qi.whamm)
+               },
+               children: ti("giftCardRedeem:switchAccount", {
+                 name: ii
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L336-L343) · [Before (L967-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L967-L1073)

```diff
-     const XF = new class {
-       constructor(VV, GV) {
-         this.send = VV, this.read = GV, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kV = this.last;
-         null !== kV && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39145: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       g: () => mi
+     });
+     var ei = Ui(121),
+       Ri = Ui(4439);
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1076-L1080` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L346-L348) · [Before (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1076-L1080)

```diff
-       var VV, GV, FV, kV, iV;
-       return {
-         fps: null !== (VV = null === (GV = PG) || void 0 === GV || null === (FV = GV.windows.at(-1)) || void 0 === FV ? void 0 : FV.fps) && void 0 !== VV ? VV : null,
-         targetFps: null !== (kV = null === (iV = PG) || void 0 === iV ? void 0 : iV.lastTarget()) && void 0 !== kV ? kV : null
-       }
+       const ii = ei.featureFlags.isOwnTopLevelSite,
+         ui = Ri.c.useAnswer(ii);
+       return ii ? null === ui ? null : ui ? "on" : "off" : "offSite"
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1083-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L351-L352) · [Before (L1083-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1083-L1093)

```diff
-     function LF(VV) {
-       const GV = {
-         fps: "left" === VV.why ? null : VV.fps,
-         targetFps: VV.targetFps
-       };
-       return void 0 !== VV.evidence && (GV.evidence = VV.evidence), GV
-     }
- 
-     function jF(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== PG && jG() !== lF || XF.note(VV, GV, FV)
+     function mi() {
+       return "on" === Wi()
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L364-L366) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1097-L1100)

```diff
-       RV.j.setItem(cG(), {
-         ...pG(),
-         ...VV,
-         gpu: xG
+       return new Date(ii).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1108-L1126` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L370-L374) · [Before (L1108-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1108-L1126)

```diff
-     function oF() {
-       eF++
-     }
- 
-     function OF(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (dF(), null === PG) return;
-       VV - YF >= 1e3 && (wF = eF - gF > IV.c.sceneChange.meshesPerSecond, gF = eF, YF = VV);
-       const iV = JG(),
-         lV = XF.lastAuto();
-       var KV;
-       if (null !== lV && iV !== lV && jF("chosen", MF()), kG.b.isHeld() || FG.e.isHeld()) return null === (KV = wG) || void 0 === KV || KV.stop(), void PG.paused(VV);
-       const yV = FV && !document.hidden;
-       null !== wG && (yV ? wG.frame(VV, GV, iV && PG.currentStep() === oG) : wG.stop()), PG.frame(VV, GV, yV && iV, wF || kV > 0 || (0, fV.n)())
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     function Wi(ii) {
+       const ui = new Date(ii);
+       return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Ri(ii)
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1130-L1131` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L378-L398) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1130-L1131)

```diff
-       var FV;
-       VV >= 0 && (null === (FV = PG) || void 0 === FV || FV.mainWork(VV, GV))
+       switch (ui.reason) {
+         case "notYetRedeemable":
+           return ii("giftCardRedeem:notYetRedeemable", {
+             time: Ri(ui.redeemableAt)
+           });
+         case "verifyHuman":
+           return ii("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ii(ei.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return ii(`giftCardRedeem:${ui.reason}`, {
+             time: Wi(ui.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1134-L1135` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L401-L402) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1134-L1135)

```diff
-     function AF(VV, GV) {
-       HG.read(VV, GV) && null !== PG && PG.gpuFrames(HG.timed, HG.us)
+     function li(ii) {
+       return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1138-L1150` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L417-L418) · [Before (L1138-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1138-L1150)

```diff
-     function TF() {
-       if (nG) return;
-       nG = !0;
-       const VV = MF();
-       null !== PG && (PG = null, fF && RF({
-         noGain: void 0
-       }));
-       try {
-         NG()
-       } catch (GV) {
-         console.error("The quality steps' resize to the player's n failed", GV)
-       }
-       jF("stopped", VV)
+     function mi(ii) {
+       return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1152-L1155` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L420-L421) · [Before (L1152-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1152-L1155)

```diff
- 
-     function cF() {
-       var VV;
-       null === (VV = PG) || void 0 === VV || VV.resized(performance.now())
+     const li = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1158` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L424) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1158)

```diff
-   39179: (VV, GV, FV) => {
+   39166: (ii, ui, Ui) => {
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1160` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L426-L428) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1160)

```diff
-       e: () => lV
+       c: () => Ri,
+       f: () => li,
+       i: () => mi
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1162-L1163` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L430-L432) · [Before (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1162-L1163)

```diff
-     var kV = FV(116),
-       iV = FV(829);
+     const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       Ri = 16,
+       Wi = 4;
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1165-L1187` → after: `L434-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L434-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L434-L445) · [Before (L1165-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/285.js#L1165-L1187)

```diff
-     function lV(VV, GV, FV) {
-       if ("webgpu" === VV) return FV ? ((0, kV.seedGpuVendor)(FV), {
-         vendor: FV,
-         renderer: ""
-       }) : null;
-       try {
-         const FV = function(VV, GV) {
-           if ("transferControlToOffscreen" in GV) return "webgl" === VV ? GV.getContext("webgl2") : GV.getContext("webgl");
-           return GV.getContext("webgl2")
-         }(VV, GV);
-         "webgl" === VV && FV && (0, iV.F)(FV);
-         const lV = null === FV || void 0 === FV ? void 0 : FV.getExtension("WEBGL_debug_renderer_info");
-         if (FV && lV) {
-           const VV = String(FV.getParameter(lV.UNMASKED_VENDOR_WEBGL)),
-             GV = String(FV.getParameter(lV.UNMASKED_RENDERER_WEBGL));
-           return (0, kV.seedGpuVendor)(VV), (0, iV.L)(VV, GV), {
- ... (7 more removed lines; see GitHub link above)
+     function mi(ii) {
+       const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ui.length !== Ri) return null;
+       for (const Ui of ui)
+         if (!ei.includes(Ui)) return null;
+       return ui
+     }
+ 
+     function li(ii) {
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
+       return ui.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L54` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L4-L54)

```diff
-   41656: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       i: () => iV
-     });
-     const kV = "renderer",
-       iV = "bloxdRenderer"
-   },
-   41648: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => jF,
-       d: () => eG,
-       e: () => KG,
-       f: () => YF,
-       h: () => AG,
-       k: () => EG,
- ... (35 more removed lines; see GitHub link above)
+   42706: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => hu
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L56-L337` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L8-L27) · [Before (L56-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L56-L337)

```diff
-     var kV = FV(846),
-       iV = FV(481),
-       lV = FV(983),
-       fV = FV(989),
-       KV = FV(21),
-       yV = FV(1754),
-       IV = FV(1708),
-       dV = FV(6986),
-       XV = FV(41656),
-       MV = FV(5834),
-       LV = FV(116),
-       jV = FV(838),
-       RV = FV(862),
-       eV = FV(1042),
-       gV = FV(36),
-       YV = FV(1035),
- ... (266 more removed lines; see GitHub link above)
+     Ui(42712);
+     var ei = Ui(2128),
+       Ri = Ui(1470),
+       Wi = Ui(5476),
+       mi = Ui(6462),
+       li = Ui(7566),
+       Gi = Ui(2013),
+       Ii = Ui(39401),
+       vi = Ui(1557),
+       Si = (Ui(5283), Ui(80)),
+       Pi = Ui(1320),
+       Di = Ui.n(Pi),
+       Zi = Ui(5294),
+       Xi = Ui(5312),
+       Qi = Ui(1939),
+       zi = Ui(7103),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L340-L355` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L30-L37) · [Before (L340-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L340-L355)

```diff
-       return VV.includes("Web page caused context loss and was blocked")
-     }
- 
-     function lG() {
-       const VV = document.createElement("canvas");
-       let GV = "";
-       VV.addEventListener("webglcontextcreationerror", (VV => {
-         GV = VV.statusMessage
-       }));
-       try {
-         var FV, kV;
-         null === (FV = VV.getContext("webgl")) || void 0 === FV || null === (kV = FV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch (iV) {
-         return String(iV)
-       }
-       return GV
+       let {
+         close: ui,
+         children: Ui
+       } = ii;
+       return (0, di.createPortal)((0, Oi.jsx)(si.c, {
+         close: ui,
+         body: Ui
+       }), document.body)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L359-L362` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L41-L68) · [Before (L359-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L359-L362)

```diff
-       let GV;
-       try {
-         GV = VV.getContext("webgl", {
-           powerPreference: cV.d
+       let {
+         title: ui,
+         close: Ui,
+         onContinue: ei
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ri.H)(), [mi, li] = (0, Si.useState)(!1);
+       return (0, Oi.jsx)(ti, {
+         close: Ui,
+         children: (0, Oi.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Oi.jsx)(Yi.c, {
+             children: ui
+           }), (0, Oi.jsxs)("label", {
+             className: "GiftCardConsent",
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L364-L421` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L70) · [Before (L364-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L364-L421)

```diff
-       } catch {
-         GV = null
-       }
-       if (null === GV) return null;
-       let FV = null;
-       try {
-         const VV = GV.getParameter(GV.MAX_TEXTURE_SIZE);
-         FV = "number" === typeof VV && VV > 0 ? VV : null
-       } catch {
-         FV = null
-       }
-       try {
-         var kV;
-         null === (kV = GV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch {}
-       return FV
- ... (42 more removed lines; see GitHub link above)
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L425-L433` → after: `L82-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L82-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L82-L119) · [Before (L425-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L425-L433)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return BG((() => {
-         var FV, kV, iV, KV;
-         const yV = null !== (FV = null === (kV = VV.info) || void 0 === kV ? void 0 : kV.vendor) && void 0 !== FV ? FV : "";
-         return "windows" === (0, LV.getOperatingSystem)() && "" !== yV && "intel" !== (0, LV.normaliseGpuVendor)(yV) ? null : ((0, LV.seedGpuVendor)(yV), (0, tV.g)() ? "webgl_default" : OG((0, lV.g)(), function(VV, GV, FV) {
-           let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-           return FV !== IG || "" !== VV && !(0, fV.r)(VV, IG) ? kV && null !== FV && (0, fV.r)(VV, FV) ? FV : (0, fV.k)(VV, GV) : IG
-         }(yV, null !== (iV = null === (KV = VV.info) || void 0 === KV ? void 0 : KV.architecture) && void 0 !== iV ? iV : "", (0, fV.s)(), GV), RV.siteUsed))
-       }))
+       let {
+         card: ui,
+         to: Ui,
+         from: ei,
+         message: Wi
+       } = ii;
+       const {
+         t: mi
+       } = (0, Ri.H)();
+       return (0, Oi.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Oi.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Ui && (0, Oi.jsx)("div", {
+           children: mi("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L459-L642` → after: `L124-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L124-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L124-L136) · [Before (L459-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L459-L642)

```diff
-       return {
-         gpu: null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null,
-         webgl2: uV.i,
-         webgl1: () => function(VV) {
-           let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV.c;
-           try {
-             GV = VV.getContext("webgl")
-           } catch {
-             GV = null
-           }
-           if (null === GV) return [FG];
-           const kV = [];
-           try {
-             for (const iV of FV.extensions) null === GV.getExtension(iV) && kV.push(iV);
-             for (const [iV, lV] of Object.entries(FV.limits)) {
-               const VV = GV[iV],
- ... (168 more removed lines; see GitHub link above)
+       let {
+         cards: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ri.H)(), [Wi, mi] = (0, Si.useState)(Ui[0].code), [li, Gi] = (0, Si.useState)(""), [Ii, vi] = (0, Si.useState)(""), [Pi, Di] = (0, Si.useState)(""), Zi = null !== (ui = Ui.find((ii => ii.code === Wi))) && void 0 !== ui ? ui : Ui[0];
+       (0, ji.d)(Hi, !0);
+       const Xi = ii => `${ei("giftCard:codeGems",{gems:ii.gems.toLocaleString()})} \xb7 ${(0,qi.f)(ii.code)}`,
+         zi = {
+           card: Zi,
+           to: li,
+           from: Ii,
+           message: Pi
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L644-L688` → after: `L138-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L138-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L138-L176) · [Before (L644-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L644-L688)

```diff
-         if (!("gpu" in MV)) return gV(MV.refused);
-         let YV;
-         try {
-           YV = await (0, mV.l)((0, pV.o)(MV.gpu, {
-             compatibility: EG(VV, MV)
-           }), RF, `requestAdapter didn't settle in ${RF/1e3} s`)
-         } catch {
-           return gV("adapter_error")
-         }
-         if ("string" === typeof YV) return gV(YV);
-         const {
-           adapter: wV,
-           compatibility: oV
-         } = YV;
-         oV && (eV = {
-           featureLevel: "compatibility"
- ... (29 more removed lines; see GitHub link above)
+       return (0, Oi.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, Oi.jsx)("h2", {
+           children: ei("giftCard:printTitle")
+         }), (0, Oi.jsxs)("div", {
+           className: "GiftCardPrintFields",
+           children: [Ui.length > 1 && (0, Oi.jsx)(ri.e, {
+             options: Ui.map((ii => ({
+               value: ii.code,
+               label: Xi(ii)
+             }))),
+             value: Zi.code,
+             onChange: ii => {
+               mi(ii.value)
+             },
+             keyboard: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L691-L720` → after: `L183-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L183-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L183-L202) · [Before (L691-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L691-L720)

```diff
-           rV = !UV || "check" !== BV && "passed" !== BV ? null : null === (yV = null === (IV = VV.drawsIndirect) || void 0 === IV ? void 0 : IV.call(VV, uV, !0)) || void 0 === yV || yV,
-           ZV = "passed" === BV && !0 === rV && !0 === (null === (dV = VV.oldIntelPassDirect) || void 0 === dV ? void 0 : dV.call(VV)),
-           WV = UV && ("check" === BV || ZV);
-         if (UV && (WV || !0 === (null === (XV = VV.drawCheckAsked) || void 0 === XV ? void 0 : XV.call(VV)))) {
-           var vV, SV, PV, HV;
-           const GV = null === (vV = WV ? rV : null === (SV = VV.drawsIndirect) || void 0 === SV ? void 0 : SV.call(VV, uV, !1)) || void 0 === vV || vV;
-           if ("pass" !== (null !== (PV = await (null === (HV = VV.oldIntelDrawCheck) || void 0 === HV ? void 0 : HV.call(VV, WV, GV))) && void 0 !== PV ? PV : "error")) return gV("old_intel_selftest", OV)
-         }
-         return EV
-       }(VV).finally(TV.C);
-       if (CG(GV.reason)) return {
-         backend: "webgpu",
-         ...GV
-       };
-       const FV = "webgl1" === VV.override(),
-         kV = "not_requested" === GV.reason && ("override" === GV.source || "claim" === GV.source),
- ... (14 more removed lines; see GitHub link above)
+           children: ei("giftCard:print")
+         })]
+       })
+     }
+     var Ni = Ui(39163),
+       yi = Ui(39156),
+       Ki = Ui(1478),
+       ci = Ui(1399);
+     const oi = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       Fi = [3e3, 6e3, 12e3, 24e3];
+ 
+     function xi(ii, ui) {
+       const Ui = ui.filter((ui => void 0 !== ui.intentId && ii.includes(ui.intentId))),
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L724` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L206) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L724)

```diff
-     function JG(VV, GV, FV) {
+     function ai(ii) {
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L726-L728` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L208) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L726-L728)

```diff
-         intelGen9: kV,
-         webGlArm: iV,
-         webGlDefaultFamily: lV
+         card: ui
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L730` → after: `L210-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L210-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L210-L231) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L730)

```diff
-       return "default" !== VV ? null : kV && FV.intelGen9OnWebGl() ? "intel_gen9" : null !== iV && FV.gpuClassOnWebGl(iV) ? "gpu_class_webgl" : lV ? "gpu_wasm_arm" : null
+       const {
+         t: Ui
+       } = (0, Ri.H)(), ei = ui.gems.toLocaleString();
+       return (0, Oi.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Oi.jsx)("span", {
+           className: "SmallTextBold",
+           children: Ui("giftCard:codeGems", {
+             gems: ei
+           })
+         }), "active" === ui.status ? (0, Oi.jsx)(gi.c, {
+           text: (0, qi.f)(ui.code)
+         }) : (0, Oi.jsx)("span", {
+           className: "GiftCardCodeStatus",
+           children: Ui(oi[ui.status])
+         }), "active" === ui.status && ui.redeemableAt > Date.now() && (0, Oi.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L733` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L234) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L733)

```diff
-     function EG(VV, GV) {
+     function Ai(ii) {
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L735` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L236) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L735)

```diff
-         source: FV
+         intentIds: ui
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L737-L796` → after: `L238-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L238-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L238-L323) · [Before (L737-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L737-L796)

```diff
-       return "pack" === FV || "claim" === FV ? void 0 : (0, EV.f)(FV, VV.defaultCompatibility)
-     }
- 
-     function uG(VV) {
-       const GV = VV.override(),
-         FV = VV.webGpuSetting(),
-         kV = null === GV && !0 !== FV && VV.DL(),
-         iV = null !== GV || null !== FV || kV ? null : VV.claimed(),
-         lV = null !== GV ? "override" : !0 === FV ? "setting" : kV ? "pack" : !1 === FV ? "setting" : null !== iV ? "claim" : "default",
-         fV = function(VV) {
-           return "override" === VV || "setting" === VV
-         }(lV);
-       if ("webgl" === GV || "webgl1" === GV || "webgl" === iV || "setting" === lV && !1 === FV) return {
-         source: lV,
-         asked: fV,
-         refused: "not_requested"
- ... (44 more removed lines; see GitHub link above)
+       const {
+         t: Ui
+       } = (0, Ri.H)(), [ei, Wi] = (0, Si.useState)(null), [mi, li] = (0, Si.useState)(!1), [Gi, Ii] = (0, Si.useState)(!0), [vi, Pi] = (0, Si.useState)(0), [Di, Zi] = (0, Si.useState)(ui);
+       Di !== ui && (Zi(ui), Pi(0)), (0, Si.useEffect)((() => {
+         let ii, Ui = !1;
+         Ii(!0);
+         const ei = ui => {
+           Ii(!1);
+           const Ui = Fi[vi];
+           ui || void 0 === Ui || (ii = setTimeout((() => {
+             Pi(vi + 1)
+           }), Ui))
+         };
+         return async function() {
+           return (await (0, ci.postJsonWithMetricsCookiesAndJsonResponse)(`${Ki.clientSideServerUrls.indexUrl}${yi.d}`, {}, {
+             retries: 1
+ ... (70 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L798-L807` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L325-L326) · [Before (L798-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L798-L807)

```diff
-     function vG(VV, GV) {
-       return "vega_webgpu_no_indirect" === VV.vegaArm || (!(null === VV.adapter || !(0, wV.B)(VV.adapter, GV) || "gen9_no_indirect" !== jV.e.intel_gen9_indirect_v1) || (!(null === VV.adapter || !(0, wV.y)(VV.adapter, GV)) || null))
-     }
-     async function SG(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AG().gpu,
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       const iV = WG(VV, GV, kV);
-       if (null !== iV) return iV;
-       if (null === FV) return !1;
-       try {
+     function Uu() {
+       return uu ??= async function() {
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L809-L853` → after: `L328-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L328-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L328-L338) · [Before (L809-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L809-L853)

```diff
-         const VV = await (0, mV.l)(FV.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async VV => (null !== VV && await (0, pV.f)(VV), VV))), RF, `the low-power requestAdapter didn't settle in ${RF/1e3} s`);
-         return (0, wV.y)(null !== (lV = null === VV || void 0 === VV ? void 0 : VV.info) && void 0 !== lV ? lV : {}, kV)
-       } catch (fV) {
-         return fV instanceof mV.f
-       }
-     }
- 
-     function PG(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LV.pageOperatingSystem)();
-       if ("webgpu" !== VV.backend) return !1;
-       const iV = kF(VV, GV, "terrainFetch", "texture", "storage");
-       return null !== iV ? iV : null !== VV.adapter && ((0, wV.r)(VV.adapter, FV) || (0, wV.n)(VV.adapter, kV))
-     }
- 
- ... (29 more removed lines; see GitHub link above)
+         await ci.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: ui
+         } = await (0, Bi.getBillingClient)().getOfferings(bi.h);
+         return {
+           packages: new Map((null !== (ii = null === ui || void 0 === ui ? void 0 : ui.packages) && void 0 !== ii ? ii : []).filter(wi.d).map((ii => [ii.productId, ii]))),
+           waiverRequired: (0, yi.n)(null === ui || void 0 === ui ? void 0 : ui.hostDetails)
+         }
+       }().catch((ii => {
+         throw uu = null, ii
+       })), uu
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L858-L870` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L343-L348) · [Before (L858-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L858-L870)

```diff
-       return "webgl" !== VV.backend ? null : null !== (kV = kF(VV, GV, "lifeformFold", "1", "0")) && void 0 !== kV ? kV : !FV && null
-     }
- 
-     function hG(VV, GV) {
-       if ("webgl" === VV.backend) {
-         var FV;
-         const kV = !0 === kF(VV, GV, "glFenceTrim", "on", "off"),
-           iV = !0 === kF(VV, GV, "constantArrays", "on", "off"),
-           lV = null !== (FV = kF(VV, GV, "particleRecords", "inst", "tex")) && void 0 !== FV ? FV : "inst" === jV.e.infernal_records_inst_v1;
-         return (kV ? JV.f : 0) | (iV ? JV.b : 0) | (lV ? JV.j : 0)
-       }
-       if ("webgpu" === VV.backend) {
-         return (!0 === kF(VV, GV, "gpuWorkDoneTrim", "on", "off") ? JV.g : 0) | ("vega_webgpu_pacing" === VV.vegaArm ? JV.l : 0)
+       return {
+         definition: ii,
+         tier: null !== (ei = iu.get(ii.sku)) && void 0 !== ei ? ei : 0,
+         bonusPercent: (0, Ji.j)(ii.usdPrice, ii.gems),
+         package: ui,
+         price: Ui
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L891-L903` → after: `L360-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L360-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L360-L369) · [Before (L891-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L891-L903)

```diff
-       return "webgpu" !== VV.backend || GV && (null === VV.adapter || !(0, YV.N)(VV.adapter))
-     }
- 
-     function FF(VV, GV, FV, kV) {
-       const iV = new URLSearchParams(GV).get(FV),
-         lV = null !== iV && void 0 !== iV ? iV : null === VV ? null : (0, IV.h)(FV);
-       return null !== lV && kV(lV) ? (rG ||= null === iV && "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), lV) : null
-     }
- 
-     function kF(VV, GV, FV, kV, iV) {
-       const lV = FF(VV, GV, FV, (VV => VV === kV || VV === iV));
-       return null === lV ? null : lV === kV
-     }
+       const Ui = mu[ii];
+       return (Math.floor(ui / Ui) + 1) * Ui
+     }
+     var Gu = Ui(5117),
+       Iu = Ui(5070),
+       vu = Ui(5139),
+       Su = Ui(31),
+       Pu = Ui(1521);
+     const Du = 6e5;
+     let Zu = !1;
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L906` → after: `L372-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L372-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L372-L378) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L906)

```diff
-       return null !== VV && "missing" in VV
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: ii
+         }
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L909-L911` → after: `L381-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L381-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L381-L388) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L909-L911)

```diff
-     function lF(VV) {
-       return 1 === VV.missing.length && VV.missing[0] === FG
-     }
+     function Qu() {
+       const ii = (0, vu.c)(),
+         [ui, Ui] = (0, Si.useState)(null),
+         [ei, Ri] = (0, Si.useState)([]),
+         [Wi, mi] = (0, Si.useState)((() => Zu)),
+         [li] = (0, Si.useState)((() => new Gu.b(Bi.getBillingClient, Bi.addPurchaseRecordOrTimerListener))),
+         Gi = (0, Si.useRef)(new Set),
+         Ii = (0, Si.useRef)(!1);
```

#### 22. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L913-L927` → after: `L390-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L390-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L390-L493) · [Before (L913-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L913-L927)

```diff
-     function fF(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !IF(),
-         FV = arguments.length > 2 ? arguments[2] : void 0;
-       return GV ? function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV.e,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const kV = "start_failed" === VV || "pipeline_failed" === VV,
-             iV = (0, VG.h)(VV, FV),
-             lV = GV.turnOffWebGpuAfterDeviceLoss(kV ? "visible" : (0, YV.o)((0, eV.i)()), kV, iV);
-           return rG && (0, IV.y)("webgpuLoss"), GV.isWebGpuOffAfterLoss() && "webgpu" === DG(gV.j.getItem(XV.i)) && gV.j.removeItem(XV.i), (0, yV.o)("webgpuloss") && (0, dV.c)((GV => {
-             var FV;
-             GV.noteWebGpuLoss(lV ? VV : `${VV}, which storage didn't keep`, null !== (FV = iV.message) && void 0 !== FV ? FV : null)
-           })), lV
-         } catch {
+       function vi(ii) {
+         Ri((ui => ui.includes(ii) ? ui : [...ui, ii]))
+       }(0, Si.useEffect)((() => {
+         Ii.current = !0;
+         const ii = li.listen(),
+           ui = Gi.current;
+         return () => {
+           Ii.current = !1, ii();
+           for (const ii of ui) clearTimeout(ii);
+           ui.clear()
+         }
+       }), [li]);
+       const Pi = void 0 !== (null === ui || void 0 === ui ? void 0 : ui.pendingIntentId);
+       return {
+         buyHeld: ii || Pi,
+         notice: ui,
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L949-L997` → after: `L500-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L500-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L500-L503) · [Before (L949-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L949-L997)

```diff
-       return !!XF(VV) || VV instanceof Error && !(VV instanceof WebAssembly.RuntimeError) && VV.message.startsWith(`${aV.z.RenderSurfaceUnusable}:`)
-     }
- 
-     function XF(VV) {
-       const {
-         name: GV,
-         message: FV
-       } = null !== VV && void 0 !== VV ? VV : {};
-       return "InvalidStateError" === GV && "string" === typeof FV && FV.startsWith("GPUDevice.")
-     }
- 
-     function MF(VV) {
-       const GV = VV;
-       return "function" === typeof GV.Rx && "function" === typeof GV.Nx ? GV : null
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       const ui = Math.max(1, ii);
+       return {
+         "--gift-card-columns": ui,
+         "--gift-card-phone-columns": 4 === ui ? 2 : ui
```

#### 24. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1036-L1084` → after: `L508-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L508-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L508-L613) · [Before (L1036-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1036-L1084)

```diff
-       return (0, iV.i)() || (0, fV.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, lV.f)() ? "low" : "classic"
-     }
-     const yV = {
-         classic: 0,
-         low: 1
-       },
-       IV = 0,
-       dV = 1,
-       XV = 2,
-       MV = 3,
-       LV = {
-         [dV]: "another build's",
-         [XV]: "altered",
-         [MV]: "not a look's file"
-       },
-       jV = {};
- ... (33 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, Ri.H)(), {
+         onSale: ui,
+         cards: Ui,
+         waiverRequired: ei
+       } = function() {
+         var ii, ui;
+         const [Ui, ei] = (0, Si.useState)(null), [Ri, Wi] = (0, Si.useState)(!0), [mi, li] = (0, Si.useState)(0);
+         (0, Si.useEffect)((() => {
+           let ii, ui = !1;
+           return Uu().then((ii => {
+             ui || (ei(ii), Wi(!1))
+           }), (Ui => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Ui), ui || (Wi(!1), ii = setTimeout((() => {
+               li((ii => ii + 1))
+ ... (90 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1087-L1099` → after: `L619-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L619-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L619-L647) · [Before (L1087-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1087-L1099)

```diff
-     function gV(VV) {
-       const GV = VV;
-       return "function" !== typeof GV.lGV || "function" !== typeof GV.iGV ? null : new eV(GV)
-     }
-   },
-   41669: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       h: () => fV,
-       i: () => iV,
-       l: () => lV
-     });
-     const kV = 1e4;
+     function tu() {
+       const {
+         t: ii
+       } = (0, Ri.H)(), [ui, Ui] = (0, Si.useState)(!1);
+       return (0, Oi.jsxs)(Oi.Fragment, {
+         children: [(0, Oi.jsx)(su.d, {
+           onClick: () => {
+             Ui(!0)
+           },
+           children: ii("giftCard:termsTitle")
+         }), ui && (0, Oi.jsx)(ti, {
+           close: () => {
+             Ui(!1)
+           },
+           children: (0, Oi.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1101-L1102` → after: `L649-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L649-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L649-L733) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1101-L1102)

```diff
-     function iV(VV) {
-       return VV instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(VV.message)
+     function hu() {
+       const {
+         t: ii
+       } = (0, Ri.H)();
+       return (0, du.p)() ? (0, Oi.jsxs)(li.e, {
+         children: [(0, Oi.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Oi.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Oi.jsx)("h1", {
+               className: "FullyFancyText",
+               children: ii("giftCard:heading")
+             }), (0, Oi.jsx)("p", {
+               className: "SmallTextBold",
+               children: ii("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1105-L1142` → after: `L736-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L736-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L736-L742) · [Before (L1105-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1105-L1142)

```diff
-     function lV(VV) {
-       return VV instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(VV.message)
-     }
-     class fV {
-       constructor(VV) {
-         var GV, FV;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = VV => {
-           var GV;
-           VV.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (GV = this.wake) || void 0 === GV || GV.call(this)
-         }, this.onRestored = () => {
-           var VV;
-           this.restoredSeen = !0, null === (VV = this.wake) || void 0 === VV || VV.call(this)
-         };
-         const kV = VV;
-         this.target = "function" === typeof(null === kV || void 0 === kV ? void 0 : kV.addEventListener) && "function" === typeof kV.removeEventListener ? kV : null, null === (GV = this.target) || void 0 === GV || GV.addEventListener("webglcontextlost", this.onLost), null === (FV … [truncated]
-       }
- ... (22 more removed lines; see GitHub link above)
+     function gu() {
+       const {
+         t: ii
+       } = (0, Ri.H)();
+       return null === (0, Wi.f)() ? null : (0, Oi.jsx)("li", {
+         children: ii("giftCard:what3")
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1145` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L745) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1145)

```diff
-   41679: (VV, GV, FV) => {
+   39410: (ii, ui, Ui) => {
```

#### 29. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1147-L1157` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L747-L748) · [Before (L1147-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1147-L1157)

```diff
-       b: () => dV,
-       f: () => yV,
-       g: () => IV,
-       j: () => jV,
-       l: () => LV,
-       m: () => eV,
-       o: () => RV,
-       r: () => MV,
-       v: () => XV,
-       w: () => YV,
-       z: () => gV
+       d: () => Ii,
+       h: () => vi
```

#### 30. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1159-L1176` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L750-L760) · [Before (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1159-L1176)

```diff
-     var kV = FV(838),
-       iV = FV(116);
-     const lV = 1,
-       fV = 2,
-       KV = 3,
-       yV = 4,
-       IV = 8,
-       dV = 16,
-       XV = 32,
-       MV = 64,
-       LV = 128,
-       jV = 512,
-       RV = 256,
-       eV = 1024;
- 
-     function gV(VV, GV) {
- ... (2 more removed lines; see GitHub link above)
+     const ei = Ui.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
+       Ri = Ui.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
+       Wi = Ui.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
+       mi = Ui.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
+       li = Ui.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
+       Gi = new Map([
+         [2100, ei],
+         [5250, Wi],
+         [11e3, mi],
+         [22e3, li]
+       ]);
```

#### 31. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1179-L1185` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L763) · [Before (L1179-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1179-L1185)

```diff
-       var GV;
-       const FV = (0, iV.pageOperatingSystem)();
-       return null !== (GV = function(VV, GV, FV, kV) {
-         if ("android" === GV && !FV) return "flush" === kV ? "webgl" === VV ? lV : void 0 : "pause_compiles" !== kV || "webgl" !== VV && "webgpu" !== VV ? void 0 : fV
-       }(VV, FV, (0, iV.isMobileApp)(), kV.e.android_held_frames_v1)) && void 0 !== GV ? GV : function(VV, GV, FV) {
-         return "windows" !== GV || "webgl" !== VV && "webgpu" !== VV || "capped" !== FV ? void 0 : KV
-       }(VV, FV, kV.e.cpu_warm_links_v1)
+       return Gi.get(ii)
```

#### 32. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1188` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L767) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1188)

```diff
-   41639: (VV, GV, FV) => {
+   39163: (ii, ui, Ui) => {
```

#### 33. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1191-L1212` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L770-L771) · [Before (L1191-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1191-L1212)

```diff
-       g: () => VG,
-       k: () => LG,
-       n: () => bV,
-       p: () => RG,
-       s: () => XG,
-       w: () => zV,
-       z: () => QV,
-       B: () => sV,
-       E: () => kG,
-       H: () => lG,
-       I: () => tG,
-       L: () => OG,
-       O: () => dG,
-       P: () => GG,
-       R: () => yG,
-       U: () => AG,
- ... (6 more removed lines; see GitHub link above)
+       e: () => Ri,
+       f: () => li
```

#### 34. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1214-L1236` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L773) · [Before (L1214-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1214-L1236)

```diff
-     var kV = FV(162),
-       iV = FV(21),
-       lV = FV(6596),
-       fV = FV(116),
-       KV = FV(829),
-       yV = FV(5915),
-       IV = FV(2522),
-       dV = FV(1042),
-       XV = FV(1035),
-       MV = FV(36),
-       LV = FV(2520),
-       jV = FV(1021),
-       RV = FV(41648),
-       eV = FV(41702),
-       gV = FV(41677),
-       YV = FV(41710),
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(39156);
```

#### 35. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1239-L1243` → after: `L776-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L776-L779) · [Before (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1239-L1243)

```diff
-       return function(VV, GV, FV, kV) {
-         if ("webgl" !== VV || "windows" !== GV) return;
-         const iV = kV();
-         return null !== iV && (qV.has(iV) || AV.has(iV) && "capped" === FV) ? tV : void 0
-       }(VV.backend, (0, fV.pageOperatingSystem)(), oV.e.khr_warm_links_v1, (() => (0, OV.c)(VV)))
+       return new Date(ii).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1247-L1304` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L783-L786) · [Before (L1247-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1247-L1304)

```diff
-       return function(VV, GV, FV) {
-         if ("android" === GV) return !1;
-         if ("webgl" !== VV || "windows" !== GV) return;
-         const kV = FV();
-         return (null === kV || !TV.has(kV)) && void 0
-       }(VV.backend, (0, fV.pageOperatingSystem)(), (() => (0, OV.c)(VV)))
-     }
-     var aV = FV(41735),
-       BV = (FV(41788), FV(41919)),
-       mV = FV(983),
-       DV = FV(989),
-       CV = FV(862),
-       UV = FV(913);
-     const JV = new Set(["windows", "macos", "chrome_os"]);
- 
-     function EV() {
- ... (42 more removed lines; see GitHub link above)
+       const ui = new Date(ii);
+       return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Ri(ii)
```

#### 37. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1311-L1323` → after: `L790-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L790-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L790-L809) · [Before (L1311-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1311-L1323)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (VV) {
-         case "override":
-           return `override:${null!==GV&&void 0!==GV?GV:"unknown"}`;
-         case "setting":
-           return `setting:${(0,WV.g)(!1,FV)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return VV;
-         default:
-           return VV
+       switch (ui.reason) {
+         case "notYetRedeemable":
+           return ii("giftCardRedeem:notYetRedeemable", {
+             time: Ri(ui.redeemableAt)
+           });
+         case "verifyHuman":
+           return ii("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ii(ei.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return ii(`giftCardRedeem:${ui.reason}`, {
+             time: Wi(ui.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1333-L1500` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L814) · [Before (L1333-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1333-L1500)

```diff
-       xV = VV
-     }
-     let NV = !1;
- 
-     function zV() {
-       NV = !0
-     }
- 
-     function bV() {
-       return NV
-     }
-     let hV = !1;
- 
-     function QV() {
-       hV = !0
-     }
- ... (152 more removed lines; see GitHub link above)
+       return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
```

#### 39. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1503` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L817) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1503)

```diff
-   41677: (VV, GV, FV) => {
+   39401: (ii, ui, Ui) => {
```

#### 40. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1505-L1506` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L819) · [Before (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1505-L1506)

```diff
-       d: () => KV,
-       g: () => lV
+       d: () => Ri
```

#### 41. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1508-L1509` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L821) · [Before (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1508-L1509)

```diff
-     var kV = FV(989);
-     const iV = "provokingVertex";
+     var ei = Ui(1366);
```

#### 42. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1511-L1539` → after: `L823-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L823-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L823-L833) · [Before (L1511-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1511-L1539)

```diff
-     function lV(VV, GV) {
-       if ("webgl" !== VV) return;
-       const FV = new URLSearchParams(GV).get(iV);
-       return "first" === FV || "last" !== FV && null
-     }
-     const fV = new WeakSet;
- 
-     function KV(VV, GV) {
-       var FV, iV;
-       let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FV = null === (iV = globalThis.navigator) || void 0 === iV ? void 0 : iV.userAgent) && void 0 !== FV ? FV : "";
-       try {
-         !1 === GV || fV.has(VV) || (fV.add(VV), VV.addEventListener("webglcontextrestored", (() => {
-           KV(VV, GV, lV)
-         })));
-         const FV = VV.getContext("webgl2");
-         if (null === FV || FV.isContextLost()) return !1;
- ... (13 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       let {
+         title: ui
+       } = ii;
+       return (0, ei.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, ei.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: ui
+         })
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1542` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L836) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1542)

```diff
-   41694: (VV, GV, FV) => {
+   39175: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1544-L1547` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L838) · [Before (L1544-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1544-L1547)

```diff
-       c: () => IV,
-       f: () => KV,
-       h: () => dV,
-       k: () => fV
+       c: () => Gi
```

#### 45. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1549-L1567` → after: `L840-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L840-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L840-L844) · [Before (L1549-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1549-L1567)

```diff
-     var kV = FV(1044),
-       iV = FV(1061);
-     let lV;
- 
-     function fV(VV) {
-       var GV;
-       const FV = lV;
-       return lV = void 0, null !== (GV = yV(VV)) && void 0 !== GV ? GV : FV
-     }
- 
-     function KV(VV) {
-       let GV;
-       try {
-         GV = yV(VV), void 0 !== GV && (lV = GV, (0, iV.e)((0, kV.q)(GV.reason, GV.message)))
-       } catch (FV) {
-         console.warn("Couldn't keep the WebGPU loss's cause", FV)
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(5711),
+       Ri = Ui(1470),
+       Wi = Ui(5753),
+       mi = Ui(1939),
+       li = Ui(1366);
```

#### 46. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1570-L1583` → after: `L847-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L847-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L847-L874) · [Before (L1570-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1570-L1583)

```diff
-       var GV;
-       const FV = null === VV || void 0 === VV || null === (GV = VV.JN) || void 0 === GV ? void 0 : GV.call(VV),
-         kV = null === VV || void 0 === VV ? void 0 : VV.mN();
-       if (void 0 === kV) return;
-       const iV = new Error(kV);
-       return void 0 !== FV && (iV.reason = FV), iV
-     }
- 
-     function IV(VV) {
-       return VV instanceof Error ? VV : void 0
-     }
- 
-     function dV(VV, GV) {
-       return "lost" !== VV && "frames_refused" !== VV ? {} : (0, kV.q)("frames_refused" === VV ? VV : null === GV || void 0 === GV ? void 0 : GV.reason, null === GV || void 0 === GV ? void 0 : GV.message)
+       let {
+         text: ui,
+         shareLabel: Ui
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ri.H)(), [Ii, vi] = (0, Wi.k)(), Si = void 0 !== Ui && (0, Wi.f)();
+       return (0, li.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, li.jsx)("div", {
+           className: "CopyTextRowText",
+           children: ui
+         }), (0, li.jsx)(mi.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             Si ? (0, Wi.j)(ui, {
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1586` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L877) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1586)

```diff
-   41735: (VV, GV, FV) => {
+   39508: (ii, ui, Ui) => {
```

#### 48. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1591-L1627` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L881) · [Before (L1591-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1591-L1627)

```diff
-     var kV = FV(41744);
-     const iV = new WeakSet;
-     const lV = {
-         webgpu: async () => (function() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === VV || iV.has(VV.prototype)) return;
-           iV.add(VV.prototype);
-           const GV = VV.prototype.requestDevice;
-           VV.prototype.requestDevice = function(VV) {
-             var FV;
-             const iV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.requiredLimits) && void 0 !== FV ? FV : {},
-               lV = Object.keys(iV).filter((VV => !(VV in this.limits)));
-             if (0 === lV.length) return GV.call(this, VV);
-             const fV = Object.fromEntries(Object.entries(iV).filter((VV => {
-               let [GV] = VV;
-               return GV in this.limits
- ... (21 more removed lines; see GitHub link above)
+     var ei = Ui(80);
```

#### 49. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1629-L1649` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L883-L888) · [Before (L1629-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1629-L1649)

```diff
-     function yV() {
-       return KV ??= function() {
-         let VV = null;
-         try {
-           var GV, FV, iV;
-           const fV = document.createElement("canvas"),
-             KV = {
-               powerPreference: lV.d
-             };
-           if (VV = null !== (GV = fV.getContext("webgl2", KV)) && void 0 !== GV ? GV : fV.getContext("webgl", KV), !VV) return null;
-           const yV = VV.getExtension("WEBGL_debug_renderer_info");
-           if (!yV) return "unknown";
-           const IV = String(null !== (FV = VV.getParameter(yV.UNMASKED_RENDERER_WEBGL)) && void 0 !== FV ? FV : "");
-           return "" === IV ? "unknown" : (0, kV.m)(String(null !== (iV = VV.getParameter(yV.UNMASKED_VENDOR_WEBGL)) && void 0 !== iV ? iV : ""), IV)
-         } catch {
-           return null
- ... (5 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       (0, ei.useLayoutEffect)((() => {
+         if (!ui) return;
+         const Ui = document.documentElement.classList;
+         return Ui.add(ii), () => {
+           Ui.remove(ii)
```

#### 50. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1651-L1660` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L890) · [Before (L1651-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1651-L1660)

```diff
-       }(), KV
-     }
- 
-     function IV(VV) {
-       const GV = (0, iV.pageOperatingSystem)();
-       return null === GV ? null : function(VV, GV, FV) {
-         const iV = "software_adapter" === VV.reason ? null : VV.adapter,
-           lV = null === iV || "" === iV.vendor ? null : (0, kV.k)(iV.vendor, iV.architecture);
-         return null !== lV && "other_intel" !== lV ? lV : fV.has(GV) ? null : FV()
-       }(VV, GV, yV)
+       }), [ii, ui])
```

#### 51. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1663` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L893) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1663)

```diff
-   39189: (VV, GV, FV) => {
+   39156: (ii, ui, Ui) => {
```

#### 52. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1665-L1667` → after: `L895-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L895-L899) · [Before (L1665-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1665-L1667)

```diff
-       c: () => IV,
-       e: () => MV,
-       f: () => XV
+       d: () => Ri,
+       h: () => ei,
+       i: () => Wi,
+       k: () => li,
+       n: () => mi
```

#### 53. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1669-L1699` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L901-L903) · [Before (L1669-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1669-L1699)

```diff
-     var kV = FV(989),
-       iV = FV(5926),
-       lV = FV(116),
-       fV = FV(825),
-       KV = FV(1072);
-     const yV = new Set;
- 
-     function IV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
-       if (KV.h) return;
-       const GV = (0, lV.pageOperatingSystem)();
-       if ("android" !== GV && "windows" !== GV) return;
-       if ("windows" === GV) {
-         if ((0, KV.e)("webgl_default")) return;
-         return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
-       }
- ... (15 more removed lines; see GitHub link above)
+     const ei = "/index/gift-cards/redeem",
+       Ri = "/index/gift-cards/purchased",
+       Wi = "giftCardRedeem:tooFast";
```

#### 54. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1701-L1702` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L905-L906) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1701-L1702)

```diff
-     function XV(VV, GV) {
-       return "override" === VV ? () => !0 : GV()
+     function mi(ii) {
+       return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
```

#### 55. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1704-L1716` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L908-L909) · [Before (L1704-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1704-L1716)

```diff
-     async function MV() {
-       try {
-         const VV = IV(),
-           GV = navigator.gpu;
-         if (void 0 === VV || void 0 === GV) return !1;
-         const FV = await (0, fV.o)(GV, {
-           seed: !1,
-           compatibility: VV
-         });
-         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
-       } catch (VV) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
-       }
+     const li = {
+       cancellationWaiver: "1"
```

#### 56. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1719` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L912) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1719)

```diff
-   41688: (VV, GV, FV) => {
+   39166: (ii, ui, Ui) => {
```

#### 57. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1721` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L914-L915) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1721)

```diff
-       e: () => KV,
+       c: () => Ri,
+       f: () => li,
```

#### 58. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1724-L1743` → after: `L918-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L918-L920) · [Before (L1724-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1724-L1743)

```diff
-     var kV = FV(829);
-     let iV = !1;
- 
-     function lV() {
-       let VV = null;
-       try {
-         return VV = document.createElement("canvas").getContext("webgl2"), null !== VV
-       } catch {
-         return !1
-       } finally {
-         try {
-           var GV, FV;
-           null === (GV = VV) || void 0 === GV || null === (FV = GV.getExtension("WEBGL_lose_context")) || void 0 === FV || FV.loseContext()
-         } catch {}
-       }
-     }
- ... (4 more removed lines; see GitHub link above)
+     const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       Ri = 16,
+       Wi = 4;
```

#### 59. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1745-L1746` → after: `L922-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L922-L927) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1745-L1746)

```diff
-     function KV() {
-       iV || "visible" !== document.visibilityState || !(0, kV.s)() && !lV() || (iV = !0, document.addEventListener("visibilitychange", fV))
+     function mi(ii) {
+       const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ui.length !== Ri) return null;
+       for (const Ui of ui)
+         if (!ei.includes(Ui)) return null;
+       return ui
```

#### 60. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1749-L1750` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L930-L933) · [Before (L1749-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1749-L1750)

```diff
-     function yV() {
-       return iV || lV()
+     function li(ii) {
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
+       return ui.join("-")
```

#### 61. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1752` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L935-L936) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/286.js#L1752)

```diff
-   }
+   },
+   42712: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L31` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L4-L8) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L4-L31)

```diff
-   39271: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       MAX_BLOCK_ID: () => kV,
-       armourReductionOf: () => PV,
-       clipSizeOf: () => SV,
-       creativeAltNames: () => XG,
-       creativeCategoryOf: () => kG,
-       creativeItemCategories: () => yV,
-       creativeItemCategoryIcons: () => IV,
-       creativeItemIds: () => VG,
-       dashImpulseOf: () => HV,
-       descriptionOf: () => ZV,
-       displayNameOf: () => rV,
-       dropsNothing: () => sV,
-       enchantmentPerksOf: () => hV,
-       gunTypeOf: () => xV,
- ... (12 more removed lines; see GitHub link above)
+   39210: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       h: () => Ri,
+       i: () => ei
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L33-L54` → after: `L10-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L10-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L10-L56) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L33-L54)

```diff
-     const kV = 13186,
-       iV = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       lV = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       fV = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       KV = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       yV = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       IV = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     const ei = 64,
+       Ri = 1e6;
+     class Wi {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(ii, ui) {
+         const Ui = ii - this.timedTotal >>> 0,
+           Wi = ui - this.usTotal >>> 0,
+           mi = this.primed;
+         return this.timedTotal = ii, this.usTotal = ui, this.primed = !0, !(!mi || Ui > ei || Wi > Ui * Ri) && (this.timed = Ui, this.us = Wi, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L56-L60` → after: `L58-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L58-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L58-L118) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L56-L60)

```diff
-     function LV(VV) {
-       let GV = null;
-       return FV => {
-         var kV;
-         return GV ??= (0, XV.F)(VV, 14759), null !== (kV = GV[FV]) && void 0 !== kV ? kV : 0
+     function Zi() {
+       return null !== Di && !(0, Wi.isMobile)()
+     }
+     var Xi = Ui(6357),
+       Qi = Ui(6366),
+       zi = Ui(45);
+     class Yi {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(ii, ui, Ui) {
+         this.windows += ui, this.fpsSum += ii * ui, this.minFps = Math.min(this.minFps, ii), this.masked ||= Ui.masked, Ui.masked || (this.clean += ui, this.cleanFpsSum += ii * ui, this.cleanMinFps = Math.min(this.cleanMinFps, ii)), this.held += Ui.held, this.mainMs += Ui.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L65-L70` → after: `L123-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L123-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L123-L530) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L65-L70)

```diff
-       const kV = LV(VV);
-       let iV = null,
-         lV = [];
-       return VV => {
-         const fV = kV(VV);
-         if (0 !== fV) return null === iV && (iV = GV.split(XV.w), lV = new Array(iV.length)), lV[fV - 1] ??= FV(iV[fV - 1])
+       const {
+         fast: ei,
+         masked: Ri,
+         longFrame: Wi,
+         paced: mi
+       } = ii;
+       return !Wi && (ei && !mi || ui) ? Ri && !Ui ? "hold" : "rise" : Ri ? ii.dropping ? "break" : "hold" : (Wi ? ei || ui : ei && !Ui) ? "hold" : "break"
+     }
+     const fi = di.windowMs,
+       Ni = di.settleMs,
+       yi = di.graceMs,
+       Ki = di.minIntervals,
+       ci = 1e3 * Ki / fi,
+       oi = Math.floor(1e4 / fi),
+       Fi = Ti.backoffMs,
+       xi = Ti.maxMs;
+ ... (392 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L75` → after: `L541-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L541-L544) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L75)

```diff
-       return VV
+       var ui;
+       const Ui = Math.floor(ii + 1e-6),
+         ei = null !== (ui = Li[Ui]) && void 0 !== ui ? ui : "many";
+       return ii - Ui < .001 ? ei : `${ei} plus`
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L79` → after: `L548-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L548-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L548-L557) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L79)

```diff
-       return VV === XV.g ? null : (0, XV.G)(VV)
+       let {
+         fps: ui,
+         targetFps: Ui
+       } = ii;
+       if (null === ui || null === Ui || Ui <= 0) return "fps unread";
+       const {
+         cleanShare: ei,
+         dropShare: Ri
+       } = Ii.e.target;
+       return ui >= Ui * ei ? "fps at target" : ui < Ui * Ri ? "fps dropping" : "fps near target"
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L108-L112` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L561-L565) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L108-L112)

```diff
-       const GV = gV(VV);
-       return null !== GV ? GV : tV(wV, VV, (() => {
-         const GV = (0, dV.f)(VV);
-         return void 0 === GV ? void 0 : (0, XV.M)(GV)
-       }))
+       let {
+         dpr: ui,
+         displayScale: Ui
+       } = ii;
+       return null === Ui ? "display scale none" : Math.abs(ui - Ui) < .001 ? "display scale same" : "display scale zoomed"
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L120` → after: `L568-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L568-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L568-L572) · [Before (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L115-L120)

```diff
-     function ZV(VV) {
-       const GV = YV(VV);
-       return null !== GV ? GV : tV(oV, VV, (() => {
-         var GV;
-         return null !== (GV = (0, XV.J)(rV(VV))) && void 0 !== GV ? GV : void 0
-       }))
+     function Uu() {
+       var ii, ui;
+       if ("undefined" === typeof document) return !1;
+       const Ui = document;
+       return null !== (null !== (ii = null !== (ui = Ui.fullscreenElement) && void 0 !== ui ? ui : Ui.webkitFullscreenElement) && void 0 !== ii ? ii : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L123-L124` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L613-L614) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L123-L124)

```diff
-     function WV(VV) {
-       return qV(VV)
+     function Yu() {
+       return (0, Gi.G)(Ri.c.get("clientEscMenuOptions").pixelScale) * (0, Gi.B)()
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L127-L128` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L617-L618) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L127-L128)

```diff
-     function vV(VV) {
-       return AV(VV)
+     function du() {
+       return (0, Si.d)() || (0, Qi.h)()
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L131-L132` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L621-L627) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L131-L132)

```diff
-     function SV(VV) {
-       return TV(VV)
+     function su() {
+       const ii = Yu(),
+         ui = (0, Gi.q)(ii);
+       return du() ? function(ii, ui) {
+         const Ui = Au(ii, ui) + 1;
+         return ii.slice(Ui < ii.length ? Ui : 0)
+       }(ui, ii) : Ou() ? (0, Pi.m)(ui, ii) : null === (0, Si.k)() ? ui : ui.slice(Au(ui, ii))
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L135-L136` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L630-L631) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L135-L136)

```diff
-     function PV(VV) {
-       return cV(VV)
+     function Ou() {
+       return !du() && (0, Pi.p)() && !(0, Xi.h)()
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L140` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L635) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L140)

```diff
-       return pV(VV)
+       return null === (0, Pi.h)() || du() || (0, Xi.h)() ? null : (0, Pi.d)((0, Gi.q)(ii), ii)
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L143-L144` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L641-L642) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L143-L144)

```diff
-     function nV(VV) {
-       return aV(VV)
+     function gu(ii, ui) {
+       hu.has(ii) || (hu.add(ii), (0, Pu.o)(ui))
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L147-L148` → after: `L646-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L646-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L646-L666) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L147-L148)

```diff
-     function xV(VV) {
-       return BV(VV)
+     function ku() {
+       if (null === ru) {
+         const ii = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: ui,
+             weakKeepShare: Ui
+           } = Ii.e.probe;
+         if (null === ii) ru = {
+           share: (0, vi.g)() ? Ui : 0,
+           byUrl: !1
+         };
+         else {
+           const ei = Number(ii),
+             Ri = 1 === ei ? (0, Wu.f)() ? Ui : ui : ei > .5 && ei < 1 ? ei : 0;
+           0 !== ei && 0 === Ri && console.warn(`?stepProbe=${ii} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ru = {
+             share: Ri,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L151-L152` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L669-L670) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L151-L152)

```diff
-     function sV(VV) {
-       return 0 !== DV(VV)
+     function ju() {
+       return ku().share
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L155-L156` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L673-L674) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L155-L156)

```diff
-     function NV(VV) {
-       return CV(VV)
+     function nu() {
+       return ku().byUrl ? Xu : Zu
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L159-L160` → after: `L677-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L677-L679) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L159-L160)

```diff
-     function zV(VV) {
-       return 0 !== mV(VV)
+     function Vu() {
+       const ii = zi.i.getItem(nu());
+       return "object" !== typeof ii || null === ii || "string" !== typeof ii.gpu ? null : ii
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L164-L167` → after: `L683-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L683-L687) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L164-L167)

```diff
-       const GV = UV(VV);
-       if (void 0 === GV || GV.startsWith(XV.s)) return null === GV || void 0 === GV ? void 0 : GV.slice(XV.s.length);
-       const FV = (0, dV.f)(VV);
-       return void 0 === FV ? void 0 : `${FV}${XV.w}${GV}`
+       return {
+         untilEpochMs: Date.now() + (ii.untilMs - performance.now()),
+         backoffMs: ii.backoffMs,
+         fps: ii.fps
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L171-L172` → after: `L691-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L691-L695) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L171-L172)

```diff
-       var GV;
-       return null !== (GV = JV(VV)) && void 0 !== GV ? GV : MV
+       return void 0 === ii || "number" !== typeof ii.fps ? null : {
+         untilMs: performance.now() + (ii.untilEpochMs - Date.now()),
+         backoffMs: ii.backoffMs,
+         fps: ii.fps
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L178-L182` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L701-L702) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L178-L182)

```diff
-         const VV = [],
-           GV = new XV.A(iV);
-         let FV = 0;
-         for (; !GV.done;) FV += (0, XV.P)(GV.next()), VV.push(FV);
-         QV = Object.freeze(VV)
+         const ii = new URLSearchParams(window.location.search).get("msaa");
+         fu = Ri.c.get("clientEscMenuOptions").antiAliasing && ("0" === ii || "1" !== ii && (!(0, li.h)("antiAliasing") && (0, Wu.f)() || !(0, li.h)("antiAliasing") && (0, Qi.h)()))
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L189-L203` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L708-L714) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L189-L203)

```diff
-       const GV = VG(),
-         FV = function() {
-           if (null === GG) {
-             const VV = new Map,
-               GV = new XV.A(lV);
-             let FV = 0;
-             for (; !GV.done;) FV += (0, XV.P)(GV.next()), VV.set(FV, VV.size);
-             GG = VV
-           }
-           return GG
-         }();
-       return VV.some((VV => FV.has(GV[VV]))) ? VV.sort(((VV, kV) => {
-         var iV, lV;
-         return (null !== (iV = FV.get(GV[VV])) && void 0 !== iV ? iV : 0) - (null !== (lV = FV.get(GV[kV])) && void 0 !== lV ? lV : 0)
-       })) : VV
+       const ui = "number" === typeof ii ? Date.now() - ii : -1;
+       return ui >= 0 && ui < Qu
+     }
+     let Ku = null;
+ 
+     function cu() {
+       return Ku ??= (0, Wi.getDeviceDefaultPixelScale)(), ou(Ku)
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L207` → after: `L718-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L718-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L718-L749) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L207)

```diff
-       return EV(VV)
+       const ui = Ri.c.get("clientEscMenuOptions");
+       return ui.pixelSmoothing && !(0, li.h)("pixelScale") && ui.pixelScale === ii
+     }
+     let Fu = null,
+       xu = 0;
+ 
+     function au() {
+       if (null === Fu || xu !== Yu()) {
+         var ii;
+         xu = Yu();
+         const ui = Number(null !== (ii = new URLSearchParams(window.location.search).get(zu)) && void 0 !== ii ? ii : ""),
+           Ui = su();
+         if (ui > 0 && ui <= 1) Fu = (0, Gi.z)(Ui, Ui[0] / ui);
+         else {
+           const ii = Vu(),
+             ui = Au(Ui, Yu()),
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L212` → after: `L754-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L754-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L754-L807) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L212)

```diff
-       return 0 !== ((null !== (FV = uV(VV)) && void 0 !== FV ? FV : 0) & GV)
+       const ei = ui.indexOf(null !== (Ui = ii.failedUpN) && void 0 !== Ui ? Ui : -1);
+       return ei >= 0 && yu(ii.failedUpAt) ? {
+         step: ei,
+         untilMs: performance.now() + Ii.e.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let Ju = null;
+     const wu = new Mi.d;
+     let Bu = !1,
+       pu = "";
+     const Lu = new Set;
+ 
+     function Cu() {
+       for (const ii of Lu) ii()
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L216` → after: `L811-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L811-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L811-L829) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L216)

```diff
-       return iG(VV, XV.d.OnlyInSearch)
+       return Lu.add(ii), () => {
+         Lu.delete(ii)
+       }
+     }
+ 
+     function GU(ii, ui, Ui) {
+       var Ri;
+       if (null !== Ju || Bu || (0, Wu.j)()) return;
+       const Wi = (0, Ru.g)(ii, ui, Ui);
+       null !== Wi && ((0, Wu.n)(Wi.vendor), (0, Qi.p)(), "" !== Wi.renderer && (0, ei.v)(Wi.vendor, Wi.renderer)), pu = `${ii}:${(null===Wi||void 0===Wi?void 0:Wi.renderer)||(null===Wi||void 0===Wi?void 0:Wi.vendor)||""}`, (null === (Ri = Vu()) || void 0 === Ri ? void 0 : Ri.gpu) … [truncated]
+         gpu: pu
+       }), Fu = null), DU(), XU.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var ii, ui;
+           null === (ii = Tu) || void 0 === ii || ii.stop(), null === (ui = Ju) || void 0 === ui || ui.hidden()
+         } catch (Ui) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L220` → after: `L836-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L836-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L836-L1091) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L220)

```diff
-       return iG(VV, XV.d.OnlyInCategory)
+       SU && dU(ii)
+     }
+ 
+     function DU() {
+       var ii;
+       const ui = null !== (ii = Vu()) && void 0 !== ii ? ii : {
+           gpu: pu
+         },
+         Ui = su();
+       IU = Yu();
+       const ei = au();
+       vU = Ui[0] === (0, Gi.q)(IU)[0] && null === (0, Si.k)(), SU = !(0, Qi.h)();
+       const Ri = function(ii, ui) {
+         return Ou() && (0, Pi.g)((0, Gi.q)(ui), ui) ? ii.length - 1 : null
+       }(Ui, IU);
+       qu = null !== Ri && void 0 !== Ri ? Ri : -1, Tu ??= null === (0, Pi.h)() ? null : new Su;
+ ... (240 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L224` → after: `L1095-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1095-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1095-L1104) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L224)

```diff
-       return iG(VV, XV.d.DevOnly)
+       const ui = {
+         fps: "left" === ii.why ? null : ii.fps,
+         targetFps: ii.targetFps
+       };
+       return void 0 !== ii.evidence && (ui.evidence = ii.evidence), ui
+     }
+ 
+     function YU(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       null !== Ju && Yu() !== IU || XU.note(ii, ui, Ui)
```

#### 28. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L228` → after: `L1108-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1108-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1108-L1120) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L228)

```diff
-       return !iG(VV, XV.d.HiddenByDefault) && void 0
+       zi.i.setItem(nu(), {
+         ...Vu(),
+         ...ii,
+         gpu: pu
+       })
+     }
+     let sU = 0,
+       OU = 0,
+       tU = 0,
+       TU = !1;
+ 
+     function qU() {
+       sU++
```

#### 29. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L231` → after: `L1123-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1123-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1123-L1128) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L231)

```diff
-     function IG(VV, GV, FV, kV) {
+     function hU(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (ZU(), null === Ju) return;
+       ii - tU >= 1e3 && (TU = sU - OU > Ii.e.sceneChange.meshesPerSecond, OU = sU, tU = ii);
+       const Ri = cu(),
+         Wi = XU.lastAuto();
```

#### 30. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L233-L234` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1130-L1132) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L233-L234)

```diff
-       const lV = null !== (iV = uV(VV)) && void 0 !== iV ? iV : 0;
-       return 0 !== (lV & XV.d.DisabledInPublicLobbies) && GV || 0 !== (lV & XV.d.DisabledInProduction) && !0 || !FV || !kV && 0 !== (lV & XV.d.DevOnly)
+       if (null !== Wi && Ri !== Wi && YU("chosen", QU()), lu.d.isHeld() || mu.d.isHeld() || Zi()) return null === (li = Tu) || void 0 === li || li.stop(), void Ju.paused(ii);
+       const Gi = Ui && !document.hidden;
+       null !== Tu && (Gi ? Tu.frame(ii, ui, Ri && Ju.currentStep() === qu) : Tu.stop()), Ju.frame(ii, ui, Gi && Ri, TU || ei > 0 || (0, mi.q)())
```

#### 31. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L239-L250` → after: `L1136-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1136-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1136-L1159) · [Before (L239-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L239-L250)

```diff
-       if (null === dG) {
-         const VV = KV.split(XV.w),
-           GV = new Map,
-           FV = new XV.A(fV);
-         let kV = 0,
-           iV = 0;
-         for (; !FV.done;) {
-           kV += (0, XV.P)(FV.next());
-           const lV = FV.next();
-           GV.set(kV, Object.freeze(VV.slice(iV, iV + lV))), iV += lV
-         }
-         dG = GV
+       var ii, ui;
+       return null !== (ii = null === (ui = Ju) || void 0 === ui ? void 0 : ui.wantsCause()) && void 0 !== ii && ii
+     }
+ 
+     function rU(ii, ui) {
+       var Ui;
+       ii >= 0 && (null === (Ui = Ju) || void 0 === Ui || Ui.mainWork(ii, ui))
+     }
+ 
+     function kU(ii, ui) {
+       wu.read(ii, ui) && null !== Ju && Ju.gpuFrames(wu.timed, wu.us)
+     }
+ 
+     function jU() {
+       if (Bu) return;
+       Bu = !0;
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L252` → after: `L1161-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/287.js#L1161-L1166) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/287.js#L252)

```diff
-       return dG
+       YU("stopped", ii)
+     }
+ 
+     function nU() {
+       var ii;
+       null === (ii = Ju) || void 0 === ii || ii.resized(performance.now())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L8` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L4-L31) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L4-L8)

```diff
-   41500: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => qV,
-       d: () => AV,
-       g: () => cV
+   39328: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       MAX_BLOCK_ID: () => ei,
+       armourReductionOf: () => Ai,
+       clipSizeOf: () => ai,
+       creativeAltNames: () => Du,
+       creativeCategoryOf: () => Wu,
+       creativeItemCategories: () => Gi,
+       creativeItemCategoryIcons: () => Ii,
+       creativeItemIds: () => Uu,
+       dashImpulseOf: () => Mi,
+       descriptionOf: () => oi,
+       displayNameOf: () => ci,
+       dropsNothing: () => wi,
+       enchantmentPerksOf: () => iu,
+       gunTypeOf: () => Ji,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L30` → after: `L33-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L33-L54) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L10-L30)

```diff
-     var kV = FV(41492),
-       iV = FV(6476),
-       lV = FV(41509),
-       fV = FV(6482);
-     const KV = new(FV(41513).d)(new URL(FV.p + FV.u(43), FV.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var yV = FV(1173),
-       IV = FV(116);
-     const dV = 3e4,
-       XV = 1e4;
-     let MV = null,
-       LV = !1,
-       jV = 0;
-     const RV = new Map;
- ... (5 more removed lines; see GitHub link above)
+     const ei = 13186,
+       Ri = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Wi = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       mi = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       li = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Gi = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Ii = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L33-L38` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L57-L61) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L33-L38)

```diff
-       var GV;
-       LV || console.warn(`[loading-character] pictures are taken on the page, as their worker ${VV}`), LV = !0, null === (GV = MV) || void 0 === GV || GV.then((VV => {
-         VV.terminate()
-       }), (() => {})), MV = null;
-       for (const FV of RV.values()) FV("failed");
-       RV.clear()
+       let ui = null;
+       return Ui => {
+         var ei;
+         return ui ??= (0, Si.y)(ii, 14759), null !== (ei = ui[Ui]) && void 0 !== ei ? ei : 0
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L41-L61` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L64-L71) · [Before (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L41-L61)

```diff
-     function wV() {
-       return MV ??= (async () => {
-         const VV = await async function() {
-           return await KV.ready(), KV.start()
-         }(), GV = new Promise(((GV, FV) => {
-           VV.onmessage = FV => {
-             var kV;
-             let {
-               data: iV
-             } = FV;
-             "started" !== iV.type ? "failed" !== iV.type ? (null === (kV = RV.get(iV.id)) || void 0 === kV || kV(iV.url), RV.delete(iV.id)) : YV(`failed a picture (${iV.message})`) : GV(VV)
-           }, VV.onerror = VV => {
-             VV.preventDefault();
-             const GV = VV.message || "its script did not load or run";
-             YV(`stopped (${GV})`), FV(new Error(GV))
-           }
- ... (5 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       const ei = Di(ii);
+       let Ri = null,
+         Wi = [];
+       return ii => {
+         const mi = ei(ii);
+         if (0 !== mi) return null === Ri && (Ri = ui.split(Si.r), Wi = new Array(Ri.length)), Wi[mi - 1] ??= Ui(Ri[mi - 1])
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L71-L77` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L74-L75) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L71-L77)

```diff
-     function tV(VV, GV) {
-       try {
-         performance.measure(VV, {
-           start: GV,
-           end: performance.now()
-         })
-       } catch {}
+     function Xi(ii) {
+       return ii
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L81-L88` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L79) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L81-L88)

```diff
-       const GV = Math.min(VV.width, Math.round(VV.height * iV.f));
-       return {
-         canvas: VV,
-         x: Math.round((VV.width - GV) / 2),
-         width: GV,
-         y: 0,
-         height: VV.height
-       }
+       return ii === Si.f ? null : (0, Si.C)(ii)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L91-L187` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L87-L90) · [Before (L91-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L91-L187)

```diff
-     function AV(VV, GV, FV, iV) {
-       return new Promise((lV => {
-         let KV = !1;
-         const dV = iV => {
-           (0, kV.c)((() => {
-             if (!GV() || !VV.isConnected) return void lV();
-             const kV = qV(VV),
-               MV = TV(kV);
-             if (null === MV) return void lV();
-             if ("tX" === FV.wanted(MV.height)) return FV.tX(), void lV();
-             const oV = (0, fV.j)(),
-               AV = () => {
-                 iV > 1 && GV() ? dV(iV - 1) : lV()
-               },
-               pV = VV => {
-                 const GV = performance.now();
- ... (81 more removed lines; see GitHub link above)
+     function ti(ii, ui, Ui) {
+       Oi !== (0, vi.h)() && (Oi = (0, vi.h)(), di.clear(), si.clear());
+       let ei = ii.get(ui);
+       return void 0 === ei && (ei = Ui(), void 0 !== ei && ii.set(ui, ei)), ei
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L191-L200` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L108-L112) · [Before (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L191-L200)

```diff
-       let {
-         width: GV,
-         height: FV
-       } = VV;
-       if (GV <= 0 || FV <= 0) return null;
-       const kV = Math.min(1, oV / FV);
-       return {
-         width: Math.max(1, Math.round(GV * kV)),
-         height: Math.max(1, Math.round(FV * kV))
-       }
+       const ui = zi(ii);
+       return null !== ui ? ui : ti(di, ii, (() => {
+         const ui = (0, vi.d)(ii);
+         return void 0 === ui ? void 0 : (0, Si.I)(ui)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L205-L217` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L117-L120) · [Before (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L205-L217)

```diff
-       if (null === GV) return null;
-       const {
-         canvas: FV,
-         x: kV,
-         width: iV,
-         y: fV,
-         height: KV
-       } = VV, yV = document.createElement("canvas");
-       yV.width = GV.width, yV.height = GV.height;
-       const IV = yV.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return IV ? (IV.drawImage(FV, kV, fV, iV, KV, 0, 0, yV.width, yV.height), (0, lV.d)(IV.getImageData(0, 0, yV.width, yV.height).data) ? yV.toDataURL("image/webp", .85) : null) : null
+       return null !== ui ? ui : ti(si, ii, (() => {
+         var ui;
+         return null !== (ui = (0, Si.G)(ci(ii))) && void 0 !== ui ? ui : void 0
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L219-L220` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L122) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L219-L220)

```diff
-   },
-   41509: (VV, GV, FV) => {
+ 
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L222-L224` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L124) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L222-L224)

```diff
-       for (let GV = 3; GV < VV.length; GV += 4)
-         if (0 !== VV[GV]) return !0;
-       return !1
+       return Ti(ii)
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L239-L243` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L128) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L239-L243)

```diff
-       var GV;
-       return {
-         ...iV.e.store,
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
-       }
+       return qi(ii)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L246-L271` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L131-L132) · [Before (L246-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L246-L271)

```diff
-     function fV(VV, GV) {
-       VV instanceof Promise ? VV.then(GV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : GV(VV)
-     }
-     class KV {
-       constructor(VV) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
-       }
-       show(VV) {
-         var GV;
-         this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
-       }
-       resize(VV, GV) {
- ... (10 more removed lines; see GitHub link above)
+     function ai(ii) {
+       return gi(ii)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L273-L356` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L134-L136) · [Before (L273-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L273-L356)

```diff
-     class yV {
-       constructor(VV) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
-           if (this.closed) VV.close();
-           else {
-             this.opened = VV, null !== this.size && VV.resize(...this.size);
-             for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
-             null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var VV, GV;
- ... (68 more removed lines; see GitHub link above)
+ 
+     function Ai(ii) {
+       return ri(ii)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L358-L392` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L138-L140) · [Before (L358-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L358-L392)

```diff
-     const IV = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(VV) {
-         this.host = VV
-       }
-       setDefaultHost(VV) {
-         this.makeDefault = VV
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Mi(ii) {
+       return ki(ii)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L394-L424` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L142-L144) · [Before (L394-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L394-L424)

```diff
-   },
-   39350: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV.b,
-       e: () => lV,
-       f: () => kV.c
-     });
-     var kV = FV(39353);
-     class iV {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(VV) {
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
-           if (GV === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function bi(ii) {
+       return ji(ii)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L428` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L148) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L428)

```diff
-       return kV.c.openMobLineup(VV)
+       return ni(ii)
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L464-L469` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L151-L152) · [Before (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L464-L469)

```diff
-     function wV() {
-       0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
-       let VV = !1;
-       return () => {
-         VV || (VV = !0, IV--)
-       }
+     function wi(ii) {
+       return 0 !== Hi(ii)
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L472-L484` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L155-L156) · [Before (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L472-L484)

```diff
-     function oV() {
-       var VV;
-       let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
-         FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       IV + dV.length === 0 && (XV = !1);
-       const kV = {
-         fps: GV,
-         costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
-       };
-       return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
-         const VV = dV.indexOf(kV);
-         VV >= 0 && dV.splice(VV, 1)
-       }
+     function Bi(ii) {
+       return Ei(ii)
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L488` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L160) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L488)

```diff
-       VV && !MV && (MV = !0, LV = performance.now())
+       return 0 !== Vi(ii)
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L491-L492` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L163-L167) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L491-L492)

```diff
-     function tV() {
-       return LV
+     function Ci(ii) {
+       const ui = fi(ii);
+       if (void 0 === ui || ui.startsWith(Si.n)) return null === ui || void 0 === ui ? void 0 : ui.slice(Si.n.length);
+       const Ui = (0, vi.d)(ii);
+       return void 0 === Ui ? void 0 : `${Ui}${Si.r}${ui}`
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L496` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L171-L172) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L496)

```diff
-       jV = VV
+       var ui;
+       return null !== (ui = Ni(ii)) && void 0 !== ui ? ui : Pi
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L504` → after: `L189-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L189-L203) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L504)

```diff
-       XV = VV
+       const ui = Uu(),
+         Ui = function() {
+           if (null === eu) {
+             const ii = new Map,
+               ui = new Si.s(Wi);
+             let Ui = 0;
+             for (; !ui.done;) Ui += (0, Si.K)(ui.next()), ii.set(Ui, ii.size);
+             eu = ii
+           }
+           return eu
+         }();
+       return ii.some((ii => Ui.has(ui[ii]))) ? ii.sort(((ii, ei) => {
+         var Ri, Wi;
+         return (null !== (Ri = Ui.get(ui[ii])) && void 0 !== Ri ? Ri : 0) - (null !== (Wi = Ui.get(ui[ei])) && void 0 !== Wi ? Wi : 0)
+       })) : ii
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L507-L508` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L206-L207) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L507-L508)

```diff
-     function cV() {
-       return IV > 0
+     function Wu(ii) {
+       return yi(ii)
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L511-L518` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L210-L212) · [Before (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L511-L518)

```diff
-     function pV(VV) {
-       if ((0, kV.b)(VV), IV + dV.length > 0) {
-         const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
-         if (XV || VV - RV < function(VV, GV) {
-             return Math.max(1e3 / VV, fV * GV)
-           }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
-       }
-       return RV = VV, !0
+     function mu(ii, ui) {
+       var Ui;
+       return 0 !== ((null !== (Ui = Ki(ii)) && void 0 !== Ui ? Ui : 0) & ui)
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L522` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L216) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L522)

```diff
-       return VV.costAware
+       return mu(ii, Si.c.OnlyInSearch)
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L525-L526` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L219-L220) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L525-L526)

```diff
-     function BV() {
-       return 0 === IV && dV.length > 0 && dV.every(aV)
+     function Gu(ii) {
+       return mu(ii, Si.c.OnlyInCategory)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L529-L535` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L223-L224) · [Before (L529-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L529-L535)

```diff
-     function mV() {
-       const VV = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
+     function Iu(ii) {
+       return mu(ii, Si.c.DevOnly)
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L539-L541` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L228) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L539-L541)

```diff
-       return eV.push(VV), () => {
-         eV = eV.filter((GV => GV !== VV))
-       }
+       return !mu(ii, Si.c.HiddenByDefault) && void 0
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L544-L554` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L231-L234) · [Before (L544-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L544-L554)

```diff
-     function CV(VV) {
-       BV() && (gV.push(VV), gV.length > KV && gV.shift());
-       for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
-       if (0 === eV.length) return;
-       const GV = eV;
-       eV = [];
-       for (const kV of GV) try {
-         kV()
-       } catch (FV) {
-         console.warn("[bloxd-previews] an after-draw callback threw", FV)
-       }
+     function Su(ii, ui, Ui, ei) {
+       var Ri;
+       const Wi = null !== (Ri = Ki(ii)) && void 0 !== Ri ? Ri : 0;
+       return 0 !== (Wi & Si.c.DisabledInPublicLobbies) && ui || 0 !== (Wi & Si.c.DisabledInProduction) && !0 || !Ui || !ei && 0 !== (Wi & Si.c.DevOnly)
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L556-L634` → after: `L236-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L236-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/288.js#L236-L248) · [Before (L556-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/288.js#L556-L634)

```diff
-   },
-   41513: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV
-     });
-     const kV = {
-       wait: function(VV) {
-         return new Promise((GV => {
-           setTimeout(GV, VV)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class iV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let Pu = null;
+ 
+     function Du() {
+       if (null === Pu) {
+         const ii = li.split(Si.r),
+           ui = new Map,
+           Ui = new Si.s(mi);
+         let ei = 0,
+           Ri = 0;
+         for (; !Ui.done;) {
+           ei += (0, Si.K)(Ui.next());
+           const Wi = Ui.next();
+           ui.set(ei, Object.freeze(ii.slice(Ri, Ri + Wi))), Ri += Wi
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   42065: (VV, GV, FV) => {
+   41600: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L94` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L235-L236) · [Before (L8-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L8-L94)

```diff
-     var kV = FV(76),
-       iV = FV(5753);
- 
-     function lV(VV, GV, FV) {
-       const lV = (0, kV.useRef)(null),
-         {
-           width: fV,
-           height: KV
-         } = (0, iV.d)(VV);
-       (0, kV.useEffect)((() => {
-         const FV = GV(VV.current);
-         return lV.current = FV, () => {
-           FV.close(), lV.current = null
-         }
-       }), [VV, GV]), (0, kV.useEffect)((() => {
-         fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
- ... (71 more removed lines; see GitHub link above)
+     var ei = Ui(2067),
+       Ri = Ui(4785);
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L100` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L242) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L100)

```diff
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L201` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L343) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L201)

```diff
-         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
+         } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L253` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L395) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L253)

```diff
-   39350: (VV, GV, FV) => {
+   39387: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L255` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L397) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L255)

```diff
-       d: () => kV.b,
+       d: () => ei.c,
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L257` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L399) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L257)

```diff
-       f: () => kV.c
+       i: () => ei.e
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L259` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L401) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L259)

```diff
-     var kV = FV(39353);
+     var ei = Ui(39391);
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L265-L266` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L407-L408) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L265-L266)

```diff
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
+         return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
+           const ui = ei.e.hostNow();
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L286-L288` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L428-L430) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L286-L288)

```diff
-       return kV.c.openMobLineup(VV)
-     }
-     kV.c.setDefaultHost((() => new iV))
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L290-L292` → after: `L432-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L432-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L432-L445) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L290-L292)

```diff
-   67917: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       FrontlineMvpLineup: () => dV
+   41589: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => ti,
+       E: () => qi,
+       e: () => Hi,
+       g: () => di,
+       i: () => Vi,
+       m: () => gi,
+       n: () => Oi,
+       q: () => Ti,
+       r: () => si,
+       s: () => Ei,
+       t: () => ri,
+       x: () => ki
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L294-L317` → after: `L447-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L447-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L447-L629) · [Before (L294-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L294-L317)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(39350),
-       KV = FV(42049),
-       yV = FV(42065),
-       IV = FV(1444);
-     const dV = (0, kV.memo)((function(VV) {
-       let {
-         players: GV,
-         className: FV
-       } = VV;
-       const iV = (0, kV.useRef)(null),
-         dV = (0, kV.useMemo)((() => GV.map((VV => {
-           let {
-             cosmetics: GV,
- ... (8 more removed lines; see GitHub link above)
+     var ei = Ui(7442);
+     const Ri = 30,
+       Wi = 4,
+       mi = 10,
+       li = 5,
+       Gi = 3;
+     let Ii = 0,
+       vi = [],
+       Si = !1,
+       Pi = !1,
+       Di = null,
+       Zi = !1,
+       Xi = Number.NEGATIVE_INFINITY,
+       Qi = [],
+       zi = [],
+       Yi = [];
+ ... (167 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L319-L345` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/289.js#L631-L637) · [Before (L319-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/289.js#L319-L345)

```diff
-         }))), [GV]),
-         XV = function(VV) {
-           const [GV, FV] = (0, kV.useState)([]);
-           return (0, kV.useEffect)((() => {
-             FV(VV.map((() => !1)));
-             const GV = VV.map(((VV, GV) => {
-               let {
-                 showAfterMs: kV
-               } = VV;
-               return window.setTimeout((() => {
-                 FV((VV => VV.map(((VV, FV) => VV || FV === GV))))
-               }), kV)
-             }));
-             return () => {
-               for (const VV of GV) window.clearTimeout(VV)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(ei), ui.removeEventListener("abort", Wi)
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L4-L38)

```diff
-   67926: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       MobPreview: () => XV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(42065),
-       KV = FV(39350),
-       yV = FV(42049),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       return KV.f.openMob(VV)
-     }
-     const XV = (0, kV.memo)((function(VV) {
- ... (19 more removed lines; see GitHub link above)
+   42167: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L40-L43` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L6-L9) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L40-L43)

```diff
-       e: () => lV
-     });
-     var kV = FV(76),
-       iV = FV(5753);
+       d: () => Wi
+     });
+     var ei = Ui(80),
+       Ri = Ui(6035);
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L16) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L50)

```diff
-         } = (0, iV.d)(VV);
+         } = (0, Ri.b)(ii);
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L63` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L29) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L63)

```diff
-   42049: (VV, GV, FV) => {
+   42145: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L65` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L31) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L65)

```diff
-       d: () => MV,
+       b: () => Pi,
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L67-L70` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L33-L36) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L67-L70)

```diff
-       g: () => yV
-     });
-     var kV = FV(42060),
-       iV = FV(42055);
+       j: () => Gi
+     });
+     var ei = Ui(42159),
+       Ri = Ui(42154);
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L43-L44) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L77-L78)

```diff
-           xV: "catmull-rom-spline",
-           point: [FV, kV, iV + (.5 === VV ? GV : 0)]
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L85)

```diff
-         vV: 3200,
+         Ne: 3200,
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L53) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L87)

```diff
-         PV: {
+         Ke: {
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L58) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L92)

```diff
-                 xV: "catmull-rom-spline",
+                 Fe: "catmull-rom-spline",
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L67) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L101)

```diff
-                 xV: "catmull-rom-spline",
+                 Fe: "catmull-rom-spline",
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L116` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L82) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L116)

```diff
-       yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L119-L120` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L85-L86) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L119-L120)

```diff
-       XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
-       MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L122` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L88) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L122)

```diff
-   39353: (VV, GV, FV) => {
+   39391: (ii, ui, Ui) => {
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L124-L128` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L90-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L90-L94) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L124-L128)

```diff
-       b: () => lV,
-       c: () => IV
-     });
-     var kV = FV(2099),
-       iV = FV(4554);
+       c: () => Wi,
+       e: () => Ii
+     });
+     var ei = Ui(2067),
+       Ri = Ui(4785);
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L134` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L100) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L134)

```diff
-         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L235` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L201) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L235)

```diff
-         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
+         } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L287` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L253) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L287)

```diff
-   39350: (VV, GV, FV) => {
+   39387: (ii, ui, Ui) => {
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L289` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L255) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L289)

```diff
-       d: () => kV.b,
+       d: () => ei.c,
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L291-L293` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L257-L259) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L291-L293)

```diff
-       f: () => kV.c
-     });
-     var kV = FV(39353);
+       i: () => ei.e
+     });
+     var ei = Ui(39391);
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L299-L300` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L265-L266) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L299-L300)

```diff
-         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
-           const GV = kV.c.hostNow();
+         return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
+           const ui = ei.e.hostNow();
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L286-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L286-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/290.js#L286-L345) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       return kV.c.openMobLineup(VV)
-     }
-     kV.c.setDefaultHost((() => new iV))
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
+   },
+   68060: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FrontlineMvpLineup: () => vi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(39387),
+       li = Ui(42145),
+       Gi = Ui(42167),
+       Ii = Ui(1366);
+     const vi = (0, ei.memo)((function(ii) {
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   42012: (VV, GV, FV) => {
+   68065: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L13` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L6-L14) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L6-L13)

```diff
-       default: () => fG
-     });
-     var kV = FV(76),
-       iV = FV(2054);
-     const lV = "newPlayerDeal",
-       fV = 36e5,
-       KV = [4, 12, 20, 20, 30];
-     const yV = 12 * fV;
+       MobPreview: () => Si
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(42167),
+       li = Ui(39387),
+       Gi = Ui(42145),
+       Ii = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L16-L17` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L17-L43) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L16-L17)

```diff
-       return VV - yV
-     }
+       return li.i.openMob(ii)
+     }
+     const Si = (0, ei.memo)((function(ii) {
+       let {
+         mobType: ui,
+         variation: Ui = null,
+         animation: Ri = Gi.j,
+         className: li
+       } = ii;
+       const Si = (0, ei.useRef)(null),
+         Pi = (0, ei.useMemo)((() => ({
+           mobType: ui,
+           variation: Ui,
+           animation: Ri
+         })), [ui, Ui, Ri]);
+       return (0, mi.d)(Si, vi, Pi), (0, Ii.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L20-L22` → after: `L46-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L46-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L46-L70) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L20-L22)

```diff
-       const kV = IV(FV);
-       return GV >= kV && GV < FV && (null === VV.lastShownAt || VV.lastShownAt < kV)
-     }
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
+         }
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+       }), [mi, li]), (0, ei.useEffect)((() => {
+         Wi.current.show(Ui)
+       }), [Ui])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L25-L63` → after: `L73-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L73-L128) · [Before (L25-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L25-L63)

```diff
-       const {
-         arrival: FV,
-         now: kV,
-         endsAt: iV,
-         playedOnDevice: lV
-       } = GV;
-       return !(kV >= iV || !lV) && (!(!dV(VV, kV, iV) && 0 !== VV.shownCount && null !== VV.lastShownAt) || "open" === FV && kV - VV.lastShownAt >= (yV = VV.shownCount, KV[Math.min(Math.max(yV, 1), KV.length) - 1] * fV));
-       var yV
-     }
-     var MV = FV(481),
-       LV = FV(1996),
-       jV = FV(21),
-       RV = FV(2208),
-       eV = FV(2727),
-       gV = FV(4801),
-       YV = FV(4808),
- ... (23 more removed lines; see GitHub link above)
+       let [Ui, ei, Ri] = ii;
+       return [0, .5, 1].map((ii => ({
+         timeFraction: ii,
+         rotation: {
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
+         }
+       })))
+     }
+ 
+     function mi(ii, ui, Ui) {
+       return {
+         Ne: 3200,
+         loop: !0,
+         Ke: {
+           Root: {
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L66-L115` → after: `L131-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L131-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L131-L172) · [Before (L66-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L66-L115)

```diff
-       let {
-         shownView: GV,
-         close: FV,
-         shownAt: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, JV.D)(), fV = (0, CV.U)(), {
-         purchaseUnderWay: KV,
-         notice: yV,
-         needsLogin: IV,
-         buyPack: dV
-       } = (0, vV.f)("popup", (() => {
-         FV(!1)
-       })), XV = null === fV;
-       (0, kV.useEffect)((() => {
- ... (34 more removed lines; see GitHub link above)
+       var ui;
+       return {
+         ...Ri.e.store,
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
+       }
+     }
+ 
+     function mi(ii, ui) {
+       ii instanceof Promise ? ii.then(ui).catch((ii => {
+         console.error("Couldn't open the preview", ii)
+       })) : ui(ii)
+     }
+     class li {
+       constructor(ii) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
+           this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L117-L131` → after: `L174-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L174-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L174-L316) · [Before (L117-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L117-L131)

```diff
-         }), (0, SV.jsx)(rV.b, {
-           notice: yV,
-           className: "SmallTextBold NewPlayerDealNotice",
-           boxed: !0
-         }), (0, SV.jsx)(EV.e, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             LV((() => {
-               FV(!0)
-             }))
-           },
-           children: lV("newPlayerDeal:noThanks")
-         })]
-       })
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var ii, ui;
+         return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
+       }
+       setCosmetic(ii, ui) {
+         var Ui;
+         this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
+       }
+       setNametag(ii) {
+         var ui;
+         null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
+ ... (127 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L135-L700` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/291.js#L320-L323) · [Before (L135-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/291.js#L135-L700)

```diff
-       let {
-         arm: GV,
-         children: FV
-       } = VV;
-       return (0, kV.useEffect)((() => {
-         (0, CV.N)(!0)
-       }), []), (0, CV.V)(GV, "popup"), FV
-     }
- 
-     function nV(VV) {
-       let GV = null;
-       const FV = {
-         current: 1 / 0
-       };
-       let kV = () => {};
-       tV.NotificationProvider.showCustomPopup({
- ... (550 more removed lines; see GitHub link above)
+       return ei.e.openMobLineup(ii)
+     }
+     ei.e.setDefaultHost((() => new Ri))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/292.js#L4-L399) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   39427: (VV, GV, FV) => {
+   42103: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Gu
+     });
+     var ei = Ui(80),
+       Ri = Ui(2020);
+     const Wi = "newPlayerDeal",
+       mi = 36e5,
+       li = [4, 12, 20, 20, 30];
+     const Gi = 12 * mi;
+ 
+     function Ii(ii) {
+       return ii - Gi
+     }
+ 
+     function vi(ii, ui, Ui) {
+ ... (380 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/292.js#L401-L402) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/292.js#L6)

```diff
-       d: () => kV
+       d: () => Xi,
+       g: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L9` → after: `L404-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L404-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/292.js#L404-L700) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/292.js#L8-L9)

```diff
-     const kV = 10
-   }
+     Ui(39448);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(1939),
+       Ii = Ui(4933),
+       vi = Ui(1845),
+       Si = Ui(4469),
+       Pi = Ui(5280),
+       Di = Ui(3240),
+       Zi = Ui(1366);
+ 
+     function Xi(ii) {
+       let {
+ ... (281 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/293.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/293.js#L2)

```diff
- export const ids = [292, 293, 314];
+ export const ids = [293];
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L498` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/293.js#L4-L498)

```diff
-   41930: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       g: () => LV,
-       i: () => RV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(41970),
-       yV = FV(1565),
-       IV = FV(41933),
-       dV = FV(41961),
-       XV = FV(1444);
- 
- ... (479 more removed lines; see GitHub link above)
+   39455: (ii, ui, Ui) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [292, 294];
+ export const ids = [293, 294, 316];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L4-L11)

```diff
-   44367: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       GameAchievementsPanel: () => mV,
-       default: () => BV
-     });
-     FV(41924);
-     var kV = FV(76),
-       iV = FV(1414),
+   42026: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Qi,
+       f: () => Di,
+       i: () => Xi
+     });
+     var ei = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L13-L29` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L12-L18) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L13-L29)

```diff
-       fV = FV(1387),
-       KV = FV(41940),
-       yV = FV(44388),
-       IV = FV(1565),
-       dV = FV(44374),
-       XV = FV(1649),
-       MV = FV(1979),
-       LV = FV(1897),
-       jV = FV(44403),
-       RV = FV(44435),
-       eV = (FV(44444), FV(4500)),
-       gV = FV(41933),
-       YV = FV(44450),
-       wV = FV(44455),
-       oV = FV(44465),
-       OV = FV(41961),
- ... (1 more removed lines; see GitHub link above)
+       Wi = Ui(4724),
+       mi = Ui(42039),
+       li = Ui(42062),
+       Gi = Ui(1470),
+       Ii = Ui(42034),
+       vi = Ui(42056),
+       Si = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L22-L23) · [Before (L33-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L33-L50)

```diff
-         view: GV,
-         className: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, IV.D)(), iV = (0, OV.r)(kV, GV);
-       return null !== iV && (0, tV.jsx)("span", {
-         className: lV()("AchievementProgressNote", FV),
-         title: kV("achievements:progressLimitDetail"),
-         children: iV
-       })
-     }
-     var AV = FV(44462);
- 
-     function TV(VV) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+         achievementKey: ui,
+         unlockedAt: Ui
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L55-L62` → after: `L28-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L28-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L28-L97) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L55-L62)

```diff
-       } = (0, IV.D)(), fV = null === GV.unlockedAt, KV = (0, OV.l)(kV, GV), yV = fV || GV.toClaim ? (0, OV.I)(kV, iV.code, GV.xp) : null, dV = FV.rarities.get(GV.key), MV = (0, wV.i)(kV, iV.code, GV, Date.now()), jV = null === FV.claims && GV.scope !== eV.V ? kV("achievements:cla … [truncated]
-         game: (0, OV.t)(kV, GV.scope)
-       }) : kV("achievements:toClaimTag");
-       return (0, tV.jsxs)(XV.e, {
-         level: 2,
-         surface: fV ? "panel" : "card",
-         className: lV()("AchievementRow", (0, YV.h)(GV.difficulty), {
-           Locked: fV
+       } = (0, Gi.H)(), li = (0, Wi.k)(ui), Pi = mi.g.getDefinition(ui);
+       if (!li || !Pi) return null;
+       const Di = null === Ui ? Pi.title : `${Pi.title}\n${ei("achievements:unlockedOn",{date:(0,vi.e)(Ri.code,Ui)})}`;
+       return (0, Si.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Di,
+         children: (0, Si.jsx)(Ii.c, {
+           scope: li.scope,
+           id: li.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function Di(ii) {
+       var ui;
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L64-L79` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L99-L110) · [Before (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L64-L79)

```diff
-         children: [(0, tV.jsx)(gV.d, {
-           className: "AchievementRowIcon",
-           scope: GV.scope,
-           id: GV.id,
-           locked: fV,
-           hidden: GV.hidden
-         }), (0, tV.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, tV.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, tV.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, OV.x)(kV, GV), GV.tier && (0, tV.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, OV.v)(kV, GV.tier),
-                 children: `${(0,AV.y)(GV.tier.index)}/${(0,AV.y)(GV.tier.count)}`
+         children: Array.from({
+           length: ei ? li.e : Gi.length
+         }, ((ii, ui) => {
+           const ei = ui < Gi.length ? Gi[ui] : null,
+             li = null === ei ? null : mi.g.getDefinition(ei),
+             Ii = (0, Si.jsxs)(Si.Fragment, {
+               children: [null !== ei && (0, Si.jsx)(Pi, {
+                 achievementKey: ei,
+                 unlockedAt: null
+               }), !Ui && li && (0, Si.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+                 children: li.title
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L81-L88` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L112-L119) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L81-L88)

```diff
-             }), null !== yV && (0, tV.jsx)("span", {
-               className: "AchievementRowXp",
-               children: yV
-             }), (0, tV.jsx)(YV.d, {
-               difficulty: GV.difficulty
-             })]
-           }), KV && (0, tV.jsx)("span", {
-             className: "AchievementRowDescription",
+             });
+           return Wi && null !== ei && li ? (0, Si.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": li.title,
+             onClick: () => {
+               Wi(ei)
+             },
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L90-L117` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L121-L127) · [Before (L90-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L90-L117)

```diff
-           }), (0, tV.jsx)(qV, {
-             view: GV
-           }), (0, tV.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [GV.progress && (0, tV.jsx)(RV.e, {
-               value: GV.progress.value,
-               target: GV.progress.target
-             }), !fV && (0, tV.jsx)("span", {
-               children: kV("achievements:unlockedOn", {
-                 date: (0, OV.e)(iV.code, GV.unlockedAt)
-               })
-             }), GV.toClaim && (0, tV.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: jV
-             }), null !== MV && (0, tV.jsx)("span", {
-               children: MV
- ... (12 more removed lines; see GitHub link above)
+           }, ei) : (0, Si.jsx)("div", {
+             className: Ri()("AchievementShowcaseSlot", {
+               Empty: null === li
+             }),
+             children: Ii
+           }, null !== ei && void 0 !== ei ? ei : `empty${ui}`)
+         }))
```
