# Changed — Bundle Modifications Report (Part 014 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `14 / 82` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L50-L85` → after: `L38-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L38-L86) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L50-L85)

```diff
-       const [os] = (0, ks.useState)((() => Hs++)), [Es, Ps] = (0, ks.useState)(!1);
-       if (Es) return null;
-       const Os = `AchievementArtOutline${os}${ts?"Silhouette":""}`;
-       return (0, xs.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, xs.jsxs)("filter", {
-           id: Os,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, xs.jsx)("feComponentTransfer", {
-             in: ts ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, xs.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (20 more removed lines; see GitHub link above)
+       const fb = lb[Lb];
+       return (0, ab.jsxs)("div", {
+         className: Hb()("GiftBox", `GiftBoxWrap_${Lb}`, Qb),
+         ref: Yb,
+         children: [(0, ab.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, ab.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: Vb,
+           children: [(0, ab.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, ab.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [fb && (0, ab.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: fb
+ ... (33 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L87-L90` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L88-L90) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L87-L90)

```diff
-           }) : (0, xs.jsx)("feComposite", {
-             in: "art",
-             in2: "outline",
-             operator: "over"
+           }), (0, ab.jsx)("div", {
+             className: "GiftBoxSeam",
+             ref: rb
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L103-L155` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L95-L97) · [Before (L103-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L103-L155)

```diff
-     const Ms = (0, ks.memo)((function(ss) {
-       let {
-         scope: Cs,
-         id: ts,
-         locked: ks,
-         hidden: os = !1,
-         lockBadge: zs = !0,
-         className: hs
-       } = ss;
-       const Ds = qs(os ? null : Cs),
-         fs = Ds && Object.hasOwn(Ds, ts) ? Ds[ts] : null,
-         Hs = os ? null : function(ss, Cs) {
-           var ts, ks;
-           return null !== (ts = null === (ks = Ps.c.getDefinition((0, Os.e)(ss, Cs))) || void 0 === ks ? void 0 : ks.category) && void 0 !== ts ? ts : null
-         }(Cs, ts);
-       return (0, xs.jsxs)("span", {
- ... (37 more removed lines; see GitHub link above)
+     var sb = Qb(5835),
+       xb = Qb(4466),
+       zb = Qb(3612);
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L157-L175` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L99-L106) · [Before (L157-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L157-L175)

```diff
-     function Ds(ss) {
-       let {
-         achievementKey: Cs,
-         unlockedAt: ts
-       } = ss;
-       const {
-         t: ks,
-         selectedLanguage: os
-       } = (0, zs.F)(), Os = (0, Es.j)(Cs), Ds = Ps.c.getDefinition(Cs);
-       if (!Os || !Ds) return null;
-       const qs = null === ts ? Ds.title : `${Ds.title}\n${ks("achievements:unlockedOn",{date:(0,ps.d)(os.code,ts)})}`;
-       return (0, xs.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: qs,
-         children: (0, xs.jsx)(hs.e, {
-           scope: Os.scope,
- ... (3 more removed lines; see GitHub link above)
+     function Pb(bb, Lb) {
+       const [Qb] = Lb.cosmeticPacks;
+       return void 0 !== Qb ? (0, zb.e)(Qb) : Lb.superDays > 0 ? bb("paymentHistory:superRankDays", {
+         count: Lb.superDays
+       }) : Lb.hyperDays > 0 ? bb("paymentHistory:hyperRankDays", {
+         count: Lb.hyperDays
+       }) : bb("paymentHistory:premiumCurrency", {
+         count: Lb.premiumCurrency
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L180-L182` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L111) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L180-L182)

```diff
-       let {
-         unlock: Cs
-       } = ss;
+       var Lb, Qb;
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L185-L194` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L114-L117) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L185-L194)

```diff
-       } = (0, zs.F)();
-       return null !== Cs.achKey ? (0, xs.jsx)(Ds, {
-         achievementKey: Cs.achKey,
-         unlockedAt: Cs.achUnlockedAt
-       }) : (0, xs.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: ts("achievements:secretTitle"),
-         children: (0, xs.jsx)(fs, {
-           scope: Cs.achScope
-         })
+       } = (0, Sb.F)(), Vb = (0, xb.i)(null !== (Lb = bb.message) && void 0 !== Lb ? Lb : "");
+       return null === Vb ? null : Yb(Vb.key, {
+         name: bb.recipientName,
+         tier: null !== (Qb = bb.tierLabel) && void 0 !== Qb ? Qb : ""
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L200` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L123-L124) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L200)

```diff
-         scope: Cs
+         gift: Lb,
+         shown: Qb
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L202-L206` → after: `L126-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L126-L142) · [Before (L202-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L202-L206)

```diff
-       return (0, xs.jsx)(hs.e, {
-         scope: Cs,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: Yb
+       } = (0, Sb.F)(), Vb = gb(Lb);
+       return (0, ab.jsxs)("div", {
+         className: Hb()("GiftOpeningCard", {
+           GiftOpeningCardShown: Qb
+         }),
+         children: [(0, ab.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Pb(Yb, Lb.items)
+         }), null !== Vb && (0, ab.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: Vb
+         }), (0, ab.jsx)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: Lb.senderName
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L216-L218` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L148) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L216-L218)

```diff
-         showcase: Cs,
-         compact: ts = !1,
-         showsEmptySlots: ks = !1
+         gift: Lb
```

#### 15. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L221-L242` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L151-L153) · [Before (L221-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L221-L242)

```diff
-       return (0, xs.jsx)("div", {
-         className: os()("AchievementShowcaseBanner", {
-           Compact: ts
-         }),
-         children: Array.from({
-           length: ks ? Os.h : Es.length
-         }, ((ss, Cs) => {
-           const ks = Cs < Es.length ? Es[Cs] : null,
-             Os = null === ks ? null : Ps.c.getDefinition(ks);
-           return (0, xs.jsxs)("div", {
-             className: os()("AchievementShowcaseSlot", {
-               Empty: null === Os
-             }),
-             children: [null !== ks && (0, xs.jsx)(Ds, {
-               achievementKey: ks,
-               unlockedAt: null
- ... (6 more removed lines; see GitHub link above)
+       return null === Qb ? null : (0, ab.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Qb}"`
```

#### 16. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L263-L274` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L159-L163) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L263-L274)

```diff
-         player: Cs
-       } = ss;
-       const ts = (0, zs.i)((0, zs.e)(Cs));
-       return "loaded" === ts.status && null !== ts.response.achView && (0, hs.q)(ts.response.achView, !1) ? (0, ps.jsx)(Ds, {
-         view: ts.response.achView
-       }) : null
-     }
- 
-     function Ds(ss) {
-       var Cs;
-       let {
-         view: ts
+         gift: Lb,
+         preview: Qb,
+         analyticsValue: Yb,
+         onReplay: Vb,
+         onClose: Hb
```

#### 17. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L277-L281` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L166-L169) · [Before (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L277-L281)

```diff
-         t: zs,
-         selectedLanguage: hs
-       } = (0, os.F)();
-       if (!ks.e && 0 === ts.achShowcase.length) return null;
-       const xs = (0, ks.k)(null !== (Cs = ts.achXp) && void 0 !== Cs ? Cs : 0);
+         t: mb
+       } = (0, Sb.F)(), {
+         gameState: Ab
+       } = (0, rb.m)(["gameState"]), Xb = !Qb && Lb.items.cosmeticPacks.length > 0 && !(0, rb.e)(Ab);
```

#### 18. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L283-L288` → after: `L171-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L171-L187) · [Before (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L283-L288)

```diff
-         className: "ProfileCardAchievements",
-         children: [ks.e && (0, ps.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, Os.R)(zs, hs.code, xs),
-           style: {
-             color: (0, ks.g)(xs.level)
+         className: "GiftOpeningButtons",
+         children: [Qb && (0, ab.jsxs)(Fb.e, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: Vb,
+           children: [(0, ab.jsx)(wb.b, {
+             name: "rotate-right"
+           }), " ", mb("giftOpening:replay")]
+         }), Xb && (0, ab.jsx)(Fb.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, fb.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: Yb
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L290-L297` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L189-L195) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L290-L297)

```diff
-           children: [(0, ps.jsx)(Es.c, {
-             name: "trophy"
-           }), zs("achievements:accountLevel", {
-             level: xs.level.toLocaleString(hs.code)
-           })]
-         }), (0, ps.jsx)(Ps.d, {
-           showcase: ts.achShowcase,
-           compact: !0
+           children: mb("general:customize")
+         }), (0, ab.jsx)(Fb.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !Xb,
+           touchPressOn: "pointerup",
+           onClick: Hb,
+           children: mb(Qb ? "giftOpening:back" : "giftOpening:done")
```

#### 20. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L301-L323` → after: `L199-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L199-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L199-L215) · [Before (L301-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L301-L323)

```diff
-   },
-   39314: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => Ps,
-       C: () => fs,
-       F: () => As,
-       H: () => qs,
-       I: () => Os,
-       M: () => ps,
-       N: () => xs,
-       O: () => hs,
-       R: () => us,
-       d: () => ws,
-       g: () => Xs,
-       i: () => Hs,
-       m: () => Ds,
- ... (7 more removed lines; see GitHub link above)
+     var pb = Qb(39758);
+     const Mb = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       ob = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       jb = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L326-L379` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L218) · [Before (L326-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L326-L379)

```diff
-       return ss(`achievements:set_${Cs}`)
-     }
- 
-     function Os(ss, Cs, ts, ks) {
-       const Os = ks.filter((ss => {
-         var Cs;
-         return (null === (Cs = (0, os.j)(ss)) || void 0 === Cs ? void 0 : Cs.scope) === ts
-       })).length;
-       if (ts === Es.cb) return 1 === Os ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
-         count: Os.toLocaleString(Cs)
-       });
-       const zs = Ps(ss, ts);
-       return 1 === Os ? ss("achievements:toastBackfillOne", {
-         game: zs
-       }) : ss("achievements:toastBackfillMany", {
-         count: Os.toLocaleString(Cs),
- ... (38 more removed lines; see GitHub link above)
+       return "sting" === bb ? Mb[Lb] : ob[bb]
```

#### 22. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L383` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L222-L227) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L383)

```diff
-       return ss(`achievements:difficulty_${Cs}`)
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         pb.b.play(Ib(bb, Lb), jb[bb]).rate(Math.pow(2, 2 * Qb / 12))
+       } catch (Yb) {
+         console.warn("[gift-opening] a sound failed to play", Yb)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L385-L387` → after: `L229-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L229-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L229-L549) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L385-L387)

```diff
- 
-     function qs(ss, Cs) {
-       return Cs.hidden ? ss("achievements:secretTitle") : Cs.definition.title
+     const Ob = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Bb {
+       constructor(bb, Lb) {
+         this.parts = bb, this.options = Lb, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(bb) {
+         this.phase = bb, this.options.onPhase(bb)
+       }
+       at(bb, Lb) {
+         this.timers.push(setTimeout(Lb, bb))
+       }
+       animate(bb, Lb, Qb) {
+         this.animations.push(bb.animate(Lb, {
+           fill: "forwards",
+           ...Qb
+         }))
+ ... (305 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L390-L393` → after: `L598-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L598-L603) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L390-L393)

```diff
-     function fs(ss, Cs) {
-       return ss("achievements:tier", {
-         tier: `${Cs.index}/${Cs.count}`
-       })
+     function qb(bb) {
+       const Lb = Cb[bb];
+       return {
+         ...Lb,
+         burstAt: Lb.chargeMs + Lb.hitStopMs
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L396-L399` → after: `L611-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L611-L618) · [Before (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L396-L399)

```diff
-     function Hs(ss, Cs) {
-       return Cs.hidden ? Cs.definition.hint ? ss("achievements:secretHint", {
-         hint: Cs.definition.hint
-       }) : "" : Cs.definition.description
+     function cb(bb, Lb, Qb) {
+       const Yb = document.createElement("canvas"),
+         Vb = Math.ceil(bb * Lb);
+       Yb.width = Vb, Yb.height = Vb;
+       const Hb = Yb.getContext("2d");
+       return Hb && Qb(Hb, Vb), {
+         image: Yb
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L403` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L622-L624) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L403)

```diff
-       return null !== Cs.unlockedAt || Cs.hidden || null === Cs.progressLimit ? null : ss(`achievements:progressLimit_${Cs.progressLimit}`)
+       return cb(16, Lb, ((Lb, Qb) => {
+         Lb.fillStyle = bb, Lb.fillRect(.3 * Qb, 0, .4 * Qb, Qb)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L407-L417` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L628-L630) · [Before (L407-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L407-L417)

```diff
-       const ks = ss(`achievements:rarity_${ts.tier}`);
-       if (ts.percent > 0 && ts.percent < .1) return ss("achievements:rarityUnderTenth", {
-         tier: ks
-       });
-       const os = ts.percent < 1 ? 1 : 0;
-       return ss("achievements:rarityLine", {
-         tier: ks,
-         percent: (Math.floor(ts.percent * 10 ** os) / 10 ** os).toLocaleString(Cs, {
-           maximumFractionDigits: os
-         })
-       })
+       return cb(14, Qb, ((Qb, Yb) => {
+         Qb.fillStyle = Lb, Qb.fillRect(0, 0, Yb, Yb), Qb.fillStyle = bb, Qb.fillRect(0, 0, Yb, .35 * Yb)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L421-L425` → after: `L634-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L634-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L634-L643) · [Before (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L421-L425)

```diff
-       return new Date(1e3 * Cs).toLocaleDateString(ss, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lb, ((Lb, Qb) => {
+         const Yb = Qb / 2;
+         Lb.fillStyle = bb, Lb.beginPath();
+         for (let bb = 0; bb < 10; bb++) {
+           const Qb = bb % 2 === 0 ? Yb : .45 * Yb,
+             Vb = -Math.PI / 2 + bb * Math.PI / 5;
+           Lb.lineTo(Yb + Math.cos(Vb) * Qb, Yb + Math.sin(Vb) * Qb)
+         }
+         Lb.closePath(), Lb.fill()
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L429-L453` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L647-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L647-L650) · [Before (L429-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L429-L453)

```diff
-       return new Date(Cs).toLocaleDateString(ss, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
-     }
- 
-     function As(ss, Cs, ts) {
-       return ss(`achievements:timeLeft_${ts.unit}`, {
-         count: ts.count.toLocaleString(Cs)
-       })
-     }
- 
-     function Ss(ss, Cs, ts) {
-       return ss("achievements:endsIn", {
-         time: As(ss, Cs, ts)
- ... (9 more removed lines; see GitHub link above)
+       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lb, ((Lb, Qb) => {
+         const Yb = Lb.createRadialGradient(Qb / 2, Qb / 2, 0, Qb / 2, Qb / 2, Qb / 2);
+         Yb.addColorStop(0, "rgba(255,255,255,1)"), Yb.addColorStop(.25, bb), Yb.addColorStop(1, "rgba(0,0,0,0)"), Lb.fillStyle = Yb, Lb.fillRect(0, 0, Qb, Qb)
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L455-L478` → after: `L652-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L652-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L652-L695) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L455-L478)

```diff
-   },
-   39280: (ss, Cs, ts) => {
-     const ks = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, ts(1428).c)(ks)
-   },
-   39328: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ms,
-       g: () => qs,
-       i: () => ws
-     });
-     var ks = ts(49),
-       os = ts(1985),
-       Es = ts.n(os),
-       Ps = ts(692),
-       Os = ts(2126),
- ... (8 more removed lines; see GitHub link above)
+     const Zb = {
+       classic: bb => [yb("#e63946", bb), yb("#ffffff", bb), yb("#ffd166", bb), yb("#2a9d8f", bb), Db("#ffd166", bb, 14)],
+       blocks: bb => [Wb("#6abe30", "#8a5a33", bb), Wb("#8a5a33", "#6d4426", bb), Wb("#9da3a6", "#7b8083", bb), Wb("#7ff3f0", "#3fb7c0", bb)],
+       sweater: bb => [Ub("#ffffff", bb, 18), Ub("#dff3ff", bb, 12), Db("#ffffff", bb, 12)],
+       festive: bb => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Lb => function(bb, Lb) {
+         return cb(26, Lb, ((Lb, Qb) => {
+           Lb.font = `${Math.round(.8*Qb)}px sans-serif`, Lb.textAlign = "center", Lb.textBaseline = "middle", Lb.fillText(bb, Qb / 2, Qb / 2 + .05 * Qb)
+         }))
+       }(Lb, bb)))
+     };
+     const nb = {
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+ ... (28 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L480-L482` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L697-L699) · [Before (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L480-L482)

```diff
-     function qs() {
-       xs.clear();
-       for (const ss of Ds) ss()
+     function vb(bb) {
+       let [Lb, Qb] = bb;
+       return Lb + Math.random() * (Qb - Lb)
```

#### 32. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L486-L487` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L703) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L486-L487)

```diff
-       var Cs, ts, ks;
-       return `${null!==(Cs=ss.playerUrlId)&&void 0!==Cs?Cs:""}|${null!==(ts=ss.playerLowerCaseName)&&void 0!==ts?ts:""}|${null!==(ks=ss.achScope)&&void 0!==ks?ks:""}|${!0===ss.achAll}`
+       return bb[Math.floor(Math.random() * bb.length)]
```

#### 33. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L489-L497` → after: `L705-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L705-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L705-L744) · [Before (L489-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L489-L497)

```diff
-     const Hs = new Set([420, 435]);
- 
-     function Ts(ss, Cs) {
-       const ts = fs(Cs),
-         ks = xs.get(ts);
-       if ((null === ks || void 0 === ks ? void 0 : ks.userContext) === ss) return ks.response;
-       const os = zs.e.makeSocialApiRequest("/social/get-player-achievements", ss, Cs).then((ss => function(ss) {
-         var Cs, ts;
-         return null === ss.achView ? ss : {
+     class db {
+       constructor(bb, Lb) {
+         var Qb, Yb, Vb;
+         this.canvas = bb, this.options = Lb, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Lb = Math.min(bb - this.lastAt, 50);
+           this.lastAt = bb, this.spawnLingering(Lb), this.step(Lb), this.draw();
+           const Qb = bb < this.embersUntil || bb < this.rainUntil;
+           this.frame = this.particles.length > 0 || Qb ? requestAnimationFrame(this.pF) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = bb.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Lb.phone ? 1.5 : 2), this.sprites = (Qb = Lb.wrap, Yb = ub[Lb.tier], Vb = this.scale, {
+           burst: Zb[Qb](Vb),
+           spark: Ub(Yb, Vb),
+           rain: [Db("#ffc83d", Vb, 16), yb("#ffc83d", Vb), yb("#fff1b8", Vb)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (24 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L499-L500` → after: `L746-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L746-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L746-L764) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L499-L500)

```diff
-           achReleasedScopes: null !== (Cs = ss.achReleasedScopes) && void 0 !== Cs ? Cs : [],
-           achOwnAll: null !== (ts = ss.achOwnAll) && void 0 !== ts ? ts : null
+           flutter: Math.random() * Math.PI * 2,
+           ageMs: 0
+         }), this.wake()
+       }
+       charge(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < this.count(18 + 8 * this.options.tier); Yb++) {
+           const Yb = Math.random() * Math.PI * 2,
+             Vb = vb([120, 240]);
+           this.add({
+             sprite: this.sprites.spark,
+             motion: "converge",
+             x: bb,
+             y: Lb,
+             fromX: bb + Math.cos(Yb) * Vb,
+             fromY: Lb + Math.sin(Yb) * Vb,
+             size: vb([.5, 1]),
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L502-L506` → after: `L766-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L766-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L766-L838) · [Before (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L502-L506)

```diff
-       }(ss)));
-       return xs.set(ts, {
-         userContext: ss,
-         response: os
-       }), os.catch((ss => {
+       }
+       burst(bb, Lb, Qb, Yb) {
+         const Vb = nb[this.options.wrap];
+         for (let Hb = 0; Hb < this.count(Qb); Hb++) {
+           const Qb = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Hb = vb(Vb.speed);
+           this.add({
+             sprite: Rb(this.sprites.burst),
+             x: bb + 30 * (Math.random() - .5),
+             y: Lb,
+             HZ: Math.cos(Qb) * Hb,
+             bZ: Math.sin(Qb) * Hb,
+             gravity: Vb.gravity,
+             drag: Vb.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: Vb.flutter ? vb([8, 16]) : 0,
+ ... (57 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L508-L518` → after: `L840-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L840-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L840-L882) · [Before (L508-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L508-L518)

```diff
-         ! function(ss) {
-           ss instanceof Ps.b && Hs.has(ss.httpCode) || (0, Os.reportClientError)("uncaught", ss, `achievements_${(0,hs.d)(ss)}`)
-         }(ss), (null === (Cs = xs.get(ts)) || void 0 === Cs ? void 0 : Cs.response) === os && xs.delete(ts)
-       })), os
-     }
- 
-     function Ms(ss) {
-       return ss.urlId ? {
-         playerUrlId: ss.urlId
-       } : {
-         playerLowerCaseName: ss.name.toLowerCase()
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (bb = this.context) || void 0 === bb || bb.clearRect(0, 0, this.canvas.width, this.canvas.height)
+       }
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pF), this.canvas.style.visibility = "visible")
+       }
+       step(bb) {
+         const Lb = bb / 1e3;
+         let Qb = 0;
+         for (const Yb of this.particles)
+           if (Yb.ageMs += bb, !(Yb.ageMs >= Yb.lifeMs)) {
+             if ("converge" === Yb.motion) {
+               const bb = Yb.ageMs / Yb.lifeMs,
+                 Lb = bb * bb * bb;
+ ... (27 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L524-L535` → after: `L897-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L897-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L897-L957) · [Before (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L524-L535)

```diff
-         userContext: Cs,
-         isUserContextUpdating: ts
-       } = (0, ps.b)(), os = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Es = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ps = null === ss || void 0 === ss ? void 0 : ss.achScope, Os = null === ss || void 0 === ss ? void 0 : ss.achAll, zs = ss && fs … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [qs, Hs] = (0, ks.useState)(0);
-       return (0, ks.useEffect)((() => {
-         const ss = () => {
-           Hs((ss => ss + 1))
+         t: Qb
+       } = (0, Sb.F)(), {
+         userContext: Vb
+       } = (0, kb.e)(), {
+         gift: lb,
+         preview: xb
+       } = Lb, {
+         isTouchScreen: zb
+       } = (0, rb.m)(["isTouchScreen"]), Pb = function(bb) {
+         var Lb;
+         const Qb = hb.g.find((Lb => Lb.id === bb));
+         return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : "classic"
+       }(lb.wrap), gb = (Mb = lb.gems) >= tb[3] ? 3 : Mb >= tb[2] ? 2 : 1;
+       var Mb;
+       const ob = `${Pb}:t${gb}`,
+         [jb] = (0, Yb.useState)((() => function(bb, Lb) {
+ ... (45 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L537-L538` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L959-L964) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L537-L538)

```diff
-         return Ds.add(ss), () => {
-           Ds.delete(ss)
+       (0, ib.e)("paused"), (0, Yb.useEffect)((() => {
+         const bb = setTimeout((() => {
+           nb(!0)
+         }), HL);
+         return () => {
+           clearTimeout(bb)
```

#### 39. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L541-L547` → after: `L967-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L967-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L967-L1002) · [Before (L541-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L541-L547)

```diff
-         if (null === zs || ts) return;
-         let ss = !0;
-         return xs((ss => ss.key === zs && ss.userContext === Cs && "loaded" === ss.state.status ? ss : {
-           key: zs,
-           userContext: Cs,
-           state: {
-             status: "loading"
+         const bb = (0, VL.d)(),
+           Qb = SL.canvas.current,
+           Yb = Qb && !bb ? new db(Qb, {
+             wrap: Pb,
+             tier: gb,
+             phone: zb
+           }) : null,
+           Vb = () => {
+             null === Yb || void 0 === Yb || Yb.resize()
+           };
+         window.addEventListener("resize", Vb),
+           function(bb) {
+             for (const Lb of ["wobble", "pop", "sparkle", "sting"]) pb.b.preload(Ib(Lb, bb))
+           }(gb), Ob("arrive");
+         const Hb = new Bb({
+           box: SL.box.current,
+ ... (20 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L549-L568` → after: `L1004-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1004-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1004-L1130) · [Before (L549-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L549-L568)

```diff
-         })), Ts(Cs, {
-           playerUrlId: os,
-           playerLowerCaseName: Es,
-           achScope: Ps,
-           achAll: Os
-         }).then((ts => {
-           ss && xs({
-             key: zs,
-             userContext: Cs,
-             state: {
-               status: "loaded",
-               response: ts
-             }
-           })
-         })).catch((ts => {
-           console.error("Failed to load player achievements", ts), ss && xs({
- ... (4 more removed lines; see GitHub link above)
+         });
+         return Rb.current = Hb, Hb.arrive(), () => {
+           window.removeEventListener("resize", Vb), Hb.dispose(), Yb && (! function(bb) {
+             if (bb.frameMs.length < 10) return;
+             const Lb = [...bb.frameMs].sort(((bb, Lb) => bb - Lb)),
+               Qb = {
+                 frames: Lb.length,
+                 medianFps: Math.round(1e3 / Math.max(Lb[Math.floor(Lb.length / 2)], 1)),
+                 p95FrameMs: Math.round(Lb[Math.floor(.95 * Lb.length)])
+               };
+             window.giftOpeningFrames = Qb, console.info("[gift-opening] frames", Qb)
+           }(Yb), Yb.stop())
+         }
+       }), [Cb]);
+       const rL = () => {
+           (0, sb.e)(Lb)
+ ... (111 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L570-L572` → after: `L1132-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1132-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1132-L1171) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L570-L572)

```diff
-           })
-         })), () => {
-           ss = !1
+           }), FL && (0, ab.jsxs)(Fb.f, {
+             className: "GiftOpeningSkip",
+             onClick: fL,
+             children: [Qb("giftOpening:skip"), " ", (0, ab.jsx)(wb.b, {
+               name: "arrow-right"
+             })]
+           }), "done" === Eb && (0, ab.jsx)(Kb, {
+             gift: lb,
+             preview: xb,
+             analyticsValue: ob,
+             onReplay: () => {
+               cb(Cb + 1)
+             },
+             onClose: rL
+           })]
+         })
+ ... (24 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L579` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1175) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L579)

```diff
-   39331: (ss, Cs, ts) => {
+   39775: (bb, Lb, Qb) => {
```

#### 43. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L581-L582` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1177-L1178) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L581-L582)

```diff
-       d: () => Ds,
-       g: () => zs,
+       e: () => Hb,
+       i: () => mb,
```

#### 44. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L584-L586` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1180) · [Before (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L584-L586)

```diff
-       l: () => hs,
-       p: () => Ps,
-       q: () => Os
+       m: () => rb
```

#### 45. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L588-L590` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1182-L1183) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L588-L590)

```diff
-     var ks = ts(39297),
-       os = ts(39294),
-       Es = ts(39305);
+     var Yb = Qb(745),
+       Vb = Qb(2962);
```

#### 46. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L593` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1186) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L593)

```diff
-       return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
+       return bb === (0, Vb.i)().T_ ? (0, Vb.i)().i_ : bb
```

#### 47. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L597-L621` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1190-L1191) · [Before (L597-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L597-L621)

```diff
-       var ts;
-       return Cs || (null !== (ts = ss.achXp) && void 0 !== ts ? ts : 0) > 0 || Ps(ss)
-     }
- 
-     function zs(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.c;
-       const ts = [],
-         Ps = [];
-       let Os = 0;
-       for (const ks of ss) {
-         const ss = Cs.getDefinition(ks);
-         ss && (Cs.isClaimableIn(ks, []) ? (ts.push(ks), Os += (0, os.Y)(ss)) : Ps.push((0, Es.j)(ks).scope))
-       }
-       if (0 === ts.length && 0 === Ps.length) return null;
-       const zs = new Set(Ps);
-       return {
- ... (9 more removed lines; see GitHub link above)
+       const Qb = Hb(Lb);
+       return String(Qb) === String(bb.i_) ? bb.i_ : Qb
```

#### 48. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L626` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1195) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L626)

```diff
-       return ss > ps + 1 ? ps : ss
+       return !(0, Yb.I)(bb) && Hb(bb) === (0, Vb.i)().i_
```

#### 49. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L629-L630` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1199-L1200) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L629-L630)

```diff
-     function Ds(ss) {
-       return ss.achRecent.filter((Cs => null === Cs.achKey || !ss.achShowcase.includes(Cs.achKey)))
+     function mb() {
+       return (0, Vb.i)().physics[fb][1]
```

#### 50. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L633` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1203) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L633)

```diff
-   36629: (ss, Cs, ts) => {
+   39758: (bb, Lb, Qb) => {
```

#### 51. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L635` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1205) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L635)

```diff
-       e: () => ks
+       b: () => Jb
```

#### 52. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L637` → after: `L1207-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1207-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L1207-L1459) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L637)

```diff
-     const ks = 10
+     var Yb = Qb(39763),
+       Vb = Qb(901),
+       Hb = Qb(6887),
+       Sb = Qb(39766),
+       rb = Qb(39772),
+       fb = Qb(39829),
+       mb = Qb(39775),
+       Ab = Qb(453),
+       Fb = Qb.n(Ab),
+       wb = Qb(2962),
+       Xb = Qb(39827),
+       Gb = Qb(30),
+       Tb = Qb(23),
+       kb = Qb(39777),
+       ib = Qb(39785),
+       ab = Qb(39792),
+ ... (237 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [250, 252];
+ export const ids = [252];
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L126` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L4-L126)

```diff
-   44551: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => qs,
-       g: () => xs
-     });
-     ts(44553);
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1428),
-       Ps = ts(39292),
-       Os = ts(44529),
-       zs = ts(39314),
-       hs = ts(44555),
-       ps = ts(1516);
- 
-     function xs() {
- ... (107 more removed lines; see GitHub link above)
+   39743: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L130-L147` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L8-L20) · [Before (L130-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L130-L147)

```diff
-     var ks = ts(49),
-       os = ts(392),
-       Es = ts(12),
-       Ps = ts(44456),
-       Os = ts(2249),
-       zs = ts(44463);
- 
-     function hs(ss) {
-       switch (ss.kind) {
-         case "unlock":
-           return [ss.event.key];
-         case "moreUnlocks":
-           return ss.events.map((ss => ss.key));
-         case "backfill":
-           return ss.backfill.keys;
-         case "claimed":
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(73);
+     const Vb = "newPlayerDeal",
+       Hb = 36e5,
+       Sb = [4, 12, 20, 20, 30];
+     const rb = 12 * Hb;
+ 
+     function fb(bb) {
+       return bb - rb
+     }
+ 
+     function mb(bb, Lb, Qb) {
+       const Yb = fb(Qb);
+       return Lb >= Yb && Lb < Qb && (null === bb.lastShownAt || bb.lastShownAt < Yb)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L151-L176` → after: `L24-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L24-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L24-L183) · [Before (L151-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L151-L176)

```diff
-       return "moreUnlocks" === ss.kind && "moreUnlocks" === Cs.kind ? {
-         kind: "moreUnlocks",
-         events: [...ss.events, ...Cs.events]
-       } : "claimed" === ss.kind && "claimed" === Cs.kind ? {
-         kind: "claimed",
-         claimed: (0, zs.e)(ss.claimed, Cs.claimed)
-       } : null
-     }
-     var xs = ts(2263),
-       Ds = (ts(39280), ts(1325)),
-       qs = ts.n(Ds),
-       fs = ts(110),
-       Hs = ts(39305),
-       Ts = ts(39297),
-       Ms = ts(39294),
-       ws = ts(1428),
- ... (10 more removed lines; see GitHub link above)
+       const {
+         arrival: Qb,
+         now: Yb,
+         endsAt: Vb,
+         playedOnDevice: rb
+       } = Lb;
+       return !(Yb >= Vb || !rb) && (!(!mb(bb, Yb, Vb) && 0 !== bb.shownCount && null !== bb.lastShownAt) || "open" === Qb && Yb - bb.lastShownAt >= (fb = bb.shownCount, Sb[Math.min(Math.max(fb, 1), Sb.length) - 1] * Hb));
+       var fb
+     }
+     var Fb = Qb(430),
+       wb = Qb(1852),
+       Xb = Qb(23),
+       Gb = Qb(2508),
+       Tb = Qb(4229),
+       kb = Qb(4237),
+       ib = Qb(2445),
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L180-L200` → after: `L187-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L187-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L187-L654) · [Before (L180-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L180-L200)

```diff
-       const ks = null !== (ts = (0, fs.b)(Cs.companions, ss)) && void 0 !== ts ? ts : null,
-         os = (0, Gs.c)(Cs, ss);
-       if (os) {
-         const {
-           scope: Cs,
-           id: ts,
-           title: Es,
-           description: Ps,
-           gameName: Os
-         } = os;
-         return {
-           key: ss,
-           scope: Cs,
-           id: ts,
-           title: Es,
-           description: Ps,
- ... (5 more removed lines; see GitHub link above)
+       return (null === (Qb = nb) || void 0 === Qb ? void 0 : Qb.accountId) === Lb && nb.shownCount === bb.shownCount
+     }
+ 
+     function Rb(bb, Lb, Qb) {
+       return !!vb(Lb, Qb) && (nb = null, (0, pb.y)(Qb), qb(bb), !0)
+     }
+     async function db(bb, Lb, Qb, Yb) {
+       if (Zb) return !1;
+       let Vb;
+       Zb = !0;
+       try {
+         Vb = await async function(bb) {
+           const {
+             newPlayerDeal: Lb,
+             counted: Qb
+           } = await (0, lb.postJsonWithMetricsCookiesAndJsonResponse)(`${ab.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+ ... (452 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L492-L592` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/252.js#L659) · [Before (L492-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/252.js#L492-L592)

```diff
-   44579: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Os,
-       f: () => Ps,
-       j: () => Es
-     });
-     const ks = 5e3;
-     let os = null;
- 
-     function Es(ss) {
-       os = {
-         key: ss,
-         atMs: performance.now()
-       }
-     }
- 
- ... (85 more removed lines; see GitHub link above)
+   36920: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [250, 253];
+ export const ids = [253];
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L237` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/253.js#L4-L237)

```diff
-   53957: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       GameAchievementsPanel: () => as,
-       default: () => Gs
-     });
-     ts(39280);
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(1300),
-       Os = ts(39297),
-       zs = ts(44479),
-       hs = ts(1428),
-       ps = ts(44472),
-       xs = ts(1766),
-       Ds = ts(1679),
- ... (218 more removed lines; see GitHub link above)
+   36931: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L239` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/253.js#L6) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/253.js#L239)

```diff
-       e: () => ks
+       d: () => Yb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254, 644];
+ export const ids = [253, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L4-L6)

```diff
-   55964: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       CharacterCustomisationUI: () => hC
+   39643: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => kb,
+       c: () => Xb,
+       d: () => Tb
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L8-L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L8-L14)

```diff
-     var ks = ts(49),
-       os = ts(3423),
-       Es = ts(5418),
-       Ps = ts(5400),
-       Os = ts(1343),
-       zs = ts(1350),
-       hs = ts(1325),
+     var Yb = Qb(1385),
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L16-L135` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L12-L18) · [Before (L16-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L16-L135)

```diff
-       xs = ts(727),
-       Ds = ts(685),
-       qs = ts(676),
-       fs = ts(1428),
-       Hs = ts(3507),
-       Ts = ts(1902),
-       Ms = ts(4059),
-       ws = ts(36646),
-       Xs = ts(3516),
-       As = ts(5008),
-       Ss = ts(2418),
-       us = ts(1766),
-       ns = ts(3432),
-       vs = ts(3702),
-       ls = ts(12),
-       Vs = ts(4124),
- ... (104 more removed lines; see GitHub link above)
+       Hb = Qb(39660),
+       Sb = Qb(39652),
+       rb = Qb(39673),
+       fb = Qb(1477),
+       mb = Qb(39645),
+       Ab = Qb(39669),
+       Fb = Qb(1569);
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L139-L142` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L22-L23) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L139-L142)

```diff
-         wornOutfit: Cs,
-         onApply: ts,
-         onOverwrite: os,
-         onDelete: Es
+         achievementKey: Lb,
+         unlockedAt: Qb
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L145-L244` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L26-L38) · [Before (L145-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L145-L244)

```diff
-         t: Ps
-       } = (0, fs.F)(), {
-         accountId: zs,
-         data: hs
-       } = (0, Vs.h)(bs, !1), {
-         userContext: xs
-       } = (0, Os.b)();
- 
-       function Ds(ss) {
-         var ts;
-         return (0, ws.e)(null !== (ts = bs.getState().data) && void 0 !== ts ? ts : [], Cs, ss) ? (as.j.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (bs.save(ss, Cs), !0)
-       }
-       return (0, ks.useEffect)((() => {
-         bs.ensureLoaded()
- ... (84 more removed lines; see GitHub link above)
+         t: Yb,
+         selectedLanguage: Vb
+       } = (0, fb.F)(), rb = (0, Hb.n)(Lb), wb = Sb.e.getDefinition(Lb);
+       if (!rb || !wb) return null;
+       const Xb = null === Qb ? wb.title : `${wb.title}\n${Yb("achievements:unlockedOn",{date:(0,Ab.d)(Vb.code,Qb)})}`;
+       return (0, Fb.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Xb,
+         children: (0, Fb.jsx)(mb.c, {
+           scope: rb.scope,
+           id: rb.name,
+           locked: !1
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L250-L255` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L45-L46) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L250-L255)

```diff
-         sk: Cs,
-         Ck: ts,
-         missingRanks: ks,
-         playerRanks: os,
-         canBuy: Es,
-         closePopup: Ps
+         unlock: Qb,
+         onPick: Yb
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L259-L319` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L50-L59) · [Before (L259-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L259-L319)

```diff
-       } = (0, fs.F)(), zs = (0, vs.t)(Date.now()), hs = qs.r.find((ss => os.includes(ss.rank))), ps = Os((void 0 === hs ? zs : (0, vs.m)(hs.id)).nameKey), {
-         title: xs,
-         subtitle: Hs,
-         textOpts: Ts,
-         soldRankUnlocks: Ms
-       } = function(ss, Cs, ts, ks) {
-         const os = ss.find((ss => !(0, qs.i)(qs.r, ss)));
-         if (void 0 === os) return {
-           title: ts.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === os) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
- ... (45 more removed lines; see GitHub link above)
+       } = (0, fb.F)(), Hb = null === Qb.achKey ? null : Sb.e.getDefinition(Qb.achKey);
+       if (null !== Qb.achKey && !Hb) return null;
+       const rb = null !== Qb.achKey ? (0, Fb.jsx)(wb, {
+         achievementKey: Qb.achKey,
+         unlockedAt: Qb.achUnlockedAt
+       }) : (0, Fb.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Vb("achievements:secretTitle"),
+         children: (0, Fb.jsx)(Gb, {
+           scope: Qb.achScope
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L321` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L61-L68) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L321)

```diff
-       })
+       });
+       return Yb ? (0, Fb.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.title) && void 0 !== Lb ? Lb : Vb("achievements:secretTitle"),
+         onClick: Yb,
+         children: rb
+       }) : rb
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L347` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L73) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L347)

```diff
-         gets: Cs
+         scope: Lb
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L349-L370` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L75-L79) · [Before (L349-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L349-L370)

```diff
-       const {
-         t: ts
-       } = (0, fs.F)();
-       return (0, Ys.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: Cs.map((ss => {
-           let {
-             kind: Cs,
-             pack: ks
-           } = ss;
-           return (0, Ys.jsxs)(us.h, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, Ls.h)(ks, "triedOnGet")
-             },
-             children: [(0, Ys.jsx)(ys.c, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Fb.jsx)(mb.c, {
+         scope: Lb,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L376-L406` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L84) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L376-L406)

```diff
-       let {
-         pack: Cs,
-         ownedPacks: ts,
-         showStoreLink: ks = !1,
-         children: os
-       } = ss;
-       const {
-         t: Es
-       } = (0, fs.F)(), Ps = Ks.c[Cs].purchasable && !ts.includes(Cs) && Ks.u.includes(Cs), Os = Ls.j[Cs];
-       return (0, Ys.jsxs)("div", {
-         className: ps()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: Ps
-         }),
-         children: [Os && (0, Ys.jsx)(Os, {}), (0, Ys.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, Ys.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       return Sb.e.getKnownKeys(bb)
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L411-L416` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L89-L92) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L411-L416)

```diff
-         equippedEmoteIds: Cs,
-         ownedPacks: ts,
-         canBuy: ks,
-         onUpdateLoadout: os,
-         onEmoteSelected: Es,
-         onEquipPreviewSkin: Ps
+         showcase: Lb,
+         compact: Qb = !1,
+         showsEmptySlots: Yb = !1,
+         onPick: Hb
```

#### 14. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L418-L774` → after: `L94-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L94-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L94-L116) · [Before (L418-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L418-L774)

```diff
-       const {
-         t: Os
-       } = (0, fs.F)(), zs = new Set(Cs), hs = new Map, Ds = Object.keys(Hs.e.emote).sort(((ss, Cs) => {
-         var ts, ks, os, Es;
-         return (null !== (ts = null === (ks = (0, Hs.j)("emote", ss)) || void 0 === ks ? void 0 : ks.clientIdx) && void 0 !== ts ? ts : 0) - (null !== (os = null === (Es = (0, Hs.j)("emote", Cs)) || void 0 === Es ? void 0 : Es.clientIdx) && void 0 !== os ? os : 0)
-       })).filter((ss => {
-         const Cs = (0, Hs.m)("emote", ss),
-           os = (0, Rs.K)("emote", ss, ts);
-         return !(Cs.purchasable && !os && !ks) && (Cs.clientSelectable || os)
-       }));
-       for (const ps of Ds) {
-         const ss = (0, Hs.j)("emote", ps).cosmeticPack;
-         hs.has(ss) || hs.set(ss, []), hs.get(ss).push(ps)
-       }
-       const qs = Array.from(hs.keys());
-       return (0, Ys.jsxs)("div", {
- ... (341 more removed lines; see GitHub link above)
+       const fb = Tb(Lb);
+       return (0, Fb.jsx)("div", {
+         className: Vb()("AchievementShowcaseBanner", {
+           Compact: Qb
+         }),
+         children: Array.from({
+           length: Yb ? rb.f : fb.length
+         }, ((bb, Lb) => {
+           const Yb = Lb < fb.length ? fb[Lb] : null,
+             rb = null === Yb ? null : Sb.e.getDefinition(Yb),
+             mb = (0, Fb.jsxs)(Fb.Fragment, {
+               children: [null !== Yb && (0, Fb.jsx)(wb, {
+                 achievementKey: Yb,
+                 unlockedAt: null
+               }), !Qb && rb && (0, Fb.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L776-L877` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L118) · [Before (L776-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L776-L877)

```diff
-               ms()
-             },
-             children: ns("general:getItNow")
-           })]
-         }), (0, Ys.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === hs && (0, Ys.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, (0, Ys.jsx)(ds, {
-               wornOutfit: (0, ws.q)(pC.current),
-               onApply: ss => {
-                 XC(ss, {
-                   undoable: !0
-                 })
-               },
-               onOverwrite: (ss, Cs) => {
- ... (86 more removed lines; see GitHub link above)
+               Hb(Yb)
```

#### 16. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L879-L994` → after: `L120-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L120-L127) · [Before (L879-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L879-L994)

```diff
-             onEmoteSelected: hC,
-             onEquipPreviewSkin: () => {
-               ! function(ss, Cs) {
-                 for (const ts of xs.z)(0, Ts.h)(ts) && ss(ts, "skin" === ts ? "skin_preview" : `${ts}_none`, !1);
-                 Cs()
-               }(MC, as)
-             }
-           }), "characters" !== hs && "emote" !== hs && (0, Ys.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, RC.map((ss => {
-               const Cs = bC.get(ss);
-               return (0, Ys.jsx)(OC, {
-                 pack: ss,
-                 ownedPacks: AC,
-                 children: Cs.map((Cs => {
-                   var ts;
- ... (100 more removed lines; see GitHub link above)
+             children: mb
+           }, Yb) : (0, Fb.jsx)("div", {
+             className: Vb()("AchievementShowcaseSlot", {
+               Empty: null === rb
+             }),
+             children: mb
+           }, null !== Yb && void 0 !== Yb ? Yb : `empty${Lb}`)
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1237-L1242` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L131-L134) · [Before (L1237-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1237-L1242)

```diff
-   36652: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ds,
-       e: () => hs,
-       i: () => ps,
-       j: () => xs
+   39631: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       ProfileCardAchievements: () => wb,
+       default: () => Fb
```

#### 18. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1244-L1267` → after: `L136-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L136-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L136-L144) · [Before (L1244-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1244-L1267)

```diff
-     var ks = ts(4049),
-       os = ts(4056),
-       Es = ts(1649),
-       Ps = ts(1428),
-       Os = ts(1343),
-       zs = ts(1516);
- 
-     function hs(ss, Cs) {
-       return null === ss ? null : {
-         collected: new Set(ss.collected),
-         ownedPacks: Cs
-       }
-     }
- 
-     function ps(ss, Cs, ts) {
-       return null !== ss && !(0, ks.g)(os.d, Cs, ts, ss.collected, ss.ownedPacks)
- ... (8 more removed lines; see GitHub link above)
+     Qb(39640);
+     var Yb = Qb(39705),
+       Vb = Qb(1477),
+       Hb = Qb(1729),
+       Sb = Qb(39643),
+       rb = Qb(39669),
+       fb = Qb(39688),
+       mb = Qb(39696),
+       Ab = Qb(1569);
```

#### 19. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1271-L1272` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L148) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1271-L1272)

```diff
-         locked: Cs,
-         children: ts
+         player: Lb
```

#### 20. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1274-L1276` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L150-L153) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1274-L1276)

```diff
-       return Cs ? (0, zs.jsx)(qs, {
-         children: ts
-       }) : ts
+       const Qb = (0, fb.h)((0, fb.c)(Lb));
+       return "loaded" === Qb.status && null !== Qb.response.achView && (0, mb.q)(Qb.response.achView, !1) ? (0, Ab.jsx)(wb, {
+         view: Qb.response.achView
+       }) : null
```

#### 21. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1282` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L159) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1282)

```diff
-         children: ts
+         view: Qb
```

#### 22. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1285-L1293` → after: `L162-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L162-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L162-L183) · [Before (L1285-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1285-L1293)

```diff
-         t: ks
-       } = (0, Ps.F)(), {
-         userContext: os
-       } = (0, Os.b)(), hs = null !== (Cs = os.dailyDrop) && void 0 !== Cs && Cs.hidden ? ks("dailyDrop:lockedFromHidden") : ks("dailyDrop:lockedFrom");
-       return (0, zs.jsx)(Es.g, {
-         tooltipInner: (0, zs.jsx)(zs.Fragment, {
-           children: hs
-         }),
-         children: ts
+         t: fb,
+         selectedLanguage: mb
+       } = (0, Vb.F)();
+       if (!Yb.b && 0 === Qb.achShowcase.length) return null;
+       const Fb = (0, Yb.g)(null !== (Lb = Qb.achXp) && void 0 !== Lb ? Lb : 0);
+       return (0, Ab.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [Yb.b && (0, Ab.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, rb.N)(fb, mb.code, Fb),
+           style: {
+             color: (0, Yb.d)(Fb.level)
+           },
+           children: [(0, Ab.jsx)(Hb.b, {
+             name: "trophy"
+           }), fb("achievements:accountLevel", {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1297` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L187) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1297)

```diff
-   36636: (ss, Cs, ts) => {
+   39696: (bb, Lb, Qb) => {
```

#### 24. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1299-L1347` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L189) · [Before (L1299-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1299-L1347)

```diff
-       e: () => Ps
-     });
-     var ks = ts(2347),
-       os = ts(1824);
-     const Es = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(ss, Cs) {
-         ss !== this.userContext && this.sendHeld(), this.userContext = ss;
-         for (const [ks, os] of Cs) this.pending.set(ks, os);
-         if (null !== this.timer) return;
-         const ts = this.lastSentAt + 1100 - Date.now();
-         ts <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), ts), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
- ... (33 more removed lines; see GitHub link above)
+       c: () => wb,
```

#### 25. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1349-L1354` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L191-L194) · [Before (L1349-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1349-L1354)

```diff
-       g: () => ps,
-       h: () => Ms,
-       l: () => hs,
-       n: () => xs,
-       r: () => Hs,
-       v: () => qs
+       f: () => Fb,
+       i: () => mb,
+       m: () => Sb,
+       q: () => rb
```

#### 26. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1356-L1376` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L196-L198) · [Before (L1356-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1356-L1376)

```diff
-     var ks = ts(3505),
-       os = ts(1893),
-       Es = ts(3507),
-       Ps = ts(1902),
-       Os = ts(36646),
-       zs = ts(727);
- 
-     function hs(ss, Cs, ts) {
-       return !(0, ks.z)(ss, Cs) && !(0, ks.K)(ss, Cs, ts)
-     }
- 
-     function ps(ss, Cs, ts, ks) {
-       return Object.entries(ss).filter((ss => {
-         let [os, Es] = ss;
-         return Cs[os] !== Es && !hs(os, Es, ts) && !ks(os, Es)
-       }))
- ... (5 more removed lines; see GitHub link above)
+     var Yb = Qb(39652),
+       Vb = Qb(39650),
+       Hb = Qb(39660);
```

#### 27. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1379-L1382` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L201) · [Before (L1379-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1379-L1382)

```diff
-       return Object.entries(ss).filter((ss => {
-         let [Cs, ts] = ss;
-         return !(0, ks.z)(Cs, ts)
-       }))
+       return bb.achRecent.length > 0 || bb.achSets.some((bb => bb.achUnlocked > 0))
```

#### 28. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1386-L1389` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L205-L206) · [Before (L1386-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1386-L1389)

```diff
-       return xs(ss, Cs) && Ds(ss).some((ss => {
-         let [ts, os] = ss;
-         return (0, ks.K)(ts, os, Cs)
-       }))
+       var Qb;
+       return Lb || (null !== (Qb = bb.achXp) && void 0 !== Qb ? Qb : 0) > 0 || Sb(bb)
```

#### 29. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1393` → after: `L210-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L210-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L210-L225) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1393)

```diff
-       return os.o.find((Cs => (0, os.e)(Cs) === ss))
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.e;
+       const Qb = [],
+         Sb = [];
+       let rb = 0;
+       for (const Yb of bb) {
+         const bb = Lb.getDefinition(Yb);
+         bb && (Lb.isClaimableIn(Yb, []) ? (Qb.push(Yb), rb += (0, Vb._)(bb)) : Sb.push((0, Hb.n)(Yb).scope))
+       }
+       if (0 === Qb.length && 0 === Sb.length) return null;
+       const fb = new Set(Sb);
+       return {
+         keys: Qb,
+         xp: rb,
+         inGames: Sb.length,
+         inGameScope: 1 === fb.size ? [...fb][0] : null
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1396-L1397` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L228-L229) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1396-L1397)

```diff
-     function Hs(ss, Cs) {
-       return os.u.includes(ss) && null === (0, ks.q)(ss, Cs)
+     function mb(bb) {
+       return bb.achSets.filter((bb => bb.achScope !== Vb.db && bb.achUnlocked > 0)).sort(((bb, Lb) => Lb.achUnlocked - bb.achUnlocked || Lb.achUnlocked / Lb.achTotal - bb.achUnlocked / bb.achTotal))
```

#### 31. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1400-L1404` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L233-L234) · [Before (L1400-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1400-L1404)

```diff
-     function Ts(ss, Cs, ts) {
-       var os;
-       if (!hs(ss, Cs, ts)) return null;
-       const Ps = (0, Es.j)(ss, Cs).cosmeticPack;
-       return Hs(Ps, ts) ? Ps : null !== (os = (0, ks.f)(ss, Cs).find((ss => Hs(ss, ts)))) && void 0 !== os ? os : null
+     function Fb(bb) {
+       return bb > Ab + 1 ? Ab : bb
```

#### 32. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1407-L1438` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/254.js#L237-L238) · [Before (L1407-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/254.js#L1407-L1438)

```diff
-     function Ms(ss, Cs, ts) {
-       const Es = function(ss, Cs) {
-           for (const [os, Es] of Object.entries(Ps.d)) {
-             var ts;
-             if (!(0, Os.h)(Es.cosmetics, ss) || !xs(Es.cosmetics, Cs)) continue;
-             const Ps = null !== (ts = fs(os)) && void 0 !== ts ? ts : Es.cosmeticPack;
-             if (Object.entries(Es.cosmetics).every((ss => {
-                 let [ts, os] = ss;
-                 return !hs(ts, os, Cs) || (0, ks.b)(Ps, ts, os)
-               })) && Hs(Ps, Cs)) return Ps
-           }
-           return null
-         }(Cs, ts),
-         ps = null === Es ? [] : [{
-           kind: "characters",
-           pack: Es
- ... (16 more removed lines; see GitHub link above)
+     function wb(bb) {
+       return bb.achRecent.filter((Lb => null === Lb.achKey || !bb.achShowcase.includes(Lb.achKey)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [255];
+ export const ids = [253, 255];
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   36704: (ss, Cs, ts) => {
+   45116: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L6-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L6-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L6-L714) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L6)

```diff
-       c: () => Os,
+       e: () => Xb,
+       g: () => Fb
+     });
+     Qb(45118);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(39645),
+       rb = Qb(45109),
+       fb = Qb(39669),
+       mb = Qb(45126),
+       Ab = Qb(1569);
+ 
+     function Fb() {
+       const {
+         t: bb
+ ... (693 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L10-L14` → after: `L718-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L718-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L718-L738) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L10-L14)

```diff
-     let ks = "/";
- 
-     function os(ss) {
-       ks = ss
-     }
+     var Yb = Qb(73),
+       Vb = Qb(45032);
+ 
+     function Hb(bb) {
+       let {
+         achRarities: Lb
+       } = bb;
+       return new Map(Object.entries(Lb).map((bb => {
+         let [Lb, {
+           achPercent: Qb,
+           achTier: Yb
+         }] = bb;
+         return [Lb, {
+           percent: Qb,
+           tier: Yb
+         }]
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L19-L41` → after: `L885-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L885-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L885-L970) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L19-L41)

```diff
-     let Ps = !1;
-     async function Os(ss, Cs) {
-       if (!Ps) {
-         Ps = !0;
-         try {
-           const [{
-             reloadBloxd: ks
-           }, {
-             NotificationProvider: os
-           }] = await Promise.all([Promise.resolve().then((() => ts(2083))), Promise.resolve().then((() => ts(1636)))]);
-           if (!ss || !0 === await os.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Xb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = wb(bb, Lb, Qb, Yb);
+       if (0 === Hb.length) return null;
+       const rb = 1 === Hb.length ? Hb[0] : bb("achievements:claimAnd", {
+         first: Hb.slice(0, -1).join(", "),
+         last: Hb.at(-1)
+       });
+       return null === Vb ? rb : bb("achievements:toastClaimIn", {
+         what: rb,
+         game: Sb(bb, Vb)
+       })
+     }
+ 
+     function Gb(bb, Lb) {
+       return bb(`achievements:difficulty_${Lb}`)
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L44` → after: `L973-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L973-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L973-L1001) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L44)

```diff
-   44312: (ss, Cs, ts) => {
+   39640: (bb, Lb, Qb) => {
+     const Yb = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, Qb(1477).e)(Yb)
+   },
+   45156: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       d: () => Sb,
+       e: () => Hb
+     });
+     const Yb = 5e3;
+     let Vb = null;
+ 
+     function Hb(bb) {
+       Vb = {
+         key: bb,
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L47-L95` → after: `L1004-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L1004-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L1004-L1069) · [Before (L47-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L47-L95)

```diff
-       e: () => Ps,
-       h: () => zs,
-       k: () => Es,
-       m: () => Os,
-       o: () => hs
-     });
-     let ks = null,
-       os = null;
- 
-     function Es(ss, Cs) {
-       return ks = ss, os = null, Os(Cs), () => {
-         ks === ss && (ks = null, os = null)
-       }
-     }
- 
-     function Ps() {
- ... (33 more removed lines; see GitHub link above)
+       g: () => Hb
+     });
+     var Yb = Qb(39660);
+ 
+     function Vb(bb, Lb) {
+       let Qb = 0;
+       for (const Hb in bb.unlocks) {
+         var Vb;
+         (null === (Vb = (0, Yb.n)(Hb)) || void 0 === Vb ? void 0 : Vb.scope) === Lb && Qb++
+       }
+       return Qb
+     }
+ 
+     function Hb(bb) {
+       const {
+         creatorSet: Lb
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L98` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L1072) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L98)

```diff
-   44321: (ss, Cs, ts) => {
+   36931: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L100-L116` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L1074-L1076) · [Before (L100-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L100-L116)

```diff
-       d: () => os,
-       e: () => Es
-     });
-     let ks = null;
- 
-     function os(ss, Cs) {
-       ks = {
-         conn: ss,
-         reason: Cs
-       }
-     }
- 
-     function Es(ss) {
-       var Cs;
-       const ts = (null === (Cs = ks) || void 0 === Cs ? void 0 : Cs.conn) === ss ? ks.reason : null;
-       return ks = null, ts
- ... (1 more removed lines; see GitHub link above)
+       d: () => Yb
+     });
+     const Yb = 10
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L118-L164` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/255.js#L1078) · [Before (L118-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/255.js#L118-L164)

```diff
-   39006: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ps,
-       g: () => zs,
-       j: () => Os,
-       n: () => hs
-     });
-     var ks = ts(2360);
-     let os = null,
-       Es = 0;
-     const Ps = new Set;
- 
-     function Os() {
-       return os
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+   45118: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256];
+ export const ids = [253, 256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/256.js#L4-L254) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   36736: (ss, Cs, ts) => {
+   54656: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       GameAchievementsPanel: () => pb,
+       default: () => Kb
+     });
+     Qb(39640);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1360),
+       rb = Qb(39652),
+       fb = Qb(45054),
+       mb = Qb(1477),
+       Ab = Qb(45042),
+       Fb = Qb(1811),
+       wb = Qb(1729),
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L6-L7` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/256.js#L256) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/256.js#L6-L7)

```diff
-       b: () => os,
-       e: () => Es
+       d: () => Yb
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L458` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/256.js#L258) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/256.js#L9-L458)

```diff
-     var ks = ts(5193);
- 
-     function os() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Cs = new BroadcastChannel(ks.m);
-         Cs.postMessage({
-           stored: ss
-         }), Cs.close()
-       } catch {
-         return null
-       }
-       return ss
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const Yb = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [257, 652];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   36740: (ss, Cs, ts) => {
+   56722: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L6-L9)

```diff
-       packDisplayName: () => Hs,
-       packModelMessage: () => Ts,
-       packModelSummary: () => ws,
-       refusedPackModels: () => Ms
+       CharacterCustomisationUI: () => mL
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L11-L18` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L8-L135) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L11-L18)

```diff
-     var ks = ts(36742),
-       os = ts(36747);
-     const Es = "DRACO",
-       Ps = 0,
-       Os = 1,
-       zs = 0,
-       hs = 1,
-       ps = 32768;
+     var Yb = Qb(73),
+       Vb = Qb(3552),
+       Hb = Qb(5562),
+       Sb = Qb(5532),
+       rb = Qb(1400),
+       fb = Qb(1403),
+       mb = Qb(1385),
+       Ab = Qb.n(mb),
+       Fb = Qb(773),
+       wb = Qb(717),
+       Xb = Qb(705),
+       Gb = Qb(1477),
+       Tb = Qb(2891),
+       kb = Qb(1933),
+       ib = Qb(4084),
+       ab = Qb(4089),
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L21-L38` → after: `L138-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L138-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L138-L268) · [Before (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L21-L38)

```diff
-       const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
-       let ts = 0;
-       const ks = () => {
-           if (ts >= ss.byteLength) throw new RangeError("past the stream");
-           return ss[ts++]
-         },
-         os = () => {
-           if (ts + 4 > ss.byteLength) throw new RangeError("past the stream");
-           const ks = Cs.getUint32(ts, !0);
-           return ts += 4, ks
-         },
-         xs = () => {
-           let ss = 0;
-           for (let Cs = 0; Cs < 35; Cs += 7) {
-             const ts = ks();
-             if (ss += (127 & ts) * 2 ** Cs, 0 === (128 & ts)) return ss
- ... (2 more removed lines; see GitHub link above)
+       let {
+         wornOutfit: Lb,
+         onApply: Qb,
+         onOverwrite: Vb,
+         onDelete: Hb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Gb.F)(), {
+         accountId: fb,
+         data: mb
+       } = (0, Jb.h)(ob, !1), {
+         userContext: Fb
+       } = (0, rb.e)();
+ 
+       function wb(bb) {
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L40-L74` → after: `L270-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L270-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L270-L281) · [Before (L40-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L40-L74)

```diff
-       try {
-         for (let ss = 0; ss < Es.length; ss++)
-           if (ks() !== Es.charCodeAt(ss)) return null;
-         const Cs = ks(),
-           Ds = ks(),
-           qs = ks(),
-           fs = ks(),
-           Hs = ks() | ks() << 8;
-         if (2 !== Cs) return null;
-         0 !== (Hs & ps) && function(ss, Cs, ts) {
-           const ks = () => {
-               Cs(ts())
-             },
-             os = () => {
-               let ts = 1,
-                 os = !0;
- ... (19 more removed lines; see GitHub link above)
+         if ("youtuber" === Vb) return {
+           title: "homePage:youtuberCape",
+           subtitle: "homePage:youtuberCapeHow",
+           textOpts: {
+             subtitle: {
+               tierRank: Yb
+             }
+           },
+           soldRankUnlocks: !1
+         };
+         const Hb = {
+           rank: wb.i[Vb].chatTag[0].str
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L88-L90` → after: `L284-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L284-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L284-L293) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L88-L90)

```diff
-           faces: xs(),
-           vertices: Ms,
-           minor: Ds
+           title: "homePage:creatorCape",
+           subtitle: Lb.some(wb.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: Hb,
+             subtitle: {
+               ...Hb,
+               tierRank: Yb
+             }
+           },
+           soldRankUnlocks: !1
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L92-L94` → after: `L295-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L295-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L295-L321) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L92-L94)

```diff
-       } catch {
-         return null
-       }
+       }(Yb, Vb, fb, Ab), ab = Hb && ib;
+       return (0, Db.jsx)(nb.g, {
+         className: "RankLockedCosmeticPopup",
+         title: Fb,
+         subtitle: Tb,
+         textOpts: kb,
+         confirm: ab ? {
+           text: "general:getItNow",
+           onClick: () => {
+             Sb(), vb()
+           }
+         } : {
+           text: "general:ok",
+           onClick: Sb
+         },
+         cancel: ab ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L97-L118` → after: `L346-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L346-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L346-L383) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L97-L118)

```diff
-     function Ds(ss, Cs, ts) {
-       var ks, os;
-       if (null === (ks = null === (os = ss.extensionsUsed) || void 0 === os ? void 0 : os.includes("KHR_draco_mesh_compression")) || void 0 === ks || !ks) return null;
-       for (const Hs of null !== (Es = ss.meshes) && void 0 !== Es ? Es : []) {
-         var Es;
-         for (const ks of Hs.primitives) {
-           var Ps, Os, zs, hs, ps, Ds;
-           const os = null === (Ps = ks.extensions) || void 0 === Ps ? void 0 : Ps.KHR_draco_mesh_compression;
-           if ("object" !== typeof os || null === os) continue;
-           const Es = null === (Os = ss.bufferViews) || void 0 === Os ? void 0 : Os[os.bufferView];
-           if (null === Cs || void 0 === Es) return qs;
-           const Hs = null !== (zs = Es.byteOffset) && void 0 !== zs ? zs : 0,
-             Ts = xs(Cs.subarray(Hs, Hs + Es.byteLength));
-           if (null === Ts && !ts) continue;
-           const Ms = null !== (hs = ss.accessors) && void 0 !== hs ? hs : [],
-             ws = null === (ps = Ms[ks.attributes.POSITION]) || void 0 === ps ? void 0 : ps.count,
- ... (6 more removed lines; see GitHub link above)
+     function YL(bb) {
+       let {
+         gets: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Gb.F)();
+       return (0, Db.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: Lb.map((bb => {
+           let {
+             kind: Lb,
+             pack: Yb
+           } = bb;
+           return (0, Db.jsxs)(xb.m, {
+             className: "CharCustomisationGetPiece",
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L125` → after: `L388-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L388-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L388-L401) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L125)

```diff
-       return null !== (Cs = ss.name) && void 0 !== Cs ? Cs : ss.fromFolderName || ss.id
+       let {
+         children: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Gb.F)(), {
+         userContext: Vb
+       } = (0, rb.e)(), Hb = null !== (Lb = Vb.dailyDrop) && void 0 !== Lb && Lb.hidden ? Yb("dailyDrop:lockedFromHidden") : Yb("dailyDrop:lockedFrom");
+       return (0, Db.jsx)(cb.d, {
+         tooltipInner: (0, Db.jsx)(Db.Fragment, {
+           children: Hb
+         }),
+         children: Qb
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L128-L129` → after: `L404-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L404-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L404-L435) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L128-L129)

```diff
-     function Ts(ss, Cs, ts) {
-       return `Texture pack "${ss}": model "${Cs}" was not loaded because it ${ts}. The default model is used instead.`
+     function rL(bb) {
+       let {
+         pack: Lb,
+         ownedPacks: Qb,
+         showStoreLink: Yb = !1,
+         children: Vb
+       } = bb;
+       const {
+         t: Hb
+       } = (0, Gb.F)(), Sb = Ib.b[Lb].purchasable && !Qb.includes(Lb) && Ib.u.includes(Lb), rb = Ob.g[Lb];
+       return (0, Db.jsxs)("div", {
+         className: Ab()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: Sb
+         }),
+         children: [rb && (0, Db.jsx)(rb, {}), (0, Db.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L132` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L438) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L132)

```diff
-     function Ms(ss, Cs, ts) {
+     function fL(bb) {
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L134-L146` → after: `L440-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L440-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L440-L637) · [Before (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L134-L146)

```diff
-         strictDraco: Es = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const Ps = {};
-       for (const [Os, zs] of Object.entries(Cs)) {
-         let Cs;
-         if (zs.startsWith("data:")) try {
-           const ss = new Uint8Array((0, os.u)(zs));
-           if (Cs = (0, ks.d)(ss), null === Cs) {
-             const {
-               json: ts,
-               bin: ks
-             } = (0, os.C)(ss);
-             Cs = Ds(ts, ks, Es)
+         equippedEmoteIds: Lb,
+         ownedPacks: Qb,
+         canBuy: Yb,
+         onUpdateLoadout: Vb,
+         onEmoteSelected: Hb,
+         onEquipPreviewSkin: Sb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Gb.F)(), fb = new Set(Lb), mb = new Map, wb = Object.keys(Tb.e.emote).sort(((bb, Lb) => {
+         var Qb, Yb, Vb, Hb;
+         return (null !== (Qb = null === (Yb = (0, Tb.k)("emote", bb)) || void 0 === Yb ? void 0 : Yb.clientIdx) && void 0 !== Qb ? Qb : 0) - (null !== (Vb = null === (Hb = (0, Tb.k)("emote", Lb)) || void 0 === Hb ? void 0 : Hb.clientIdx) && void 0 !== Vb ? Vb : 0)
+       })).filter((bb => {
+         const Lb = (0, Tb.n)("emote", bb),
+           Vb = (0, Eb.H)("emote", bb, Qb);
+         return !(Lb.purchasable && !Vb && !Yb) && (Lb.clientSelectable || Vb)
+ ... (182 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L148-L151` → after: `L639-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L639-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L639-L1075) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L148-L151)

```diff
-         } catch {
-           Cs = "is not a binary glTF 2.0 file"
-         } else Cs = "loads data from outside the file";
-         Cs && (Ps[Os] = Cs, ts && console.warn(Ts(ss, Os, Cs)))
+           of bb) {
+           if (!Qb) return;
+           Lb = !0, FL.current || lL(Yb, Vb, !1), Kb()
+         }
+         Lb && (FL.current = !0)
+       })), (0, Yb.useEffect)((() => {
+         if (!eb) {
+           for (const [bb, Lb] of Object.entries(Jb.getPlayerCosmetics())) lL(bb, Lb, !1);
+           Kb()
+         }
+       }), [eb]), (0, Yb.useEffect)((() => () => {
+         aL()
+       }), []);
+       const xL = Jb.getOwnedCosmeticPacks(),
+         zL = (0, VL.d)(Jb.dailyDrop, xL),
+         PL = (bb, Lb) => (0, VL.e)(zL, bb, Lb),
+ ... (421 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L157-L161` → after: `L1328-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1328-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/257.js#L1328-L1334) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/257.js#L157-L161)

```diff
-       const ts = Object.keys(Cs);
-       if (0 === ts.length) return null;
-       if (1 === ts.length) return Ts(ss, ts[0], Cs[ts[0]]);
-       const ks = ts.map((ss => `"${ss}" ${Cs[ss]}`)).join("; ");
-       return `Texture pack "${ss}": ${ts.length} models were not loaded (${ks}). The default models are used instead.`
+       for (const [Qb, Yb] of Lb) bb.setPlayerCosmetics(Qb, Yb);
+       if (null === Yb.gameBridge.latest("connectedGame").websocketUrl) Hb.save(bb, Lb);
+       else
+         for (const [Qb, Vb] of Lb) Yb.gameBridge.send("updateMyCosmetic", {
+           qV: Qb,
+           uV: Vb
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   36742: (ss, Cs, ts) => {
+   36990: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L6-L8)

```diff
-       d: () => bs,
-       h: () => Bs,
-       l: () => Fs
+       e: () => rb,
+       g: () => Hb,
+       j: () => Vb
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10-L67` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L10) · [Before (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L10-L67)

```diff
-     var ks = ts(36747);
-     const os = {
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
-       Es = {
-         items: 1024,
-         perFile: 1024,
- ... (42 more removed lines; see GitHub link above)
+     let Yb = "/";
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L70` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L13) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L70)

```diff
-       return ss.toLocaleString("en-US")
+       Yb = bb
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L73-L74` → after: `L16-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L16-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L16-L59) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L73-L74)

```diff
-     function Ms(ss, Cs, ts) {
-       return ss > Cs ? `has ${Ts(ss)} ${ts} (the limit is ${Ts(Cs)})` : null
+     function Hb() {
+       return Yb
+     }
+     let Sb = !1;
+     async function rb(bb, Lb) {
+       if (!Sb) {
+         Sb = !0;
+         try {
+           const [{
+             reloadBloxd: Yb
+           }, {
+             NotificationProvider: Vb
+           }] = await Promise.all([Promise.resolve().then((() => Qb(2169))), Promise.resolve().then((() => Qb(1694)))]);
+           if (!bb || !0 === await Vb.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L77-L90` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L62-L65) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L77-L90)

```diff
-     function ws(ss, Cs) {
-       return Number.isInteger(ss) && ss >= 0 && ss < (null !== Cs && void 0 !== Cs ? Cs : 0)
-     }
- 
-     function Xs(ss) {
-       return Number.isInteger(ss) && ss >= 0
-     }
- 
-     function As(ss, Cs) {
-       return void 0 !== ss && (!Array.isArray(ss) || ss.length > Cs)
-     }
- 
-     function Ss(ss, Cs) {
-       return "object" === typeof ss && null !== ss && Object.keys(ss).length > Cs
+     function Sb() {
+       return null === Vb ? null : {
+         ...Vb
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L95` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L70-L72) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L95)

```diff
-       return `${ss.normalized?"normalized ":""}${null!==(Cs=ks.i[ss.componentType])&&void 0!==Cs?Cs:ss.componentType} ${ss.type}`
+       null !== (Lb = Yb) && void 0 !== Lb && Lb(bb) && (Vb = {
+         ...bb
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L98-L143` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L75-L81) · [Before (L98-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L98-L143)

```diff
-     function ns(ss) {
-       const Cs = Cs => {
-         var ts;
-         return null !== (ts = ss[Cs]) && void 0 !== ts ? ts : -1
-       };
-       return 255 === Cs(0) && 216 === Cs(1) ? "JPEG" : 82 === Cs(0) && 73 === Cs(1) && 87 === Cs(8) && 69 === Cs(9) ? "WebP" : 171 === Cs(0) && 75 === Cs(1) && 84 === Cs(2) && 88 === Cs(3) ? "KTX2" : "non-PNG"
-     }
- 
-     function vs(ss) {
-       return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Cs, ts) => ss[ts] === Cs)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
-     }
- 
-     function ls(ss) {
-       return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+     function fb() {
+       return "undefined" === typeof location ? null : function(bb) {
+         const Lb = new URLSearchParams(bb).get("renderDistanceMax");
+         if (null === Lb || !/^\d{1,2}$/.test(Lb)) return null;
+         const Qb = Number(Lb);
+         return Qb >= 1 && Qb <= 64 ? Qb : null
+       }(location.search)
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L147-L379` → after: `L85-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L85-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L85-L108) · [Before (L147-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L147-L379)

```diff
-       try {
-         return function(ss, Cs) {
-           var ts, Ps, xs, Ts, Xs, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is;
-           const rs = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(ss, Cs) {
-               var ts, ks;
-               const {
-                 items: os,
-                 perFile: Ps,
-                 surfaces: Os,
-                 few: zs,
-                 bounds: hs,
-                 attributeMembers: ps
-               } = Es;
-               if (As(ss.extensionsRequired, zs) || As(ss.animations, 1 / 0) || As(ss.skins, 1 / 0)) return !0;
-               if (null !== (ts = ss.animations) && void 0 !== ts && ts.length || null !== (ks = ss.skins) && void 0 !== ks && ks.length) return !1;
- ... (217 more removed lines; see GitHub link above)
+       return null === Lb ? bb : {
+         horizontal: Math.min(bb.horizontal, Lb),
+         vertical: bb.vertical
+       }
+     }
+ 
+     function Ab(bb, Lb) {
+       return null === Lb ? bb : mb(null !== bb && void 0 !== bb ? bb : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, Lb)
+     }
+   },
+   44923: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L384-L395` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L113-L115) · [Before (L384-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L384-L395)

```diff
-       const Cs = Fs(ss.byteLength);
-       if (Cs) return Cs;
-       try {
-         const {
-           json: Cs,
-           bin: ts
-         } = (0, ks.C)(ss);
-         return Bs(Cs, ts)
-       } catch (ts) {
-         if (ts instanceof ks.s) return ts.reason;
-         throw ts
-       }
+       var Lb;
+       const Qb = (null === (Lb = Yb) || void 0 === Lb ? void 0 : Lb.conn) === bb ? Yb.reason : null;
+       return Yb = null, Qb
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L398` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L118) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L398)

```diff
-   36747: (ss, Cs, ts) => {
+   39298: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L400-L409` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L120-L123) · [Before (L400-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L400-L409)

```diff
-       e: () => fs,
-       i: () => qs,
-       m: () => Ts,
-       q: () => Ps,
-       s: () => Es,
-       t: () => Hs,
-       u: () => xs,
-       x: () => Ds,
-       A: () => Os,
-       C: () => ps
+       c: () => Ab,
+       f: () => fb,
+       j: () => rb,
+       l: () => mb
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L411-L416` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L125-L131) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L411-L416)

```diff
-     const ks = 1179937895,
-       os = 1313821514;
-     class Es extends Error {
-       constructor(ss) {
-         super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
-       }
+     var Yb = Qb(2429);
+     let Vb = null,
+       Hb = 0;
+     const Sb = new Set;
+ 
+     function rb() {
+       return Vb
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L418-L421` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L133-L135) · [Before (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L418-L421)

```diff
-     class Ps extends Error {
-       constructor(ss) {
-         super(ss), this.name = "GlbError"
-       }
+ 
+     function fb() {
+       return Hb
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L425-L477` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L139-L140) · [Before (L425-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L425-L477)

```diff
-       return Reflect.get(ss, "scene")
-     }
-     const zs = 5130562,
-       hs = "is not a binary glTF 2.0 file";
- 
-     function ps(ss) {
-       var Cs;
-       const ts = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
-         Ps = function(ss) {
-           const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
-           if (ss.byteLength < 20 || Cs.getUint32(0, !0) !== ks || 2 !== Cs.getUint32(4, !0)) return null;
-           const ts = Math.min(Cs.getUint32(8, !0), ss.byteLength),
-             Es = Cs.getUint32(12, !0);
-           if (Cs.getUint32(16, !0) !== os || 20 + Es > ts) return null;
-           let Ps;
-           try {
- ... (37 more removed lines; see GitHub link above)
+       Vb = bb, Hb++, (0, Yb.c)();
+       for (const Lb of Sb) Lb()
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L481-L487` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L144) · [Before (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L481-L487)

```diff
-       const Cs = ss.slice(ss.indexOf(",") + 1),
-         ts = Uint8Array.fromBase64;
-       if (ts) return ts(Cs).buffer;
-       const ks = atob(Cs),
-         os = new Uint8Array(ks.length);
-       for (let Es = 0; Es < ks.length; Es++) os[Es] = ks.charCodeAt(Es);
-       return os.buffer
+       Sb.add(bb)
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L489-L493` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L146-L158) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L489-L493)

```diff
-     async function Ds(ss) {
-       if (ss.startsWith("data:")) return xs(ss);
-       const Cs = await fetch(ss);
-       if (!Cs.ok) throw new Ps(`fetching ${ss} failed: ${Cs.status} ${Cs.statusText}`);
-       return await Cs.arrayBuffer()
+   },
+   44963: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb,
+       h: () => Vb
+     });
+     let Yb = {
+       fire: () => {},
+       close: () => {}
+     };
+ 
+     function Vb(bb) {
+       Yb = bb
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L495-L531` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/258.js#L160-L163) · [Before (L495-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/258.js#L495-L531)

```diff
-     const qs = {
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       fs = {
-         5120: 1,
-         5121: 1,
-         5122: 2,
-         5123: 2,
-         5125: 4,
-         5126: 4
-       },
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Hb() {
+       return Yb
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L15` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/259.js#L4-L7) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/259.js#L4-L15)

```diff
-   36749: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       animatedBlockTextures: () => zs,
-       armourAtlasUrl: () => Ps,
-       averageColors: () => hs,
-       blockAtlasUrls: () => Es,
-       blockAtlasWidth: () => ks,
-       buildHash: () => xs,
-       builtTextureIndexFingerprint: () => ps,
-       imagesPerAtlas: () => os,
-       outputHash: () => Ds,
-       rotatedBlockTextures: () => Os
+   37036: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L17-L11103` → after: `L9-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/259.js#L9-L458) · [Before (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/259.js#L17-L11103)

```diff
-     const ks = 8,
-       os = [256, 256, 256, 256, 256, 256, 130],
-       Es = [ts(36758), ts(36761), ts(36765), ts(36769), ts(36771), ts(36780), ts(36784)],
-       Ps = ts(36791),
-       Os = {
-         "alloy_kiln_top[rot[1": ts(36795),
-         "alloy_kiln_top[rot[2": ts(36803),
-         "alloy_kiln_top[rot[3": ts(36806),
-         "alloy_kiln_top[rot[4": ts(36808),
-         "auto_bench_top[rot[1": ts(36813),
-         "auto_bench_top[rot[2": ts(36820),
-         "auto_bench_top[rot[3": ts(36825),
-         "auto_bench_top[rot[4": ts(36831),
-         "belt_tunnel_exit_top[rot[1": ts(36834),
-         "belt_tunnel_exit_top[rot[2": ts(36843),
-         "belt_tunnel_exit_top[rot[3": ts(36852),
- ... (11071 more removed lines; see GitHub link above)
+     var Yb = Qb(5331);
+ 
+     function Vb() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const bb = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const Lb = new BroadcastChannel(Yb.n);
+         Lb.postMessage({
+           stored: bb
+         }), Lb.close()
+       } catch {
+         return null
+       }
+       return bb
+     }
+ 
+ ... (434 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L286` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L4-L286)

```diff
-   38782: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       WasmTextureWorker: () => ws
-     });
-     var ks = ts(698),
-       os = ts(5136),
-       Es = ts(38790),
-       Ps = ts.n(Es);
- 
-     function Os() {
-       return Ps()('(()=>{var ss={d:(Cs,ts)=>{for(var ks in ts)ss.o(ts,ks)&&!ss.o(Cs,ks)&&Object.defineProperty(Cs,ks,{enumerable:!0,get:ts[ks]})},o:(ss,Cs)=>Object.prototype.hasOwnProperty.call(ss,Cs),r:ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(s … [truncated]
-     }
-     var zs = ts(38793),
-       hs = ts(5158),
-       ps = ts(5179),
-       xs = ts(5174),
- ... (267 more removed lines; see GitHub link above)
+   37058: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L290-L291` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L8-L16) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L290-L291)

```diff
-       k: () => Es,
-       l: () => Ps
+       l: () => ib,
+       m: () => Sb,
+       n: () => rb,
+       p: () => Hb,
+       q: () => kb,
+       u: () => wb,
+       y: () => Xb,
+       C: () => fb,
+       G: () => Fb
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L293-L302` → after: `L18-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L18-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L18-L148) · [Before (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L293-L302)

```diff
-     const ks = 1024,
-       os = 1024 * ks;
- 
-     function Es(ss) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, ss / os)))
-     }
- 
-     function Ps(ss) {
-       return (ss / os).toFixed(1)
-     }
+     const Yb = 1179937895,
+       Vb = 1313821514;
+     class Hb extends Error {
+       constructor(bb) {
+         super(`GLB refused: it ${bb}`), this.reason = bb, this.name = "GlbRefused"
+       }
+     }
+     class Sb extends Error {
+       constructor(bb) {
+         super(bb), this.name = "GlbError"
+       }
+     }
+     class rb extends Sb {
+       constructor(bb, Lb, Qb) {
+         super(`fetching ${bb} failed: ${0===Lb?Qb:`${Lb} ${Qb}`}`), this.status = Lb
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L304-L306` → after: `L150-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L150-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L150-L185) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L304-L306)

```diff
-   38790: ss => {
-     ss.exports = function(ss, Cs, ts, ks) {
-       var os = self || window;
+   37042: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       packDisplayName: () => Tb,
+       packModelMessage: () => kb,
+       packModelSummary: () => ab,
+       refusedPackModels: () => ib
+     });
+     var Yb = Qb(37050),
+       Vb = Qb(37058);
+     const Hb = "DRACO",
+       Sb = 0,
+       rb = 1,
+       fb = 0,
+       mb = 1,
+       Ab = 32768;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L308-L313` → after: `L187-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L187-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L187-L227) · [Before (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L308-L313)

```diff
-         try {
-           var Es;
-           try {
-             Es = new os.Blob([ss])
-           } catch (hs) {
-             (Es = new(os.BlobBuilder || os.WebKitBlobBuilder || os.MozBlobBuilder || os.MSBlobBuilder)).append(ss), Es = Es.getBlob()
+         for (let bb = 0; bb < Hb.length; bb++)
+           if (Yb() !== Hb.charCodeAt(bb)) return null;
+         const Lb = Yb(),
+           wb = Yb(),
+           Xb = Yb(),
+           Gb = Yb(),
+           Tb = Yb() | Yb() << 8;
+         if (2 !== Lb) return null;
+         0 !== (Tb & Ab) && function(bb, Lb, Qb) {
+           const Yb = () => {
+               Lb(Qb())
+             },
+             Vb = () => {
+               let Qb = 1,
+                 Vb = !0;
+               for (; Qb > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L322-L325` → after: `L230-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L230-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/260.js#L230-L307) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/260.js#L322-L325)

```diff
-       } catch (hs) {
-         if (!ks) throw Error("Inline worker is not supported");
-         return new os[Cs](ks, ts)
-       }
+         if (Gb !== mb) return null;
+         Yb(), wb < 2 && Fb();
+         const ib = Fb();
+         return {
+           faces: Fb(),
+           vertices: ib,
+           minor: wb
+         }
+       } catch {
+         return null
+       }
+     }
+ 
+     function wb(bb, Lb, Qb) {
+       var Yb, Vb;
+       if (null === (Yb = null === (Vb = bb.extensionsUsed) || void 0 === Vb ? void 0 : Vb.includes("KHR_draco_mesh_compression")) || void 0 === Yb || !Yb) return null;
+ ... (62 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5-L8` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L4-L67) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L5-L8)

```diff
-   43021: (ss, Cs, ts) => {
-     function ks() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   37050: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => ob,
+       e: () => Mb,
+       h: () => pb
+     });
+     var Yb = Qb(37058);
+     const Vb = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L11` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L70) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L11)

```diff
-       return ss instanceof Uint8Array && (!ks() || !Buffer.isBuffer(ss))
+       return bb.toLocaleString("en-US")
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L14-L15` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L73-L74) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L14-L15)

```diff
-     function Es(ss) {
-       return ss instanceof ArrayBuffer
+     function ib(bb, Lb, Qb) {
+       return bb > Lb ? `has ${kb(bb)} ${Qb} (the limit is ${kb(Lb)})` : null
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L18-L37` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L77-L78) · [Before (L18-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L18-L37)

```diff
-     function Ps(ss) {
-       return !!ks() && Buffer.isBuffer(ss)
-     }
-     var Os = ts(43029).d,
-       zs = ts(43032).b,
-       hs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Cs.d = function(ss) {
-       if (!os(ss) && !Es(ss) && !Ps(ss)) throw new TypeError(hs);
-       var Cs = !1,
-         ts = !1;
-       os(ss) ? Cs = !0 : Es(ss) && (ts = !0, ss = new Uint8Array(ss));
-       var ks, Os, ps, xs = new zs(ss),
-         Ds = xs.maxCompressedLength();
-       if (Cs ? (ks = new Uint8Array(Ds), ps = xs.compressToBuffer(ks)) : ts ? (ks = new ArrayBuffer(Ds), Os = new Uint8Array(ks), ps = xs.compressToBuffer(Os)) : (ks = Buffer.alloc(Ds), ps = xs.compressToBuffer(ks)), !ks.slice) {
-         var qs = new Uint8Array(Array.prototype.slice.call(ks, 0, ps));
-         if (Cs) return qs;
- ... (4 more removed lines; see GitHub link above)
+     function ab(bb, Lb) {
+       return Number.isInteger(bb) && bb >= 0 && bb < (null !== Lb && void 0 !== Lb ? Lb : 0)
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L43-L44` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L81-L82) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L43-L44)

```diff
-     function ks(ss, Cs) {
-       return 506832829 * ss >>> Cs
+     function lb(bb) {
+       return Number.isInteger(bb) && bb >= 0
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L48` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L86) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L48)

```diff
-       return ss[Cs] + (ss[Cs + 1] << 8) + (ss[Cs + 2] << 16) + (ss[Cs + 3] << 24)
+       return void 0 !== bb && (!Array.isArray(bb) || bb.length > Lb)
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L51-L52` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L89-L90) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L51-L52)

```diff
-     function Es(ss, Cs, ts) {
-       return ss[Cs] === ss[ts] && ss[Cs + 1] === ss[ts + 1] && ss[Cs + 2] === ss[ts + 2] && ss[Cs + 3] === ss[ts + 3]
+     function sb(bb, Lb) {
+       return "object" === typeof bb && null !== bb && Object.keys(bb).length > Lb
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L55-L60` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L93-L95) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L55-L60)

```diff
-     function Ps(ss, Cs, ts, ks, os) {
-       return ts <= 60 ? (ks[os] = ts - 1 << 2, os += 1) : ts < 256 ? (ks[os] = 240, ks[os + 1] = ts - 1, os += 2) : (ks[os] = 244, ks[os + 1] = ts - 1 & 255, ks[os + 2] = ts - 1 >>> 8, os += 3),
-         function(ss, Cs, ts, ks, os) {
-           var Es;
-           for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
-         }(ss, Cs, ks, os, ts), os + ts
+     function xb(bb) {
+       var Lb;
+       return `${bb.normalized?"normalized ":""}${null!==(Lb=Yb.h[bb.componentType])&&void 0!==Lb?Lb:bb.componentType} ${bb.type}`
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L63-L64` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L98-L103) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L63-L64)

```diff
-     function Os(ss, Cs, ts, ks) {
-       return ks < 12 && ts < 2048 ? (ss[Cs] = 1 + (ks - 4 << 2) + (ts >>> 8 << 5), ss[Cs + 1] = 255 & ts, Cs + 2) : (ss[Cs] = 2 + (ks - 1 << 2), ss[Cs + 1] = 255 & ts, ss[Cs + 2] = ts >>> 8, Cs + 3)
+     function zb(bb) {
+       const Lb = Lb => {
+         var Qb;
+         return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : -1
+       };
+       return 255 === Lb(0) && 216 === Lb(1) ? "JPEG" : 82 === Lb(0) && 73 === Lb(1) && 87 === Lb(8) && 69 === Lb(9) ? "WebP" : 171 === Lb(0) && 75 === Lb(1) && 84 === Lb(2) && 88 === Lb(3) ? "KTX2" : "non-PNG"
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L67-L69` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L106-L107) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L67-L69)

```diff
-     function zs(ss, Cs, ts, ks) {
-       for (; ks >= 68;) Cs = Os(ss, Cs, ts, 64), ks -= 64;
-       return ks > 64 && (Cs = Os(ss, Cs, ts, 60), ks -= 60), Os(ss, Cs, ts, ks)
+     function Pb(bb) {
+       return bb.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Lb, Qb) => bb[Qb] === Lb)) && 73 === bb[12] && 72 === bb[13] && 68 === bb[14] && 82 === bb[15]
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L72-L105` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L110-L111) · [Before (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L72-L105)

```diff
-     function hs(ss, Cs, Os, hs, ps) {
-       for (var xs = 1; 1 << xs <= Os && xs <= 14;) xs += 1;
-       var Ds = 32 - (xs -= 1);
-       "undefined" === typeof ts[xs] && (ts[xs] = new Uint16Array(1 << xs));
-       var qs, fs = ts[xs];
-       for (qs = 0; qs < fs.length; qs++) fs[qs] = 0;
-       var Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls = Cs + Os,
-         Vs = Cs,
-         Gs = Cs,
-         as = !0;
-       if (Os >= 15)
-         for (Hs = ls - 15, Ms = ks(os(ss, Cs += 1), Ds); as;) {
-           As = 32, ws = Cs;
-           do {
-             if (Ts = Ms, Ss = As >>> 5, As += 1, ws = (Cs = ws) + Ss, Cs > Hs) {
-               as = !1;
- ... (18 more removed lines; see GitHub link above)
+     function gb(bb) {
+       return /^[aeiou]/i.test(bb) ? `an ${bb}` : `a ${bb}`
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L109` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L115-L116) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L109)

```diff
-       this.array = ss
+       const Lb = bb.byteStride;
+       return void 0 === Lb || Number.isInteger(Lb) && Lb >= 4 && Lb <= 252 && Lb % 4 === 0
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L131-L133` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L119-L124) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L131-L133)

```diff
-     function ks(ss, Cs, ts, ks, os) {
-       var Es;
-       for (Es = 0; Es < os; Es++) ts[ks + Es] = ss[Cs + Es]
+     function eb(bb, Lb, Qb) {
+       var Yb, Vb;
+       const Hb = null === (Yb = bb.bufferViews) || void 0 === Yb ? void 0 : Yb[Qb];
+       if (!Hb || !Lb || 0 !== Hb.buffer) return null;
+       const Sb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0;
+       return !lb(Sb) || !lb(Hb.byteLength) || Sb + Hb.byteLength > Lb.byteLength ? null : Lb.subarray(Sb, Sb + Hb.byteLength)
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L136-L138` → after: `L127-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L127-L139) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L136-L138)

```diff
-     function os(ss, Cs, ts, ks) {
-       var os;
-       for (os = 0; os < ks; os++) ss[Cs + os] = ss[Cs - ts + os]
+     function Kb(bb, Lb) {
+       var Qb, Vb, Hb;
+       const Sb = Yb.q[Lb.type],
+         rb = Yb.d[Lb.componentType];
+       if (!Sb || !rb || !Number.isInteger(Lb.count) || Lb.count < 0) return !1;
+       if (void 0 === Lb.bufferView) return !0;
+       const fb = null === (Qb = bb.bufferViews) || void 0 === Qb ? void 0 : Qb[Lb.bufferView],
+         mb = null !== (Vb = Lb.byteOffset) && void 0 !== Vb ? Vb : 0;
+       if (!fb || !lb(mb) || mb % rb !== 0) return !1;
+       const Ab = Sb * rb,
+         Fb = null !== (Hb = fb.byteStride) && void 0 !== Hb ? Hb : Ab;
+       if (Fb < Ab) return !1;
+       return (0 === Lb.count ? 0 : mb + Fb * (Lb.count - 1) + Ab) <= fb.byteLength
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L142` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L143) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L142)

```diff
-       this.array = ss, this.pos = 0
+       return bb > Vb.fileBytes ? `is ${(bb/Sb).toFixed(1)} MiB (the limit is ${Vb.fileBytes/Sb} MiB)` : null
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L144-L180` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L145-L146) · [Before (L144-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L144-L180)

```diff
-     Es.prototype.readUncompressedLength = function() {
-       for (var ss, Cs, ts = 0, ks = 0; ks < 32 && this.pos < this.array.length;) {
-         if (ss = this.array[this.pos], this.pos += 1, (Cs = 127 & ss) << ks >>> ks !== Cs) return -1;
-         if (ts |= Cs << ks, ss < 128) return ts;
-         ks += 7
-       }
-       return -1
-     }, Es.prototype.uncompressToBuffer = function(ss) {
-       for (var Cs, Es, Ps, Os, zs = this.array, hs = zs.length, ps = this.pos, xs = 0; ps < zs.length;)
-         if (Cs = zs[ps], ps += 1, 0 === (3 & Cs)) {
-           if ((Es = 1 + (Cs >>> 2)) > 60) {
-             if (ps + 3 >= hs) return !1;
-             Ps = Es - 60, Es = 1 + ((Es = zs[ps] + (zs[ps + 1] << 8) + (zs[ps + 2] << 16) + (zs[ps + 3] << 24)) & ts[Ps]), ps += Ps
-           }
-           if (ps + Es > hs) return !1;
-           ks(zs, ps, ss, xs, Es), ps += Es, xs += Es
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Mb(bb, Lb) {
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L182-L676` → after: `L148-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L148-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L148-L180) · [Before (L182-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L182-L676)

```diff
-         try {
-           var Es;
-           try {
-             Es = new os.Blob([ss])
-           } catch (hs) {
-             (Es = new(os.BlobBuilder || os.WebKitBlobBuilder || os.MozBlobBuilder || os.MSBlobBuilder)).append(ss), Es = Es.getBlob()
-           }
-           var Ps = os.URL || os.webkitURL,
-             Os = Ps.createObjectURL(Es),
-             zs = new os[Cs](Os, ts);
-           return Ps.revokeObjectURL(Os), zs
-         } catch (hs) {
-           return new os[Cs]("data:application/javascript,".concat(encodeURIComponent(ss)), ts)
-         }
-       } catch (hs) {
-         if (!ks) throw Error("Inline worker is not supported");
- ... (479 more removed lines; see GitHub link above)
+         return function(bb, Lb) {
+           var Qb, Sb, Fb, kb, lb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb;
+           const ub = Array.isArray(bb.extensionsUsed) && bb.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(bb, Lb) {
+               var Qb, Yb;
+               const {
+                 items: Vb,
+                 perFile: Sb,
+                 surfaces: rb,
+                 few: fb,
+                 bounds: mb,
+                 attributeMembers: Ab
+               } = Hb;
+               if (Nb(bb.extensionsRequired, fb) || Nb(bb.animations, 1 / 0) || Nb(bb.skins, 1 / 0)) return !0;
+               if (null !== (Qb = bb.animations) && void 0 !== Qb && Qb.length || null !== (Yb = bb.skins) && void 0 !== Yb && Yb.length) return !1;
+               if ([
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L678-L728` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L182-L184) · [Before (L678-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L678-L728)

```diff
-           }(0, os.Gc)(ts);
-           const qs = (0, os.Gc)(ts);
-           if (0 === qs)(0, os.Gc)(ts);
-           else if (1 === qs) {
-             ts.skipBits(1), (0, os.Hc)(ts), (0, os.Hc)(ts);
-             const ss = (0, os.Gc)(ts);
-             for (let Cs = 0; Cs < ss; Cs++)(0, os.Hc)(ts)
-           }(0, os.Gc)(ts), ts.skipBits(1);
-           const fs = (0, os.Gc)(ts),
-             Ts = (0, os.Gc)(ts),
-             Ms = 16 * (fs + 1),
-             ws = 16 * (Ts + 1);
-           let Xs = Ms,
-             As = ws;
-           const Ss = ts.readBits(1);
-           Ss || ts.skipBits(1), ts.skipBits(1);
- ... (35 more removed lines; see GitHub link above)
+               for (const Hb of null !== (Gb = bb.scenes) && void 0 !== Gb ? Gb : []) {
+                 var Gb;
+                 if (Nb(Hb.nodes, Vb)) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L824-L837` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L187-L190) · [Before (L824-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L824-L837)

```diff
-               3 === Ds && (qs = Cs.readBits(1));
-               const fs = (0, os.Gc)(Cs),
-                 Ts = (0, os.Gc)(Cs);
-               let Ms = fs,
-                 ws = Ts;
-               if (Cs.readBits(1)) {
-                 const ss = (0, os.Gc)(Cs),
-                   ts = (0, os.Gc)(Cs),
-                   ks = (0, os.Gc)(Cs),
-                   Es = (0, os.Gc)(Cs);
-                 let Ps = 1,
-                   Os = 1;
-                 const zs = 0 === qs ? Ds : 0;
-                 1 === zs ? (Ps = 2, Os = 2) : 2 === zs && (Ps = 2, Os = 1), Ms -= (ss + ts) * Ps, ws -= (ks + Es) * Os
+               for (const Hb of null !== (kb = bb.nodes) && void 0 !== kb ? kb : []) {
+                 var kb, ib, ab;
+                 if (Nb(Hb.children, Sb)) return !0;
+                 Tb += null !== (ib = null === (ab = Hb.children) || void 0 === ab ? void 0 : ab.length) && void 0 !== ib ? ib : 0
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L839-L842` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L192) · [Before (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L839-L842)

```diff
-               const Xs = (0, os.Gc)(Cs),
-                 As = (0, os.Gc)(Cs);
-               (0, os.Gc)(Cs);
-               const Ss = Cs.readBits(1);
+               if (Tb > Sb) return !0;
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L844-L885` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L194-L202) · [Before (L844-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L844-L885)

```diff
-               for (let ss = Ss ? 0 : ts; ss <= ts; ss++)(0, os.Gc)(Cs), us = (0, os.Gc)(Cs), (0, os.Gc)(Cs);
-               (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.readBits(1) && Cs.readBits(1) && Fs(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.readBits(1) && (Cs.skipBits(4), Cs.skipBits(4), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.skipBits … [truncated]
-               const ns = (0, os.Gc)(Cs);
-               if (Bs(Cs, ns), Cs.readBits(1)) {
-                 const ss = (0, os.Gc)(Cs);
-                 for (let ts = 0; ts < ss; ts++)(0, os.Gc)(Cs), Cs.skipBits(1)
-               }
-               Cs.skipBits(1), Cs.skipBits(1);
-               let vs = 2,
-                 ls = 2,
-                 Vs = 2,
-                 Gs = 0,
-                 bs = 0,
-                 Ks = {
-                   num: 1,
-                   den: 1
- ... (26 more removed lines; see GitHub link above)
+               for (const Hb of null !== (xb = bb.meshes) && void 0 !== xb ? xb : []) {
+                 var xb;
+                 if (!Array.isArray(Hb.primitives)) return !0;
+                 if (lb += Hb.primitives.length, lb > Sb) return !0;
+                 for (const bb of Hb.primitives) {
+                   var zb;
+                   const Qb = Lb ? null === (zb = bb.extensions) || void 0 === zb ? void 0 : zb.KHR_draco_mesh_compression : void 0;
+                   if (sb(bb.attributes, Ab) || sb(null === Qb || void 0 === Qb ? void 0 : Qb.attributes, Ab)) return !0
+                 }
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L887-L1243` → after: `L204-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L204-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L204-L257) · [Before (L887-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L887-L1243)

```diff
-             } catch (Cs) {
-               return Es.e._error("Error parsing HEVC SPS:", Cs), null
-             }
-           })(ts[0]);
-           if (!Os) return null;
-           let zs = 0;
-           if (ks.length > 0) {
-             const ss = ks[0],
-               Cs = new ps.d(Hs(ss));
-             Cs.skipBits(16), (0, os.Gc)(Cs), (0, os.Gc)(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.skipBits(3), Cs.skipBits(1), Cs.skipBits(1), (0, os.Gc)(Cs), (0, os.Gc)(Cs), (0, os.Hc)(Cs), Cs.skipBits(1), Cs.skipBits(1), Cs.readBits(1) && (0, os.Gc)(Cs), (0, os.Hc)(Cs), (0, os.Hc … [truncated]
-             const ts = Cs.readBits(1),
-               Es = Cs.readBits(1);
-             zs = ts || Es ? ts && !Es ? 2 : !ts && Es ? 3 : 0 : 0
-           }
-           const xs = [...Cs.length ? [{
-             arrayCompleteness: 1,
- ... (341 more removed lines; see GitHub link above)
+               return !1
+             }(bb, ub)) return rb;
+           const cb = null === (Qb = bb.asset) || void 0 === Qb ? void 0 : Qb.version;
+           if ("string" !== typeof cb || !/^2\.\d+/.test(cb)) return `uses glTF version ${null!==cb&&void 0!==cb?cb:"(none)"}`;
+           const yb = null === (Sb = bb.asset) || void 0 === Sb ? void 0 : Sb.minVersion;
+           if (void 0 !== yb && "2.0" !== yb) return `uses glTF version ${yb}`;
+           for (const Yb of null !== (Wb = bb.extensionsRequired) && void 0 !== Wb ? Wb : []) {
+             var Wb;
+             if (!mb.has(Yb)) return `requires the glTF extension ${Yb}`
+           }
+           if (null !== (Fb = bb.animations) && void 0 !== Fb && Fb.length) return "has animations";
+           if (null !== (kb = bb.skins) && void 0 !== kb && kb.length) return "uses skins";
+           const Db = null !== (lb = bb.buffers) && void 0 !== lb ? lb : [];
+           for (const [Yb, Vb] of Db.entries()) {
+             if (void 0 !== Vb.uri) return fb;
+             if (Yb > 0 || !Lb) return rb
+ ... (38 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1245-L1250` → after: `L259-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L259-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L259-L272) · [Before (L1245-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1245-L1250)

```diff
-           of is(ss)) {
-           if (1 !== Cs) continue;
-           const ss = new ps.d(ts),
-             ks = ss.readBits(3),
-             os = (ss.readBits(1), ss.readBits(1));
-           let Es = 0,
+           for (const Yb of Rb) {
+             if (void 0 !== Yb.matrix) return "uses node matrices";
+             if (void 0 !== Yb.skin) return "uses skins";
+             if (void 0 !== Yb.weights) return "uses morph targets";
+             if (void 0 !== Yb.mesh && !ab(Yb.mesh, db.length)) return rb;
+             const bb = [
+               [Yb.translation, 3],
+               [Yb.rotation, 4],
+               [Yb.scale, 3]
+             ];
+             for (const [Lb, Qb] of bb)
+               if (void 0 !== Lb && (!Array.isArray(Lb) || Lb.length !== Qb || !Lb.every((bb => Number.isFinite(bb))))) return rb
+           }
+           let mL = -1,
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1252-L1261` → after: `L274-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L274-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L274-L289) · [Before (L1252-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1252-L1261)

```diff
-             Os = 0;
-           if (os) Es = ss.readBits(5);
-           else {
-             let Cs = 0;
-             if (ss.readBits(1)) {
-               ss.skipBits(32), ss.skipBits(32);
-               if (ss.readBits(1)) {
-                 let Cs = 0;
-                 for (; Cs < 32 && !ss.readBits(1);) Cs++;
-                 Cs < 32 && ss.skipBits(Cs)
+             FL = 0,
+             wL = null;
+           for (const Vb of db) {
+             if (void 0 !== Vb.weights) return "uses morph targets";
+             if (0 === Vb.primitives.length) return rb;
+             for (const Qb of Vb.primitives) {
+               var XL, GL;
+               const Vb = null !== (XL = Qb.mode) && void 0 !== XL ? XL : 4;
+               var TL;
+               if (4 !== Vb && 0 !== Vb) return `uses ${null!==(TL=Gb[Vb])&&void 0!==TL?TL:`mode ${Vb}`} primitives`;
+               if (void 0 !== Qb.targets) return "uses morph targets";
+               if (void 0 !== Qb.material && !ab(Qb.material, bL.length)) return rb;
+               const Hb = ub ? null === (GL = Qb.extensions) || void 0 === GL ? void 0 : GL.KHR_draco_mesh_compression : void 0;
+               if (Hb) {
+                 if (4 !== Vb) return "uses Draco-compressed points";
+                 if (!eb(bb, Lb, Hb.bufferView) || "object" !== typeof Hb.attributes) return rb
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1263-L1272` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L291-L304) · [Before (L1263-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1263-L1272)

```diff
-               Cs = ss.readBits(1), Cs && (Os = ss.readBits(5), ss.skipBits(32), ss.skipBits(5), ss.skipBits(5))
-             }
-             const ts = ss.readBits(1),
-               ks = ss.readBits(5);
-             for (let os = 0; os <= ks; os++) {
-               ss.skipBits(12);
-               const ks = ss.readBits(5);
-               if (0 === os && (Es = ks), ks > 7) {
-                 const Cs = ss.readBits(1);
-                 0 === os && (Ps = Cs)
+               const Sb = Qb.attributes;
+               if ("object" !== typeof Sb || null === Sb) return rb;
+               if (void 0 === Sb.POSITION) return "has a primitive with no positions";
+               if (!ab(Sb.POSITION, Zb.length)) return rb;
+               const fb = Zb[Sb.POSITION].count;
+               for (const [bb, Lb] of Object.entries(Sb)) {
+                 if (!ab(Lb, Zb.length)) return rb;
+                 if (/^(JOINTS|WEIGHTS)_\d+$/.test(bb)) return "uses skins";
+                 const Qb = Zb[Lb],
+                   Yb = Ab[bb];
+                 if (Yb && (Qb.componentType !== Tb || Qb.normalized || Qb.type !== Yb)) return `stores ${bb} as ${xb(Qb)}`;
+                 const Vb = wb[bb];
+                 if (Vb && (Qb.type !== Vb.type || !Vb.componentTypes.includes(Qb.componentType) || Qb.componentType === Tb === !!Qb.normalized)) return `stores ${bb} as ${xb(Qb)}`;
+                 if (Xb.has(bb) && Qb.count !== fb) return "has vertex attributes of different lengths"
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1275-L1277` → after: `L307-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L307-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L307-L320) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1275-L1277)

```diff
-                 if (ss.readBits(1)) {
-                   const Cs = Os + 1;
-                   ss.skipBits(Cs), ss.skipBits(Cs), ss.skipBits(1)
+                 if (void 0 === Qb.indices) return rb;
+                 for (const Lb in Hb.attributes)
+                   if (Xb.has(Lb) && void 0 === Sb[Lb]) return rb;
+                 if (void 0 === Hb.attributes.POSITION) return rb;
+                 const bb = ab(Qb.indices, Zb.length) ? Zb[Qb.indices].count : -1;
+                 if (0 === bb) return rb;
+                 if (-1 === mL) mL = Hb.bufferView, AL = fb, FL = bb;
+                 else {
+                   wL ??= new Map([
+                     [mL, [AL, FL]]
+                   ]);
+                   const Lb = wL.get(Hb.bufferView);
+                   if (Lb && (Lb[0] !== fb || Lb[1] !== bb)) return rb;
+                   wL.set(Hb.bufferView, null !== Lb && void 0 !== Lb ? Lb : [fb, bb])
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1280-L1281` → after: `L323-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L323-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L323-L332) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1280-L1281)

```diff
-               if (ts) {
-                 ss.readBits(1) && ss.skipBits(4)
+               let mb = fb;
+               if (void 0 !== Qb.indices) {
+                 if (!ab(Qb.indices, Zb.length)) return rb;
+                 const bb = Zb[Qb.indices];
+                 if ("SCALAR" !== bb.type) return rb;
+                 if (5121 === bb.componentType) return "uses 8-bit indices";
+                 var kL;
+                 if (5123 !== bb.componentType && 5125 !== bb.componentType) return `stores indices as ${null!==(kL=Yb.h[bb.componentType])&&void 0!==kL?kL:bb.componentType}`;
+                 if (!Hb && void 0 === bb.bufferView) return rb;
+                 mb = bb.count
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1315-L1316` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L338) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1315-L1316)

```diff
-             Ss = 1,
-             us = 1,
+             aL = 0,
```

#### 29. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1318-L1503` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L340-L343) · [Before (L1318-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1318-L1503)

```diff
-           return Ts ? As = ss.readBits(1) : 1 === Ms && 13 === ws && 0 === Xs ? (As = 1, Ss = 0, us = 0) : (As = ss.readBits(1), 0 === ks ? (Ss = 1, us = 1) : 1 === ks ? (Ss = 0, us = 0) : 12 === Hs ? (Ss = ss.readBits(1), us = Ss ? ss.readBits(1) : 0) : (Ss = 1, us = 0), Ss && u … [truncated]
-             profile: ks,
-             level: Es,
-             tier: Ps,
-             bitDepth: Hs,
-             monochrome: Ts,
-             chromaSubsamplingX: Ss,
-             chromaSubsamplingY: us,
-             chromaSamplePosition: ns,
-             videoFullRangeFlag: As,
-             colourPrimaries: Ms,
-             transferCharacteristics: ws,
-             matrixCoefficients: Xs
-           }
-         }
-         return null
- ... (170 more removed lines; see GitHub link above)
+           for (let Yb = 0; Yb < Rb.length; Yb++) {
+             const bb = Rb[Yb].mesh;
+             if (void 0 !== bb && SL.has(Yb))
+               for (const Lb of db[bb].primitives) lL++, iL += Zb[Lb.attributes.POSITION].count, void 0 !== Lb.indices && (aL += Zb[Lb.indices].count)
```

#### 30. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1505-L1573` → after: `L345-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L345-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L345-L358) · [Before (L1505-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1505-L1573)

```diff
-           of(0, os.gc)(Cs)) switch (xs) {
-           case "title":
-             hs("TITLE", Hs);
-             break;
-           case "description":
-             hs("DESCRIPTION", Hs);
-             break;
-           case "artist":
-             hs("ARTIST", Hs);
-             break;
-           case "album":
-             hs("ALBUM", Hs);
-             break;
-           case "albumArtist":
-             hs("ALBUMARTIST", Hs);
-             break;
- ... (53 more removed lines; see GitHub link above)
+           const NL = null !== (Cb = null !== (qb = ib(iL, Vb.vertices, "vertices")) && void 0 !== qb ? qb : ib(aL, Vb.indices, "indices")) && void 0 !== Cb ? Cb : ib(lL, Vb.primitives, "primitives");
+           if (NL) return NL;
+           for (const Yb of bL) {
+             var sL, xL;
+             if (void 0 !== Yb.emissiveTexture) return "uses an emissive texture";
+             const Lb = null !== (sL = Yb.alphaMode) && void 0 !== sL ? sL : "OPAQUE";
+             if ("OPAQUE" !== Lb && "MASK" !== Lb && "BLEND" !== Lb) return rb;
+             const Qb = null === (xL = Yb.pbrMetallicRoughness) || void 0 === xL ? void 0 : xL.baseColorTexture;
+             if (Qb) {
+               var zL, PL, gL, JL, eL;
+               const Lb = null !== (zL = bb.extensionsUsed) && void 0 !== zL && zL.includes("KHR_texture_transform") ? null === (PL = Qb.extensions) || void 0 === PL ? void 0 : PL.KHR_texture_transform : void 0;
+               if (0 !== (null !== (gL = Qb.texCoord) && void 0 !== gL ? gL : 0) || 0 !== (null !== (JL = null === Lb || void 0 === Lb ? void 0 : Lb.texCoord) && void 0 !== JL ? JL : 0)) return "uses a second UV set";
+               const Yb = LL[Qb.index];
+               if (!Yb || !ab(Yb.source, QL.length) || void 0 !== Yb.sampler && !ab(Yb.sampler, null === (eL = bb.samplers) || void 0 === eL ? void 0 : eL.length)) return rb
```

#### 31. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1576-L1581` → after: `L361-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L361-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L361-L378) · [Before (L1576-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L1576-L1581)

```diff
-         const ps = new Uint8Array(4);
-         (0, os.pd)(ps).setUint32(0, zs.length, !0), ks.splice(2, 0, ps);
-         const Ds = ks.reduce(((ss, Cs) => ss + Cs.length), 0),
-           qs = new Uint8Array(Ds);
-         let fs = 0;
-         for (const os of ks) qs.set(os, fs), fs += os.length;
+           for (const Yb of QL) {
+             if (void 0 !== Yb.uri) return fb;
+             if (void 0 === Yb.bufferView) return rb;
+             const Qb = eb(bb, Lb, Yb.bufferView);
+             if (!Qb) return rb;
+             if ("image/png" !== Yb.mimeType) {
+               var KL, pL, ML;
+               return `has ${gb(null!==(KL=null!==(pL={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(ML=Yb.mimeType)&&void 0!==ML?ML:""])&&void 0!==pL?pL:Yb.mimeType)&&void 0!==KL?KL:"untyped")} image`
+             }
+             if (!Pb(Qb)) return `has ${gb(zb(Qb))} image`;
+             const Hb = new DataView(Qb.buffer, Qb.byteOffset, Qb.byteLength),
+               Sb = Hb.getUint32(16),
+               mb = Hb.getUint32(20);
+             if (Sb > Vb.imageSide || mb > Vb.imageSide) return `has a ${Sb} \xd7 ${mb} image (the limit is ${Vb.imageSide})`
+           }
+           return null
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2684-L2952` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L382) · [Before (L2684-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L2684-L2952)

```diff
-     const qs = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       fs = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (253 more removed lines; see GitHub link above)
+ 
```

#### 33. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2954-L3911` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L384-L386) · [Before (L2954-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L2954-L3911)

```diff
-       if (!ss) throw new Error("Assertion failed.")
-     }
-     ts.d(Cs, {
-       $: () => XC,
-       $b: () => Ms,
-       A: () => aC,
-       Ac: () => vC,
-       Ad: () => iC,
-       B: () => GC,
-       Cb: () => fC,
-       Db: () => TC,
-       Dd: () => Ss,
-       Ec: () => kC,
-       F: () => is,
-       Fc: () => ys,
-       Gc: () => Xs,
- ... (942 more removed lines; see GitHub link above)
+       const Lb = pb(bb.byteLength);
+       if (Lb) return Lb;
+       try {
```

#### 34. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3913-L8302` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/261.js#L388-L394) · [Before (L3913-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/261.js#L3913-L8302)

```diff
-           littleEndian: Cs,
-           sampleSize: ts
-         } = (0, os.O)(ss.track.source._codec);
-         return Us("pcmC", 0, 0, [us(+Cs), us(8 * ts)])
-       },
-       SC = ss => {
-         (0, Os.I)(ss.info.primingPacket);
-         const Cs = (0, Hs.X)(ss.info.primingPacket.data);
-         if (!Cs) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
-         const ts = new Uint8Array(3),
-           ks = new Ts.d(ts);
-         return ks.writeBits(2, Cs.fscod), ks.writeBits(5, Cs.bsid), ks.writeBits(3, Cs.bsmod), ks.writeBits(3, Cs.acmod), ks.writeBits(1, Cs.lfeon), ks.writeBits(5, Cs.bitRateCode), ks.writeBits(5, 0), gs("dac3", [...ts])
-       },
-       uC = ss => {
-         (0, Os.I)(ss.info.primingPacket);
-         const Cs = (0, Hs.bb)(ss.info.primingPacket.data);
- ... (4374 more removed lines; see GitHub link above)
+           json: Lb,
+           bin: Qb
+         } = (0, Yb.G)(bb);
+         return Mb(Lb, Qb)
+       } catch (Qb) {
+         if (Qb instanceof Yb.p) return Qb.reason;
+         throw Qb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   44725: (ss, Cs, ts) => {
+   37066: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/262.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/262.js#L6)

```diff
-       default: () => Es
+       animatedBlockTextures: () => fb,
+       armourAtlasUrl: () => Sb,
+       averageColors: () => mb,
+       blockAtlasUrls: () => Hb,
+       blockAtlasWidth: () => Yb,
+       buildHash: () => Fb,
+       builtTextureIndexFingerprint: () => Ab,
+       imagesPerAtlas: () => Vb,
+       outputHash: () => wb,
+       rotatedBlockTextures: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L37` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/262.js#L17-L11103) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/262.js#L8-L37)

```diff
-     var ks = ts(38790),
-       os = ts.n(ks);
- 
-     function Es() {
-       return os()('/*! For license information please see replayMoments.worker.8e9bfffc.worker.js.LICENSE.txt */\n(()=>{var ss={10:(ss,Cs,ts)=>{var ks=ts(18),os=ts(28);ss.exports={Protocol:ks.Service,assemble:ks.assembleProtocol},os.copyOwnProperties(ks,ss.exports)},18:(ss,Cs,ts) … [truncated]
-     }
-   },
-   38790: ss => {
-     ss.exports = function(ss, Cs, ts, ks) {
-       var os = self || window;
-       try {
-         try {
-           var Es;
-           try {
-             Es = new os.Blob([ss])
-           } catch (hs) {
- ... (14 more removed lines; see GitHub link above)
+     const Yb = 8,
+       Vb = [256, 256, 256, 256, 256, 256, 130],
+       Hb = [Qb(37068), Qb(37073), Qb(37081), Qb(37083), Qb(37092), Qb(37098), Qb(37104)],
+       Sb = Qb(37111),
+       rb = {
+         "alloy_kiln_top[rot[1": Qb(37116),
+         "alloy_kiln_top[rot[2": Qb(37121),
+         "alloy_kiln_top[rot[3": Qb(37126),
+         "alloy_kiln_top[rot[4": Qb(37129),
+         "auto_bench_top[rot[1": Qb(37137),
+         "auto_bench_top[rot[2": Qb(37145),
+         "auto_bench_top[rot[3": Qb(37147),
+         "auto_bench_top[rot[4": Qb(37156),
+         "belt_tunnel_exit_top[rot[1": Qb(37161),
+         "belt_tunnel_exit_top[rot[2": Qb(37166),
+         "belt_tunnel_exit_top[rot[3": Qb(37175),
+ ... (11071 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   56415: (ss, Cs, ts) => {
+   39084: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       loadGlbAsset: () => aC,
-       loadGlbTree: () => GC
+       WasmTextureWorker: () => ab
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L21` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L8-L10) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L9-L21)

```diff
-     var ks = ts(40984),
-       os = ts(763),
-       Es = ts(1440);
- 
-     function Ps(ss) {
-       return (0, os.isDiscordClient)() ? `https://${Es.d.discordDomain}/${ss.href}` : ss.href
-     }
-     const Os = {
-       scriptUrl: Ps(new ts.U(ts(56421))),
-       wasmBinaryUrl: Ps(new ts.U(ts(56430)))
-     };
-     var zs = ts(2829),
-       hs = ts(38790),
+     var Yb = Qb(734),
+       Vb = Qb(5270),
+       Hb = Qb(39088),
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L25-L72` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L14) · [Before (L25-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L25-L72)

```diff
-       return ps()('(()=>{class ss extends Error{}function Cs(Cs,ts){const ks=Cs._malloc(ts);if(0===ks)throw new ss(`Draco: the decoder\'s heap refused ${ts} bytes`);return ks}function ts(ts,ks,os,Es){let Ps=null,Os=null,zs=null;try{Ps=new ts.Decoder,Os=new ts.DecoderBuffer,Os.Ini … [truncated]
-     }
-     var Ds = ts(91),
-       qs = ts(5801),
-       fs = ts(943);
-     const Hs = 2;
-     const Ts = 1e3;
-     let Ms = null,
-       ws = null;
-     const Xs = [],
-       As = [];
-     let Ss = 0;
-     const us = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
- ... (32 more removed lines; see GitHub link above)
+       return Sb()('(()=>{var bb={d:(Lb,Qb)=>{for(var Yb in Qb)bb.o(Qb,Yb)&&!bb.o(Lb,Yb)&&Object.defineProperty(Lb,Yb,{enumerable:!0,get:Qb[Yb]})},o:(bb,Lb)=>Object.prototype.hasOwnProperty.call(bb,Lb),r:bb=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(b … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L76-L117` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L23) · [Before (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L76-L117)

```diff
-       const Cs = Xs.indexOf(ss); - 1 !== Cs && Xs.splice(Cs, 1);
-       const ts = As.shift();
-       ts && Gs(ts)
-     }
- 
-     function Vs(ss, Cs) {
-       ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
-       ss.worker.then((ts => {
-         const ks = Ss++;
-         ts.onmessage = os => {
-           let {
-             data: Es
-           } = os;
-           if (("decoded" === Es.id || "decodeError" === Es.id) && Es.seq === ks) {
-             if (ts.onmessage = null, ts.onerror = null, "decoded" === Es.id) return us.decodes++, Cs.resolve({
-               indices: Es.indices,
- ... (26 more removed lines; see GitHub link above)
+       return "" === bb ? [] : bb.split("\0")
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L121-L136` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L27-L28) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L121-L136)

```diff
-       const Cs = Xs.find((ss => !ss.busy));
-       if (Cs) Vs(Cs, ss);
-       else {
-         if (ns ??= (0, qs.i)() ? 1 : function(ss, Cs) {
-             const ts = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
-             return Cs ? Math.min(ts, Hs) : ts
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ds.isMobile)()), Xs.length < ns) {
-           const Cs = {
-             worker: vs(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return Xs.push(Cs), us.mostWorkers = Math.max(us.mostWorkers, Xs.length), void Vs(Cs, ss)
-         }
-         As.push(ss)
-       }
+       if ("" !== bb)
+         for (const Lb of bb.split("\n")) console.error(Lb)
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L366-L557` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L32-L37) · [Before (L366-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L366-L557)

```diff
-       var ts;
-       const ks = null !== (ts = gs.get(ss)) && void 0 !== ts ? ts : Cs(ss);
-       return gs.set(ss, ks), ks
-     }
- 
-     function ys(ss) {
-       const Cs = ss.bufferView,
-         ts = 5125 === ss.componentType ? Uint32Array : Uint16Array,
-         ks = Cs.bytes.buffer,
-         os = Cs.bytes.byteOffset + (ss.byteOffset || 0);
-       return os % ts.BYTES_PER_ELEMENT !== 0 ? new ts(ks.slice(os, os + ss.count * ts.BYTES_PER_ELEMENT), 0) : new ts(ks, os, ss.count)
-     }
- 
-     function Ws(ss, Cs) {
-       if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
-       const ts = Cs.find((ss => {
- ... (176 more removed lines; see GitHub link above)
+       return async function(bb, Lb) {
+         const Qb = Object.keys(bb),
+           Yb = [],
+           Vb = new Map,
+           Hb = new Uint32Array(Qb.length);
+         for (const [Sb, rb] of Qb.entries()) {
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L559-L574` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L39-L41) · [Before (L559-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L559-L574)

```diff
-             primitive: ts
-           } = Cs, ks = ts.draco;
-           let os = ks ? ss.get(ks.bufferView.index) : Promise.resolve(is(ts));
-           os || (os = Ls(ts, this.decode).then((ss => Zs(ts, ss))), ss.set(ks.bufferView.index, os)), Cs.geometry = await os
-         })))
-       }
-       parentOf(ss) {
-         var Cs;
-         return null !== (Cs = this.parents.get(ss)) && void 0 !== Cs ? Cs : null
-       }
-       meshesUnder(ss) {
-         const Cs = this.model.nodes.filter((ss => this.uses.has(ss)));
-         for (const ks of Cs) {
-           const Cs = this.uses.get(ks),
-             ts = Cs.find((Cs => Cs.name === ss));
-           if (ts) return 1 === Cs.length ? this.subtree(ks) : this.own.get(ks).includes(ts) ? [ts] : []
+             url: Lb
+           } = bb[rb];
+           Vb.has(Lb) || (Vb.set(Lb, Yb.length), Yb.push(Lb)), Hb[Sb] = Vb.get(Lb)
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L634-L650` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L44-L46) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L634-L650)

```diff
-           url: this.imageUrl(Ps),
-           noMipmap: tC(Es),
-           invertY: !1,
-           samplingMode: ms(Es),
-           data: {
-             bytes: Os.bytes,
-             mimeType: zs,
-             label: hs,
-             context: `/textures/${ks}`
-           },
-           sets: {
-             wrapU: CC(Es.wrapS),
-             wrapV: CC(Es.wrapT),
-             ...ps,
-             coordinatesIndex: null !== (ts = null === os || void 0 === os ? void 0 : os.texCoord) && void 0 !== ts ? ts : 0,
-             hasAlpha: Cs
- ... (1 more removed lines; see GitHub link above)
+           sources: await Lb(Yb),
+           names: Qb.join("\0"),
+           sourceOfName: Hb
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L652-L676` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L48-L69) · [Before (L652-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L652-L676)

```diff
-       }
-     }
-     async function PC(ss, Cs, ts, ks, os, Es) {
-       let Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const Os = function(ss, Cs, ts) {
-           return "string" !== typeof Cs ? {
-             url: "",
-             rootUrl: ss,
-             name: ts()
-           } : Cs ? Cs.startsWith("data:") ? {
-             url: Cs,
-             rootUrl: ss,
-             name: ""
-           } : ss ? {
-             url: ss + Cs,
-             rootUrl: ss,
- ... (9 more removed lines; see GitHub link above)
+       }(bb, (async bb => {
+         const Qb = await async function(bb, Lb) {
+           const Qb = new AbortController,
+             Yb = () => {
+               Qb.abort()
+             };
+           Lb.addEventListener("abort", Yb);
+           try {
+             const Lb = await Promise.all(bb.map((async bb => {
+               try {
+                 const Lb = await fetch(bb, {
+                   signal: Qb.signal
+                 });
+                 if (!Lb.ok) throw new Error(`HTTP ${Lb.status}`);
+                 return [bb, await Lb.blob()]
+               } catch (Lb) {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L678-L695` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L71-L76) · [Before (L678-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L678-L695)

```diff
-         }(ts, ss, os),
-         zs = {};
-       Cs.addPendingData(zs);
-       try {
-         const ts = Rs(await async function(ss, Cs) {
-             return "string" !== typeof Cs ? Cs : ss.url.startsWith("data:") ? (0, bs.u)(ss.url) : await (0, bs.x)(ss.url)
-           }(Os, ss)),
-           zs = new EC(ts, ks, Os, function(ss, Cs) {
-             let {
-               rootUrl: ts,
-               name: ks
-             } = ss;
-             return !ts.startsWith("file:") && ks ? ts : `${ts}${Cs()}/`
-           }(Os, os));
-         return await Es(zs), Cs.importedMeshesFiles && (Cs.loadingPluginName = "mJ", Ps && Cs.importedMeshesFiles.push(Os.url)), zs
-       } finally {
- ... (2 more removed lines; see GitHub link above)
+         }(bb.filter((bb => !bb.startsWith("data:"))), Lb);
+         return Promise.all(bb.map((bb => {
+           var Lb;
+           return (0, wb.c)(null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : bb)
+         })))
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L701-L707` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L79-L81) · [Before (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L701-L707)

```diff
-     function pC(ss) {
-       if (null === ss || void 0 === ss || !ss.min || !ss.max) return null;
-       const [Cs, ts, ks] = ss.min, [os, Es, Ps] = ss.max, {
-         BoundingInfo: Os,
-         pH: zs
-       } = (0, OC.d)();
-       return new Os(new zs(Cs, ts, ks), new zs(os, Es, Ps))
+     function kb(bb, Lb) {
+       const Qb = Ab.m.from(bb, Lb ? Ab.l.Optional : Ab.l.Error);
+       return Qb.code !== Ab.l.Fetch && Qb.code !== Ab.l.Error && (0, mb.d)(Qb.message), Qb
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L711` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L85) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L711)

```diff
-       (0, zC.e)(ss) || (ss.geometry && ss.geometry.useBoundingInfoFromGeometry ? ss._updateBoundingInfo() : ss.refreshBoundingInfo(!0, !0))
+       return bb.message ? new Error(`the texture worker failed: ${bb.message}`) : new Ab.m(Ab.l.Load, "the texture worker failed to start")
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L714-L747` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L88-L91) · [Before (L714-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L714-L747)

```diff
-       constructor(ss, Cs) {
-         this.fT = ss, this.decode = Cs, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(ss) {
-         let Cs = this.viewData.get(ss.index);
-         return Cs || (Cs = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, Cs)), Cs
-       }
-       viewBuffer(ss) {
-         let Cs = this.viewBuffers.get(ss.index);
-         return Cs || (Cs = this.viewBytes(ss).then((ss => new((0, OC.d)().lx)(this.fT.zH(), ss, !1))), this.viewBuffers.set(ss.index, Cs)), Cs
-       }
-       vertexBuffer(ss, Cs) {
-         const {
-           kind: ts,
-           data: ks
-         } = Cs, os = `${ss.index}:${ts}`;
- ... (18 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.worker = bb, this.failure = void 0, this.abandonStep = null, bb.addEventListener("error", (bb => {
+           bb.preventDefault(), this.failure ??= ib(bb)
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L749-L759` → after: `L93-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L93-L101) · [Before (L749-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L749-L759)

```diff
-       load(ss, Cs, ts) {
-         const ks = (0, zC.e)(ts),
-           os = ss => {
-             ks || (ts._delayInfo = ts._delayInfo || [], -1 === ts._delayInfo.indexOf(ss) && ts._delayInfo.push(ss))
-           },
-           Es = Cs.draco;
-         if (Es) {
-           for (const ss in Es.attributeIds) os(ss);
-           let Ps = this.dracoGeometry.get(Es.bufferView.index);
-           return Ps || (Ps = this.viewBytes(Es.bufferView).then((async () => {
-             let os;
+       static async generateRequired(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ab.e,
+           mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const wb = (0, fb.m)();
+         if (null !== wb) throw kb(new Ab.m(Ab.l.Load, wb), !1);
+         let Xb;
+         const ib = new AbortController;
+         try {
+           Xb = new ab(function() {
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L761` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L103) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L761)

```diff
-               os = await Ls(Cs, this.decode)
+               return new rb
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L763` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L105) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L763)

```diff
-               throw new bs.q(`${ss}: ${zs instanceof Error?zs.message:String(zs)}`)
+               throw new Ab.m(Ab.l.Load, `the texture worker failed to start: ${(0,Fb.h)(bb)}`)
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L765-L827` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L107-L111) · [Before (L765-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L765-L827)

```diff
-             const Es = Zs(Cs, os);
-             if (ks) return Es;
-             const Ps = pC(Cs.position),
-               Os = new((0, OC.d)().MirroredGeometry)(ts.name, this.fT);
-             Ps && (Os._boundingInfo = Ps, Os.useBoundingInfoFromGeometry = !0), Es.indexData && Os.setIndices(Es.indexData);
-             for (const ss of Es.vertexAttributes) Os.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), Es.vertexCount);
-             return Os.link(Es), Os
-           })), this.dracoGeometry.set(Es.bufferView.index, Ps)), Ps
-         }
-         const Ps = [],
-           Os = is(Cs);
-         if (ks) return ts.isUnIndexed = !Os.indexData, ts.hasVertexAlpha = (0, hC.h)(Cs), Promise.resolve(Os);
-         const zs = new((0, OC.d)().MirroredGeometry)(ts.name, this.fT),
-           {
-             indexData: hs
-           } = Os;
- ... (47 more removed lines; see GitHub link above)
+           }());
+           const wb = (0, fb.b)().catch((bb => {
+               throw new Ab.m(Ab.l.Load, function(bb) {
+                 return `the texture module didn't load (${(0,Fb.h)(bb)})`
+               }(bb))
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L829-L830` → after: `L113-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L113-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L113-L185) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L829-L830)

```diff
-             ks = Cs.OH.add((() => {
-               for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
+             kb = (async () => {
+               const Hb = function(bb, Lb, Qb) {
+                 const Yb = [],
+                   Vb = new Map,
+                   Hb = bb => {
+                     let Lb = Vb.get(bb);
+                     return void 0 === Lb && (Lb = Yb.length, Yb.push(bb), Vb.set(bb, Lb)), Lb
+                   },
+                   Sb = [],
+                   rb = [],
+                   fb = new Map,
+                   mb = (bb, Lb) => {
+                     const Qb = "object" === typeof bb && null !== bb && "animTextures" in bb ? bb.animTextures : void 0;
+                     if (!Array.isArray(Qb) || !Qb.every((bb => "string" === typeof bb))) throw new Error(`Block ${Lb} has textureInfo the encoding doesn't cover`);
+                     Sb.push(Qb.length, ...Qb.map(Hb))
+                   };
+ ... (57 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L832-L833` → after: `L187-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L187-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L187-L198) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L832-L833)

```diff
-           this.release = () => {
-             ss.mY.remove(ts), Cs.OH.remove(ks)
+           return mb > 0 && (Pb.blockAtlasPixels = function(bb, Lb) {
+             const Qb = [];
+             for (let Yb = 0; Yb < Lb; Yb++) {
+               const Vb = bb[Yb];
+               if (void 0 === Vb) throw new Error(`the texture worker's sheet ${Yb} of ${Lb} didn't arrive`);
+               Qb.push(Vb)
+             }
+             return Qb
+           }(zb, Pb.imagesPerAtlas.length)), Gb(Jb), {
+             assets: Pb,
+             layerCap: gb,
+             worker: Xb
```

#### 21. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L837-L881` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L205) · [Before (L837-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L837-L881)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const ss of this.meshes) this.fT.zOs(ss);
-           for (const ss of this.materials) this.fT.addMaterial(ss);
-           for (const ss of this.geometries) this.fT.addGeometry(ss);
-           for (const ss of this.transformNodes) this.fT.addTransformNode(ss);
-           for (const ss of this.textures) this.fT.addTexture(ss)
-         }
-       }
-       dispose() {
-         var ss;
-         for (const Cs of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
- ... (29 more removed lines; see GitHub link above)
+       async generateOptional() {
```

#### 22. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L885` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L208-L212) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L885)

```diff
-           ks = this.loadScene()
+           bb = await this.request({
+             type: "optional"
+           }, [])
+         } catch (Lb) {
+           throw kb(Lb, !0)
```

#### 23. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L887-L903` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L214) · [Before (L887-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L887-L903)

```diff
-           null === Cs || void 0 === Cs || Cs._forceBlockMaterialDirtyMechanism(ts)
-         }
-         await ks;
-         const {
-           root: os,
-           tree: Es
-         } = this;
-         os && (os.wG(!0), Es.meshes.push(os), Es.rootNodes.push(os));
-         for (const Os of this.asset.model.nodes) {
-           const ss = this.nodeObjects.get(Os.index);
-           ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && Es.transformNodes.push(ss);
-           for (const Cs of null !== (Ps = this.nodePrimitives.get(Os.index)) && void 0 !== Ps ? Ps : []) {
-             var Ps;
-             Es.meshes.push(Cs);
-             const ss = Cs.geometry;
-             ss && !Es.geometries.includes(ss) && Es.geometries.push(ss)
- ... (1 more removed lines; see GitHub link above)
+           this.terminate()
```

#### 24. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L906-L915` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L233-L235) · [Before (L906-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L906-L915)

```diff
-       createRoot() {
-         const ss = this.node("__root__", !0);
-         this.root = ss, ss.wG(!1), this.fT.useRightHandedSystem || nC(ds, ss)
-       }
-       loadScene() {
-         const ss = [];
-         for (const Cs of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[Cs], (ss => {
-           ss.parent = this.root
-         })));
-         return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
+       terminate() {
+         var bb;
+         this.worker.terminate(), null === (bb = this.abandonStep) || void 0 === bb || bb.call(this)
```

#### 25. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L917-L932` → after: `L237-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L237-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L237-L245) · [Before (L917-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L917-L932)

```diff
-       loadNode(ss, Cs) {
-         const ts = `/nodes/${ss.index}`,
-           ks = [],
-           os = os => {
-             if (SC(os, ts), nC(ss, os), ss.hasCamera && !this.fT.useRightHandedSystem) {
-               const {
-                 jx: ss
-               } = os;
-               ss.set(-1, ss.y, ss.z)
-             }
-             for (const Cs of ss.children) ks.push(this.loadNode(this.asset.model.nodes[Cs], (ss => {
-               ss.parent = os
-             })));
-             (ts => {
-               uC(ts, ss.extras), Cs(ts)
-             })(os)
+       request(bb, Lb, Qb) {
+         return new Promise(((Yb, Vb) => {
+           if (void 0 !== this.failure) return void Vb(this.failure);
+           let Hb = Ab.o.None,
+             Sb = 0,
+             rb = null;
+           const fb = () => {
+             var bb;
+             null === (bb = rb) || void 0 === bb || bb.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
```

#### 26. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L934-L942` → after: `L247-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L247-L252) · [Before (L934-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L934-L942)

```diff
-         if (null === ss.mesh) {
-           const Cs = this.node(Ys(ss), !1);
-           this.nodeObjects.set(ss.index, Cs), os(Cs)
-         } else {
-           const Cs = this.asset.model.meshes[ss.mesh];
-           ks.push(this.loadMesh(`/meshes/${Cs.index}`, ss, Cs, os))
-         }
-         return Promise.all(ks).then((() => {
-           for (const ts of null !== (Cs = this.nodePrimitives.get(ss.index)) && void 0 !== Cs ? Cs : []) {
+           this.abandonStep = () => {
+             fb(), Vb(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = Lb => {
+             let {
+               data: mb
+             } = Lb;
```

#### 27. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L944` → after: `L254-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L254-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L254-L276) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L944)

```diff
-             xC(ts)
+             if ("progress" === mb.type) return Hb = mb.stage, Sb = mb.wasmBytes, void(null === (Fb = rb) || void 0 === Fb || Fb.restart(Hb === Ab.o.Generating ? Ab.g : Ab.i));
+             "sheet" === mb.type && Qb ? Qb(mb.sheet, mb.pixels) : (fb(), "failed" === mb.type ? Vb(mb.moduleLoad ? new Ab.m(Ab.l.Load, mb.reason) : function(bb, Lb) {
+               let {
+                 reason: Qb,
+                 stack: Yb
+               } = bb;
+               const Vb = new Error(lb(Qb, Lb));
+               void 0 !== Yb && (Vb.stack = Yb);
+               return Vb
+             }(mb, Sb)) : mb.type !== bb.type ? Vb(new Error(`the texture worker answered ${mb.type} to ${bb.type}`)) : Yb(mb))
+           }, this.worker.onerror = bb => {
+             fb(), Vb(ib(bb))
+           }, this.worker.onmessageerror = () => {
+             fb(), Vb(new Error("the texture worker's answer couldn't be read"))
+           };
+           try {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1030-L1031` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L282-L283) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L1030-L1031)

```diff
-     function VC() {
-       fC.c.dracoDecodes = us.decodes, fC.c.dracoWorkersStarted = us.workersStarted, fC.c.dracoMostWorkers = us.mostWorkers
+     function lb(bb, Lb) {
+       return Lb > 0 ? `${bb}, its module's memory ${Math.round(Lb/2**20)} MiB` : bb
```

#### 29. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1033-L1045` → after: `L285-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L285-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L285-L297) · [Before (L1033-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L1033-L1045)

```diff
-     async function GC(ss, Cs, ts, os, Es) {
-       try {
-         return await async function(ss, Cs, ts, os, Es, Ps) {
-           var Os;
-           let zs;
-           const hs = null === (Os = (0, XC.e)()) || void 0 === Os ? void 0 : Os.CD,
-             ps = null !== hs && void 0 !== hs && hs.aH && Cs === hs.JY() ? hs : null,
-             xs = Es && !ps;
-           return await PC(ss, Cs, ts, os, ks.d, (ss => (zs = new vC(Cs, xs), new lC(ss, Cs, zs, xs, new DC(Cs, os), Ps, ps).load())), !Es), zs
-         }(ss, Cs, ts, as, os, Es)
-       } finally {
-         VC()
-       }
+   },
+   39103: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb,
+       i: () => Vb,
+       l: () => Hb,
+       p: () => Sb
+     });
+     const Yb = 1024,
+       Vb = 1024 * Yb;
+ 
+     function Hb(bb) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, bb / Vb)))
```

#### 30. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1047-L1052` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L299-L301) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L1047-L1052)

```diff
-     async function aC(ss, Cs, ts, os) {
-       try {
-         return await PC(ss, Cs, ts, as, ks.d, (ss => os(ss, new DC(Cs, as))))
-       } finally {
-         VC()
-       }
+ 
+     function Sb(bb) {
+       return (bb / Vb).toFixed(1)
```

#### 31. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1059` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/263.js#L304) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/263.js#L1059)

```diff
-   38790: ss => {
+   39088: bb => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/264.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/264.js#L4-L10)

```diff
-   56437: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => Es
-     });
-     var ks = ts(38790),
-       os = ts.n(ks);
- 
+   43566: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/264.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/264.js#L12)

```diff
-       return os()('/*! For license information please see g2svyd.procGen.worker.2477dfc4.worker.js.LICENSE.txt */\n(()=>{var ss={65:ss=>{const Cs="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,ts=()=>Cs.now(),ks=ss=>ss===1/0||(ss= … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function Vb(bb) {
+       return bb instanceof Uint8Array && (!Yb() || !Buffer.isBuffer(bb))
+     }
+ 
+     function Hb(bb) {
+       return bb instanceof ArrayBuffer
+     }
+ 
+     function Sb(bb) {
+       return !!Yb() && Buffer.isBuffer(bb)
+     }
+     var rb = Qb(43569).b,
+       fb = Qb(43577).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/264.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/264.js#L15)

```diff
-   38790: ss => {
+   39088: bb => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   56447: (ss, Cs, ts) => {
+   45299: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/265.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/265.js#L8)

```diff
-     var ks = ts(38790),
+     var Yb = Qb(39088),
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/265.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/265.js#L12)

```diff
-       return os()('(()=>{var ss={10:(ss,Cs,ts)=>{ss.exports=ts.p+"static/media/zstdDecodeWorker.09139768075510bd0e4a.js"},13:(ss,Cs,ts)=>{ss.exports=ts.p+"static/media/bloxd_wasm_bg.09a88a9dd341834fcdab.wasm"},22:(ss,Cs,ts)=>{ss.exports=ts.p+"static/media/bloxd_wasm_textures_bg.5 … [truncated]
+       return Vb()('/*! For license information please see replayMoments.worker.eecdcc5d.worker.js.LICENSE.txt */\n(()=>{var bb={4:(bb,Lb,Qb)=>{var Yb=Qb(8),Vb=Qb(15);bb.exports={Protocol:Yb.Service,assemble:Yb.assembleProtocol},Vb.copyOwnProperties(Yb,bb.exports)},8:(bb,Lb,Qb)=>{ … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/265.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/265.js#L15)

```diff
-   38790: ss => {
+   39088: bb => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L8` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L4-L14) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L4-L8)

```diff
-   38902: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Cs).getContext("2d", ts);
-       const ks = document.createElement("canvas");
-       return ks.width = ss, ks.height = Cs, ks.getContext("2d", ts)
+   57148: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       loadGlbAsset: () => JL,
+       loadGlbTree: () => gL
+     });
+     var Yb = Qb(41507),
+       Vb = Qb(810),
+       Hb = Qb(1489);
+ 
+     function Sb(bb) {
+       return (0, Vb.isThroughDiscordProxy)() ? `https://${Hb.b.discordDomain}/${bb.href}` : bb.href
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L11-L12` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L24-L25) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L11-L12)

```diff
-     function os(ss, Cs) {
-       return ss.getContext("2d", Cs)
+     function Fb() {
+       return Ab()('(()=>{class bb extends Error{}function Lb(Lb,Qb){const Yb=Lb._malloc(Qb);if(0===Yb)throw new bb(`Draco: the decoder\'s heap refused ${Qb} bytes`);return Yb}function Qb(Qb,Yb,Vb,Hb){let Sb=null,rb=null,fb=null;try{Sb=new Qb.Decoder,rb=new Qb.DecoderBuffer,rb.Ini … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14-L26` → after: `L27-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L27-L42) · [Before (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L14-L26)

```diff
-     ts.d(Cs, {
-       d: () => os,
-       g: () => ks
-     })
-   },
-   39132: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os
-     });
-     const ks = 1 << 20,
-       os = 1 << 21,
-       Es = 1024,
-       Ps = 2048;
+     var wb = Qb(111),
+       Xb = Qb(5934),
+       Gb = Qb(1005);
+     const Tb = 2;
+     const kb = 1e3;
+     let ib = null,
+       ab = null;
+     const lb = [],
+       Nb = [];
+     let sb = 0;
+     const xb = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+     };
+     let zb = null;
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L28-L32` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L44-L72) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L28-L32)

```diff
-     function Os(ss, Cs, ts) {
-       const Os = ss + ks,
-         zs = Cs + Es,
-         hs = ts + ks;
-       return Os < 0 || Os >= os || hs < 0 || hs >= os || zs < 0 || zs >= Ps ? -1 : (Os * os + hs) * Ps + zs
+     function Pb() {
+       if (!ib) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: bb,
+         wasmBinaryUrl: Lb
+       } = ib;
+       return ab ??= (0, fb.G)(Lb), ab.catch((() => {
+         ab = null
+       })), xb.workersStarted++, Promise.all([ab, (0, Gb.l)()]).then((Lb => {
+         let [Qb] = Lb;
+         return new Promise(((Lb, Yb) => {
+           const Vb = new Fb;
+           Vb.onerror = bb => {
+             Vb.onmessage = null, Vb.onerror = null, Vb.terminate(), Yb(new Error("Draco: the decode worker failed to start" + (bb.message ? `: ${bb.message}` : " (its script did not load)")))
+           }, Vb.onmessage = bb => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L49` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L75-L79) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L49)

```diff
-     function ks(ss) {}
+     function gb(bb) {
+       const Lb = lb.indexOf(bb); - 1 !== Lb && lb.splice(Lb, 1);
+       const Qb = Nb.shift();
+       Qb && eb(Qb)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L51` → after: `L81-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L81-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L81-L118) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L51)

```diff
-     function os(ss) {}
+     function Jb(bb, Lb) {
+       bb.busy = !0, bb.releaseTimer && (clearTimeout(bb.releaseTimer), bb.releaseTimer = null);
+       bb.worker.then((Qb => {
+         const Yb = sb++;
+         Qb.onmessage = Vb => {
+           let {
+             data: Hb
+           } = Vb;
+           if (("decoded" === Hb.id || "decodeError" === Hb.id) && Hb.seq === Yb) {
+             if (Qb.onmessage = null, Qb.onerror = null, "decoded" === Hb.id) return xb.decodes++, Lb.resolve({
+               indices: Hb.indices,
+               attributes: Hb.attributes,
+               totalVertices: Hb.totalVertices
+             }), void(() => {
+               const Lb = Nb.shift();
+               Lb ? Jb(bb, Lb) : (bb.busy = !1, bb.releaseTimer = setTimeout((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L53` → after: `L120-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L120-L137) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L53)

```diff
-     function Es(ss) {}
+     function eb(bb) {
+       const Lb = lb.find((bb => !bb.busy));
+       if (Lb) Jb(Lb, bb);
+       else {
+         if (zb ??= (0, Xb.e)() ? 1 : function(bb, Lb) {
+             const Qb = bb ? Math.max(1, Math.min(Math.floor(.5 * bb), 4)) : 1;
+             return Lb ? Math.min(Qb, Tb) : Qb
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, wb.isMobile)()), lb.length < zb) {
+           const Lb = {
+             worker: Pb(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return lb.push(Lb), xb.mostWorkers = Math.max(xb.mostWorkers, lb.length), void Jb(Lb, bb)
+         }
+         Nb.push(bb)
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L55` → after: `L139-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L139-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L139-L160) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L55)

```diff
-     function Ps(ss) {}
+     function Kb(bb, Lb, Qb) {
+       return new Promise(((Yb, Vb) => {
+         eb({
+           data: new Int8Array(bb.buffer, bb.byteOffset, bb.byteLength).slice(),
+           attributeIds: Lb,
+           expected: Qb,
+           resolve: Yb,
+           reject: Vb
+         })
+       }))
+     }
+     var pb = Qb(40907),
+       Mb = Qb(40919),
+       ob = Qb(37058),
+       jb = Qb(37050);
+     const Ib = {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L57` → after: `L162-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L162-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L162-L363) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L57)

```diff
-     function Os(ss) {}
+     function Eb(bb) {
+       const Lb = (0, jb.h)(bb.byteLength);
+       if (Lb) throw new ob.p(Lb);
+       const {
+         json: Qb,
+         bin: Yb
+       } = (0, ob.G)(bb), Vb = (0, jb.e)(Qb, Yb);
+       if (Vb) throw new ob.p(Vb);
+       try {
+         return function(bb, Lb) {
+           var Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb;
+           const ib = new Map,
+             ab = Qb => {
+               let Yb = ib.get(Qb);
+               if (!Yb) {
+                 var Vb;
+ ... (186 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L59` → after: `L365-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L365-L369) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L59)

```diff
-     function zs(ss, Cs, ts) {}
+     function hb(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = Bb.get(bb)) && void 0 !== Qb ? Qb : Lb(bb);
+       return Bb.set(bb, Yb), Yb
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L61` → after: `L371-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L371-L377) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L61)

```diff
-     function hs(ss) {}
+     function tb(bb) {
+       const Lb = bb.bufferView,
+         Qb = 5125 === bb.componentType ? Uint32Array : Uint16Array,
+         Yb = Lb.bytes.buffer,
+         Vb = Lb.bytes.byteOffset + (bb.byteOffset || 0);
+       return Vb % Qb.BYTES_PER_ELEMENT !== 0 ? new Qb(Yb.slice(Vb, Vb + bb.count * Qb.BYTES_PER_ELEMENT), 0) : new Qb(Yb, Vb, bb.count)
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L63-L183` → after: `L379-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L379-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L379-L389) · [Before (L63-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L63-L183)

```diff
-     function ps(ss) {}
-   },
-   39117: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ss,
-       c: () => Ts,
-       d: () => Ns,
-       e: () => Fs,
-       i: () => Ys,
-       l: () => cs,
-       n: () => Ks,
-       p: () => As,
-       r: () => ws,
-       t: () => Xs,
-       v: () => as,
-       w: () => Zs,
- ... (105 more removed lines; see GitHub link above)
+     function Cb(bb, Lb) {
+       if (bb.min && bb.max) return [new Float64Array(bb.min), new Float64Array(bb.max)];
+       const Qb = Lb.find((bb => {
+           let {
+             kind: Lb
+           } = bb;
+           return "position" === Lb
+         })),
+         Yb = Qb ? (0, Mb.f)(Qb, bb.count) : new Float32Array(0);
+       return (0, Mb.r)(Yb.length / 3, ((bb, Lb) => Yb[3 * bb + Lb]))
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L186-L189` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L392-L427) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L186-L189)

```diff
-       if (0 === ss) return Os;
-       const Cs = new Es.c(ks.ac);
-       for (let ts = 0; ts < ks.ac; ts++) Cs[ts] = ss >>> 8 * ts & 255;
-       return Cs
+       const Lb = bb.attributes.map((bb => {
+           var Lb, Qb;
+           let {
+             kind: Yb,
+             accessor: Vb
+           } = bb;
+           const {
+             bufferView: Hb,
+             numComponents: Sb
+           } = Vb;
+           if (!Hb) {
+             return {
+               kind: Yb,
+               data: hb(Vb, (() => new Float32Array(Sb * Vb.count))),
+               offset: 0,
+               stride: 4 * Sb,
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L238` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L429) · [Before (L191-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L191-L238)

```diff
-     class hs {
-       constructor(ss, Cs) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ps(Cs, {
-           ptr: () => ss.bD(),
-           capacity: () => ss.jOs(),
-           reserve: Cs => ss.vzs(Cs)
-         }), this.net = new Ps(Cs, {
-           ptr: () => ss.pzs(),
-           capacity: () => ss.hzs(),
-           reserve: Cs => ss.lzs(Cs)
-         }), this.worker = new Ps(Cs, {
-           ptr: () => ss.shs(),
-           capacity: () => ss.jzs(),
-           reserve: Cs => ss.Vzs(Cs)
-         }), this.cmd = new Ps(Cs, {
-           ptr: () => ss.KOs(),
- ... (32 more removed lines; see GitHub link above)
+     const ub = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L241-L251` → after: `L432-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L432-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L432-L448) · [Before (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L241-L251)

```diff
-       ss.forEachWorkerOut(((ts, os, Es) => {
-         if ((0, ks.se)(ts)) try {
-           var Ps;
-           null === (Ps = Cs.worldgen) || void 0 === Ps || Ps.take(ts, Es)
-         } catch (zs) {
-           ss.crash(vs, zs)
-         } else try {
-           var Os;
-           null === (Os = Cs.mesh) || void 0 === Os || Os.take(ts, os, Es)
-         } catch (zs) {
-           ss.crash(Ks, zs)
+       const Qb = Lb.attributes.map((bb => {
+         let {
+           kind: Lb,
+           data: Qb,
+           size: Yb,
+           byteOffset: Vb,
+           byteStride: Hb,
+           normalized: Sb
+         } = bb;
+         return {
+           kind: Lb,
+           data: Qb,
+           offset: Vb,
+           stride: Hb,
+           components: Yb,
+           glType: 5120 + ub.indexOf(Qb.constructor),
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L253` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L450-L451) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L253)

```diff
-       }))
+       }));
+       return new Mb.e(Qb, Lb.indices, Lb.totalVertices, ...Cb(bb.position, Qb))
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L257-L264` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L454-L456) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L257-L264)

```diff
-     function gs(ss, Cs) {
-       let ts = !1;
-       const ks = () => {
-         ts = !1, Cs()
-       };
-       return () => {
-         !ts && ss.cursor >= Ls && (ts = !0, queueMicrotask(ks))
-       }
+     function yb(bb) {
+       const Lb = bb.lastIndexOf("/");
+       return Lb < 0 ? bb : bb.substring(Lb + 1)
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L269-L276` → after: `L460-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L460-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L460-L470) · [Before (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L269-L276)

```diff
-       return bs.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, os.k)(ss.error) : !Us.has(ss.site) && ss.error instanceof Error
-     }
-     const Ws = "events",
-       is = [],
-       rs = "debugLog",
-       Zs = "terrainTextures",
-       Qs = "sunShadowTextures",
-       Is = "joinWarm",
+       const Lb = bb.lastIndexOf("/");
+       return Lb < 0 ? "" : bb.substring(0, Lb + 1)
+     }
+ 
+     function Db(bb) {
+       return bb.name || `node${bb.index}`
+     }
+     const Ub = {
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
+       },
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L278-L280` → after: `L472-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L472-L476) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L278-L280)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L282-L292` → after: `L478-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L478-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L478-L484) · [Before (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L282-L292)

```diff
-       ds = new TextDecoder;
- 
-     function es(ss, Cs) {
-       const {
-         site: ts,
-         error: os,
-         header: Es
-       } = ss, Ps = Es ? (0, ks.le)(Es.lastError) : "noFrame", Os = `CORE-${ts===Ms?Ps:ts}`, zs = null === os || void 0 === os ? "" : ` ${(0,xs.l)(os)}`, hs = {
-         site: ts,
-         wasmBuild: Cs.wasm,
-         clientVersion: Cs.client
+       nb = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L294-L297` → after: `L486-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L486-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L486-L512) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L294-L297)

```diff
-       return Es && (hs.status = String(Es.status), hs.lastError = Ps, hs.lastErrorCode = String(Es.lastError), hs.lastErrorDetail = String(Es.lastErrorDetail), hs.errorCount = String(Es.errorCount), hs.frameIndex = String(Es.frameIndex), hs.tickIndex = String(Es.tickIndex)), {
-         code: Os,
-         message: `core ${ts}, last error ${Ps};${zs}`,
-         details: hs
+ 
+     function vb(bb) {
+       var Lb, Qb, Yb, Vb;
+       const Hb = null !== (Lb = bb.minFilter) && void 0 !== Lb ? Lb : 9987;
+       return 9729 === (null !== (Qb = bb.magFilter) && void 0 !== Qb ? Qb : 9729) ? null !== (Yb = Zb[Hb]) && void 0 !== Yb ? Yb : 3 : null !== (Vb = nb[Hb]) && void 0 !== Vb ? Vb : 4
+     }
+     const Rb = {
+       33071: 0,
+       33648: 2
+     };
+ 
+     function db(bb) {
+       var Lb;
+       return null !== (Lb = Rb[null !== bb && void 0 !== bb ? bb : 10497]) && void 0 !== Lb ? Lb : 1
+     }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L301-L326` → after: `L526-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L526-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L526-L553) · [Before (L301-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L301-L326)

```diff
-       constructor(ss, Cs, ts) {
-         let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = ss, this.memory = Cs, this.handlers = ts, this.webGpu = ks, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: is,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new hs(ss, Cs)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(bb, Lb, Qb, Yb) {
+         this.model = bb, this.decode = Lb, this.fileInfo = Qb, this.uniqueRootUrl = Yb, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const Vb = new Set,
+           Hb = (Lb, Qb) => {
+             const Yb = bb.nodes[Lb];
+             if (this.parents.has(Yb)) throw new ob.m(`/nodes/${Lb}: Invalid recursive node hierarchy`);
+             this.parents.set(Yb, Qb);
+             const Sb = null === Yb.mesh ? [] : bb.meshes[Yb.mesh].primitives,
+               rb = Sb.map((bb => {
+                 const Lb = Sb.length > 1;
+                 return {
+                   name: Lb ? `${Db(Yb)}_primitive${bb.index}` : Db(Yb),
+                   node: Yb,
+                   primitive: bb,
+                   part: Lb,
+                   geometry: null
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L328-L334` → after: `L555-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L555-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L555-L567) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L328-L334)

```diff
-       renderMid(ss) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return ks.Sb.Refused;
-         try {
-           return this.core.uM(ss, this.rings.input.cursor)
-         } catch (Cs) {
-           return this.crash(Ts, Cs), ks.Sb.Refused
-         }
+       decodeGeometries() {
+         const bb = new Map;
+         return Promise.all(this.primitives.map((async Lb => {
+           const {
+             primitive: Qb
+           } = Lb, Yb = Qb.draco;
+           let Vb = Yb ? bb.get(Yb.bufferView.index) : Promise.resolve(qb(Qb));
+           Vb || (Vb = Ob(Qb, this.decode).then((bb => cb(Qb, bb))), bb.set(Yb.bufferView.index, Vb)), Lb.geometry = await Vb
+         })))
+       }
+       parentOf(bb) {
+         var Lb;
+         return null !== (Lb = this.parents.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L336-L341` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L569-L574) · [Before (L336-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L336-L341)

```diff
-       midRefusal(ss) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.zzs) return Hs;
-         try {
-           return this.core.zzs(ss)
-         } catch (Cs) {
-           return this.crash(Ts, Cs), Hs
+       meshesUnder(bb) {
+         const Lb = this.model.nodes.filter((bb => this.uses.has(bb)));
+         for (const Yb of Lb) {
+           const Lb = this.uses.get(Yb),
+             Qb = Lb.find((Lb => Lb.name === bb));
+           if (Qb) return 1 === Lb.length ? this.subtree(Yb) : this.own.get(Yb).includes(Qb) ? [Qb] : []
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L344-L345` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L579-L580) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L344-L345)

```diff
-       get isStopped() {
-         return this.stopped
+       subtree(bb) {
+         return [...this.own.get(bb), ...bb.children.flatMap((bb => this.subtree(this.model.nodes[bb])))]
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L347-L351` → after: `L582-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L582-L590) · [Before (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L347-L351)

```diff
-       frame(ss, Cs) {
-         var ts;
-         let Es = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
+       worldMatrix(bb, Lb, Qb) {
+         let Yb = QL(LL(Lb ? Ub : {}), null);
+         const Vb = [];
+         for (let Sb = bb.part ? bb.node : this.parentOf(bb.node); Sb; Sb = this.parentOf(Sb)) Vb.unshift(Sb);
+         for (const Sb of Vb) Yb = QL(LL(Sb), Yb);
+         const Hb = LL(bb.part ? {} : bb.node);
+         return void 0 !== Qb && Hb.scale.fill(Qb), QL(Hb, Yb)
+       }
+       floats(bb) {
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L353-L391` → after: `L592-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L592-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L592-L605) · [Before (L353-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L353-L391)

```diff
-           input: Ps,
-           net: Os,
-           worker: zs,
-           cmd: hs
-         } = this.rings, ps = Os.cursor, xs = Cs && !this.drawsHeld;
-         let Ds = ks.S.Fatal;
-         const Hs = Ps.cursor,
-           ws = zs.cursor,
-           Xs = hs.cursor;
-         let Ss, us = null;
-         const ns = this.handlers.onSends;
-         try {
-           const Cs = (xs ? ks.nb.Draws : 0) | (Es ? ks.nb.NetAll : 0) | (ns ? ks.nb.StopForSends : 0);
-           Ds = (0, fs.e)((() => {
-             let ts = this.core.frame(ss, Hs, Os.cursor, ws, Cs, Xs);
-             for (; ts === ks.Bd && ns;) {
- ... (23 more removed lines; see GitHub link above)
+           vertexAttributes: Lb,
+           vertexCount: Qb
+         } = bb.geometry;
+         return new Map(Lb.map((bb => [bb.kind, (0, Mb.f)(bb, Qb)])))
+       }
+       imageUrl(bb) {
+         return function(bb, Lb, Qb) {
+           let {
+             name: Yb
+           } = Lb;
+           return `data:${bb}${Yb}#image${Qb}`
+         }(this.uniqueRootUrl, this.fileInfo, bb)
+       }
+       textureDesc(bb, Lb) {
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L393-L424` → after: `L607-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L607-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L607-L649) · [Before (L393-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L393-L424)

```diff
-         null !== Bs && (this.lastHeader = Bs);
-         const cs = null !== Bs && Ds !== ks.S.Fatal,
-           Ks = cs && null !== Fs ? Fs[ks.vb.NetInKept] : 0,
-           Rs = cs && Ks <= ps && Ks % 4 === 0 ? Ks : null;
-         var Ls, gs;
-         null !== Bs && null !== Rs && Ds === ks.S.Errors && (null === (Ls = (gs = this.handlers).onErrors) || void 0 === Ls || Ls.call(gs, Bs));
-         const Us = null === Rs ? is : this.readEvents(ps);
-         if (Os.consume(ps - (null !== Rs && void 0 !== Rs ? Rs : 0)), this.netKept = null !== Rs && void 0 !== Rs ? Rs : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== us) return this.crash(Ts, void 0 === Ss || Ss instanceof os.b ? us.error : Ss), !1;
-         if (void 0 !== Ss || null === Bs) return this.crashOn(Ts, Ss), !1;
-         if (as) return this.crash(Ms, null), !1;
-         const ys = this.headerView()[ks.vb.FrameDraw];
-         if (this.lastFrameKind = (0, qs.e)(xs, ys), Ds === ks.S.Fatal) return this.crash(Ms, null), !1;
-         if (null === Rs) return this.crash(As, `the core kept ${Ks} of ${ps} net-in bytes`), !1;
-         if (this.eventWalker) {
-           if (this.stopped) return !1;
-           const ss = this.frameEvents,
- ... (16 more removed lines; see GitHub link above)
+         let {
+           texture: Yb,
+           transform: Vb
+         } = bb;
+         const {
+           sampler: Hb,
+           image: Sb
+         } = this.model.textures[Yb], {
+           bufferView: rb,
+           mimeType: fb,
+           name: mb
+         } = this.model.images[Sb], Ab = Vb && {
+           ...Vb.offset ? {
+             uOffset: Vb.offset[0],
+             vOffset: Vb.offset[1]
+           } : {},
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L429-L445` → after: `L653-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L653-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L653-L676) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L429-L445)

```diff
-       handEnvEvents() {
-         for (const Es of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ss, Cs;
-             null === (ss = (Cs = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(Cs, Es)
-           } catch (os) {
-             return this.crashOn(Vs, os), !1
-           }
-         }
-         for (const Es of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ts, ks;
-             null === (ts = (ks = this.handlers).onEnvEvent) || void 0 === ts || ts.call(ks, Es)
-           } catch (os) {
- ... (1 more removed lines; see GitHub link above)
+     }
+     async function VL(bb, Lb, Qb, Yb, Vb, Hb) {
+       let Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const rb = function(bb, Lb, Qb) {
+           return "string" !== typeof Lb ? {
+             url: "",
+             rootUrl: bb,
+             name: Qb()
+           } : Lb ? Lb.startsWith("data:") ? {
+             url: Lb,
+             rootUrl: bb,
+             name: ""
+           } : bb ? {
+             url: bb + Lb,
+             rootUrl: bb,
+             name: Lb
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L447-L451` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L678-L694) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L447-L451)

```diff
-         }
-         return !this.stopped
-       }
-       setEventWalker(ss) {
-         this.eventWalker = ss
+         }(Qb, bb, Vb),
+         fb = {};
+       Lb.addPendingData(fb);
+       try {
+         const Qb = Eb(await async function(bb, Lb) {
+             return "string" !== typeof Lb ? Lb : bb.url.startsWith("data:") ? (0, ob.u)(bb.url) : await (0, ob.y)(bb.url)
+           }(rb, bb)),
+           fb = new YL(Qb, Yb, rb, function(bb, Lb) {
+             let {
+               rootUrl: Qb,
+               name: Yb
+             } = bb;
+             return !Qb.startsWith("file:") && Yb ? Qb : `${Qb}${Lb()}/`
+           }(rb, Vb));
+         return await Hb(fb), Lb.importedMeshesFiles && (Lb.loadingPluginName = "jR", Sb && Lb.importedMeshesFiles.push(rb.url)), fb
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L453-L481` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L696-L715) · [Before (L453-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L453-L481)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ss
-         } = this.rings;
-         try {
-           const Cs = this.unsentUiPrefs;
-           Cs && ss.writeRecord(ks.Db.UiPrefs, 0, Cs.nametagCutDistance, 0, (0, ks.Je)(Cs)) && (this.unsentUiPrefs = null);
-           const ts = this.unsentEnvPrefs;
-           ts && ss.writeRecord(ks.Db.EnvPrefs, (0, ks.pe)(ts), ts.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const os = this.unsentLookPrefs;
-           os && ss.writeRecord(ks.Db.Sensitivity, 0, os.mouse, os.touch, (0, Ds.m)(os.fovPercent)) && (this.unsentLookPrefs = null);
-           let Es = 0;
-           for (const {
-               aux: ks,
-               payload: Ps
- ... (13 more removed lines; see GitHub link above)
+     }
+     var HL = Qb(41056),
+       SL = Qb(40886),
+       rL = Qb(41493);
+ 
+     function fL(bb) {
+       if (null === bb || void 0 === bb || !bb.min || !bb.max) return null;
+       const [Lb, Qb, Yb] = bb.min, [Vb, Hb, Sb] = bb.max, {
+         BoundingInfo: rb,
+         jG: fb
+       } = (0, HL.d)();
+       return new rb(new fb(Lb, Qb, Yb), new fb(Vb, Hb, Sb))
+     }
+ 
+     function mL(bb) {
+       (0, SL.c)(bb) || (bb.geometry && bb.geometry.useBoundingInfoFromGeometry ? bb._updateBoundingInfo() : bb.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L483-L484` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L717-L719) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L483-L484)

```diff
-       setHoldDraws(ss) {
-         this.drawsHeld = ss
+       viewBytes(bb) {
+         let Lb = this.viewData.get(bb.index);
+         return Lb || (Lb = this.bufferData.then((() => bb.bytes)), this.viewData.set(bb.index, Lb)), Lb
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L486-L489` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L721-L723) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L486-L489)

```diff
-       setUiPrefs(ss) {
-         this.unsentUiPrefs = {
-           ...ss
-         }
+       viewBuffer(bb) {
+         let Lb = this.viewBuffers.get(bb.index);
+         return Lb || (Lb = this.viewBytes(bb).then((bb => new((0, HL.d)().VF)(this.hT.MG(), bb, !1))), this.viewBuffers.set(bb.index, Lb)), Lb
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L491-L498` → after: `L725-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L725-L733) · [Before (L491-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L491-L498)

```diff
-       setEnvPrefs(ss) {
-         this.unsentEnvPrefs = {
-           ...ss
-         }
-       }
-       setLookPrefs(ss) {
-         this.unsentLookPrefs = {
-           ...ss
+       vertexBuffer(bb, Lb) {
+         const {
+           kind: Qb,
+           data: Yb
+         } = Lb, Vb = `${bb.index}:${Qb}`;
+         let Hb = this.vertexBuffers.get(Vb);
+         if (!Hb) {
+           const Sb = bb.bufferView;
+           Hb = Sb ? this.viewBuffer(Sb).then((bb => this.layoutVertexBuffer(bb, Lb))) : Promise.resolve(Yb).then((bb => new((0, HL.d)().VertexBuffer)(this.hT.MG(), bb, Qb, !1))), this.vertexBuffers.set(Vb, Hb)
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L501-L553` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L737) · [Before (L501-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L501-L553)

```diff
-       queueOptions(ss, Cs) {
-         return !this.isStopped && (Cs.byteLength > ks.pc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: ss,
-           payload: Cs
-         }), !0))
-       }
-       setChunkCap(ss) {
-         return this.callCore("setChunkCap", null, (Cs => Cs.Lzs(ss)))
-       }
-       shedMemory(ss) {
-         const Cs = this.callCore("shedMemory", null, (Cs => Cs.Izs(ss)));
-         return 0 === Cs ? null : Cs
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (ss => {
-           ss.Mzs()
- ... (37 more removed lines; see GitHub link above)
+       layoutVertexBuffer(bb, Lb) {
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L555-L557` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L739-L744) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L555-L557)

```diff
-           blocks: Cs,
-           counts: ts,
-           values: ks
+           kind: Qb,
+           offset: Yb,
+           stride: Vb,
+           components: Hb,
+           glType: Sb,
+           isNormalized: rb
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L559-L577` → after: `L746-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L746-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L746-L794) · [Before (L559-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L559-L577)

```diff
-         return this.callCore("setBlockColours", !1, (ss => ss.rPs(Cs, ts, ks)))
-       }
-       terrainTextureNames() {
-         return this.callCore(Zs, [], (ss => ss.mzs()))
-       }
-       setTerrainTextures(ss, Cs, ts, ks) {
-         return this.callCore(Zs, !1, (os => os.Qzs(ss, ts, Cs, ks)))
-       }
-       setShaderPack(ss, Cs, ts, ks, os, Es) {
-         return this.callCore("setShaderPack", !1, (Ps => {
-           var Os, zs;
-           return null !== (Os = null === (zs = Ps.rzs) || void 0 === zs ? void 0 : zs.call(Ps, ss, Cs, ts, ks, os, Es)) && void 0 !== Os && Os
-         }))
-       }
-       warmBeforeJoin(ss, Cs) {
-         Cs !== Ys.Joined && (0, ps.c)(this.webGpu) || this.callCore(Is, void 0, (ts => {
- ... (3 more removed lines; see GitHub link above)
+         const fb = this.hT.MG();
+         return new((0, HL.d)().VertexBuffer)(fb, bb, Qb, !1, void 0, Vb, void 0, Yb, Hb, Sb, rb, !0, void 0, !0)
+       }
+       load(bb, Lb, Qb) {
+         const Yb = (0, SL.c)(Qb),
+           Vb = bb => {
+             Yb || (Qb._delayInfo = Qb._delayInfo || [], -1 === Qb._delayInfo.indexOf(bb) && Qb._delayInfo.push(bb))
+           },
+           Hb = Lb.draco;
+         if (Hb) {
+           for (const bb in Hb.attributeIds) Vb(bb);
+           let Sb = this.dracoGeometry.get(Hb.bufferView.index);
+           return Sb || (Sb = this.viewBytes(Hb.bufferView).then((async () => {
+             let Vb;
+             try {
+               Vb = await Ob(Lb, this.decode)
+ ... (33 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L579-L583` → after: `L796-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L796-L815) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L579-L583)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(Is, null, (ss => {
-           var Cs, ts;
-           return null !== (Cs = null === (ts = ss.YOs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
-         }))
+     }
+     var FL, wL = Qb(40838),
+       XL = Qb(40620),
+       GL = Qb(41502),
+       TL = Qb(40736),
+       kL = Qb(40822),
+       iL = Qb(2962),
+       aL = Qb(40780);
+ 
+     function lL(bb, Lb) {
+       bb.metadata = bb.metadata || {};
+       const Qb = bb._internalMetadata = bb._internalMetadata || {},
+         Yb = Qb.jR = Qb.jR || {};
+       (Yb.pointers = Yb.pointers || []).push(Lb)
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L585-L589` → after: `L817-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L817-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L817-L835) · [Before (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L585-L589)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(Qs, null, (ss => {
-           var Cs, ts;
-           return null !== (Cs = null === (ts = ss.Yzs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
-         }))
+     }
+ 
+     function sL(bb, Lb) {
+       Lb.position = bb.translation ? XL.jG.FromArray(bb.translation) : XL.jG.Zero(), Lb.rotationQuaternion = bb.rotation ? XL.Quaternion.FromArray(bb.rotation) : XL.Quaternion.Identity(), Lb.gF = bb.scale ? XL.jG.FromArray(bb.scale) : XL.jG.One()
+     }
+     class xL {
+       constructor(bb, Lb) {
+         if (this.hT = bb, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Lb) {
+           const Lb = bb.MG(),
+             Qb = bb.x_.add((() => {
+               this.dispose()
+             })),
+             Yb = Lb.pG.add((() => {
+               for (const bb of [...this.geometries, ...this.meshes, ...this.textures]) bb._rebuild()
+             }));
+           this.release = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L591-L595` → after: `L837-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L837-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L837-L848) · [Before (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L591-L595)

```diff
-       setSunShadowTexture(ss, Cs, ts, ks, os) {
-         this.callCore(Qs, void 0, (Es => {
-           var Ps;
-           null === (Ps = Es.Zzs) || void 0 === Ps || Ps.call(Es, ss, Cs, ts, ks, os)
-         }))
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
+       }
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const bb of this.meshes) this.hT.Mrb(bb);
+           for (const bb of this.materials) this.hT.addMaterial(bb);
+           for (const bb of this.geometries) this.hT.addGeometry(bb);
+           for (const bb of this.transformNodes) this.hT.addTransformNode(bb);
+           for (const bb of this.textures) this.hT.addTexture(bb)
+         }
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L597-L601` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L850-L856) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L597-L601)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(Qs, [], (ss => {
-           var Cs, ts;
-           return null !== (Cs = null === (ts = ss.ezs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : []
-         }))
+       dispose() {
+         var bb;
+         for (const Lb of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const bb of Lb.slice()) bb.dispose();
+           Lb.length = 0
+         }
+         null === (bb = this.release) || void 0 === bb || bb.call(this), this.release = null
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L603-L607` → after: `L858-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L858-L861) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L603-L607)

```diff
-       sunShadowsHeld() {
-         return this.callCore(Qs, null, (ss => {
-           var Cs, ts;
-           return null !== (Cs = null === (ts = ss.dzs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
-         }))
+     }
+     class zL {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         this.asset = bb, this.hT = Lb, this.tree = Qb, this.geometryData = Vb, this.materials = Hb, this.lite = Sb, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Yb ? Qb : null
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L609-L610` → after: `L863-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L863-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L863-L866) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L609-L610)

```diff
-       callCore(ss, Cs, ts) {
-         if (this.stopped) return Cs;
+       create(bb) {
+         if (this.lite) return bb();
+         const Lb = this.hT;
+         Lb._blockEntityCollection = !!this.container;
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L612-L614` → after: `L868-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L868-L871) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L612-L614)

```diff
-           return ts(this.core)
-         } catch (ks) {
-           return this.crash(ss, ks), Cs
+           const Lb = bb();
+           return this.container && (Lb._parentContainer = this.container), Lb
+         } finally {
+           Lb._blockEntityCollection = !1
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L617-L722` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L874-L875) · [Before (L617-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L617-L722)

```diff
-       readEvents(ss) {
-         this.netOffsets.length = 0;
-         const Cs = this.headerView(),
-           ts = Cs[ks.vb.EventsPtr],
-           os = Cs[ks.vb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === os) return is;
-         const Es = [],
-           Ps = this.memory().buffer;
-         if (ts % 4 !== 0 || ts + os > Ps.byteLength) return this.crash(Ws, `events of ${os} bytes at ${ts} outside ${Ps.byteLength} bytes of memory`), is;
-         const Os = new DataView(Ps, ts, os),
-           zs = this.rings.net,
-           hs = (Cs, ts) => Cs + ts <= ss ? zs.copyWritten(Cs, ts) : null;
-         let ps = 0;
-         for (; ps < os;) {
-           const ss = ps + ks.bb,
-             Cs = ss <= os ? Os.getUint32(ps, !0) : -1,
- ... (90 more removed lines; see GitHub link above)
+       node(bb, Lb) {
+         return this.create((() => this.lite ? Lb ? (0, GL.h)(this.lite, bb) : (0, GL.u)(this.lite, bb) : Lb ? new((0, HL.d)().Mesh)(bb, this.hT) : new((0, HL.d)().TransformNode)(bb, this.hT)))
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L724-L725` → after: `L877-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L877-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L877-L883) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L724-L725)

```diff
-       takeSends(ss) {
-         this.atSendsStop = !0;
+       async load() {
+         var bb;
+         this.asset.model.json.nodes && this.createRoot();
+         const Lb = this.lite ? null : this.hT,
+           Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.blockMaterialDirtyMechanism) && void 0 !== bb && bb;
+         let Yb;
+         Lb && (Lb.blockMaterialDirtyMechanism = !0);
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L727-L729` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L885) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L727-L729)

```diff
-           ss()
-         } catch (Cs) {
-           this.crashOn(Bs, Cs)
+           Yb = this.loadScene()
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L731` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L887) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L731)

```diff
-           this.atSendsStop = !1
+           null === Lb || void 0 === Lb || Lb._forceBlockMaterialDirtyMechanism(Qb)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L733-L771` → after: `L889-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L889-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L889-L903) · [Before (L733-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L733-L771)

```diff
-         return !this.stopped
-       }
-       forEachNetOut(ss) {
-         this.forEachOut(us, "net-out", ks.vb.NetOutPtr, ks.vb.NetOutLen, ks.ec, 0, ((Cs, ts, os, Es) => {
-           const Ps = (0, ks.ve)(ts);
-           Ps === ks.hc.Frame ? ss((0, ks.te)(ts), os) : this.crash(us, `net-out record at ${Es} is kind ${Ps}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(ss) {
-         this.forEachOut(ns, "worker-out", ks.vb.WorkerOutPtr, ks.vb.WorkerOutLen, ks.Sd, 4, ((Cs, ts, os, Es) => {
-           const Ps = 255 & Cs,
-             Os = Ps === ks.ee.Init ? this.initOf(os, Es) : os;
-           null !== Os && ss(Ps, Cs >>> 8 & 16777215, Os)
-         }))
-       }
-       initOf(ss, Cs) {
- ... (23 more removed lines; see GitHub link above)
+         await Yb;
+         const {
+           root: Vb,
+           tree: Hb
+         } = this;
+         Vb && (Vb.NK(!0), Hb.meshes.push(Vb), Hb.rootNodes.push(Vb));
+         for (const rb of this.asset.model.nodes) {
+           const bb = this.nodeObjects.get(rb.index);
+           bb && ["TransformNode", "LiteNode"].includes(bb.getClassName()) && Hb.transformNodes.push(bb);
+           for (const Lb of null !== (Sb = this.nodePrimitives.get(rb.index)) && void 0 !== Sb ? Sb : []) {
+             var Sb;
+             Hb.meshes.push(Lb);
+             const bb = Lb.geometry;
+             bb && !Hb.geometries.includes(bb) && Hb.geometries.push(bb)
+           }
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L774-L789` → after: `L906-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L906-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L906-L939) · [Before (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L774-L789)

```diff
-       forEachEvent(ss) {
-         if (this.stopped || null === this.lastHeader) return;
-         const Cs = this.headerView(),
-           ts = Cs[ks.vb.EventsPtr],
-           os = Cs[ks.vb.EventsLen];
-         if (0 === os) return;
-         const Es = this.memory().buffer;
-         if (ts % 4 !== 0 || ts + os > Es.byteLength) return void this.crash(Ws, `events of ${os} bytes at ${ts} outside ${Es.byteLength} bytes of memory`);
-         const Ps = new DataView(Es, ts, os);
-         let Os = 0;
-         for (; Os < os;) {
-           const Cs = Os + ks.bb,
-             ts = Cs <= os ? Ps.getUint32(Os, !0) : -1,
-             Es = ts >>> 16;
-           if (ts < 0 || Es > os - Cs) return void this.crash(Ws, `event record at ${Os} overruns its ${os} bytes`);
-           ss(65535 & ts, Ps, Cs, Es), Os = Cs + (0, ks.Ce)(Es)
+       createRoot() {
+         const bb = this.node("__root__", !0);
+         this.root = bb, bb.NK(!1), this.hT.useRightHandedSystem || sL(Ub, bb)
+       }
+       loadScene() {
+         const bb = [];
+         for (const Lb of this.asset.model.rootNodes) bb.push(this.loadNode(this.asset.model.nodes[Lb], (bb => {
+           bb.parent = this.root
+         })));
+         return bb.push(Promise.resolve()), Promise.all(bb).then((() => {}))
+       }
+       loadNode(bb, Lb) {
+         const Qb = `/nodes/${bb.index}`,
+           Yb = [],
+           Vb = Vb => {
+             if (lL(Vb, Qb), sL(bb, Vb), bb.hasCamera && !this.hT.useRightHandedSystem) {
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L791-L799` → after: `L941-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L941-L946) · [Before (L791-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L791-L799)

```diff
-       }
-       crashOn(ss, Cs) {
-         Cs instanceof os.b ? this.crash(Ws, Cs.message) : this.crash(ss, Cs)
-       }
-       crash(ss, Cs) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: ss,
-           error: Cs,
-           header: this.lastHeader
+         return Promise.all(Yb).then((() => {
+           for (const Qb of null !== (Lb = this.nodePrimitives.get(bb.index)) && void 0 !== Lb ? Lb : []) {
+             var Lb;
+             mL(Qb)
+           }
+           return this.nodeObjects.get(bb.index)
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L802-L819` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L949-L967) · [Before (L802-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L802-L819)

```diff
-       headerWord(ss) {
-         return this.headerReadable() ? this.headerView()[ss] : 0
-       }
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
-       }
-       readLoadCounts(ss) {
-         const Cs = this.loadCountWords();
-         return null !== Cs && (ss.chunksReceived = Cs[ks.Rb.ChunksReceived], ss.chunksCancelled = this.headerView()[ks.vb.ChunksCancelled], ss.chunksStored = Cs[ks.Rb.ChunksStored], ss.jobsSent = Cs[ks.Rb.JobsSent], ss.jobsDone = Cs[ks.Rb.JobsDone], ss.jobsInFlight = Cs[ks.Rb.Job … [truncated]
-       }
-       readViewQueuedPrograms() {
-         var ss, Cs;
-         const ts = null !== (ss = null === (Cs = this.loadCountWords()) || void 0 === Cs ? void 0 : Cs[ks.Rb.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
-         return 0 === ts ? null : ts - 1
-       }
-       readFirstViewWait(ss, Cs) {
- ... (2 more removed lines; see GitHub link above)
+       loadMesh(bb, Lb, Qb, Yb) {
+         const Vb = [],
+           Hb = Db(Lb);
+         if (1 === Qb.primitives.length) {
+           const Yb = Qb.primitives[0];
+           Vb.push(this.loadPrimitive(`${bb}/primitives/${Yb.index}`, Hb, Yb, (bb => {
+             this.nodeObjects.set(Lb.index, bb), this.nodePrimitives.set(Lb.index, [bb])
+           })))
+         } else {
+           const Yb = this.node(Hb, !1);
+           this.nodeObjects.set(Lb.index, Yb);
+           const Sb = [];
+           this.nodePrimitives.set(Lb.index, Sb);
+           for (const Lb of Qb.primitives) Vb.push(this.loadPrimitive(`${bb}/primitives/${Lb.index}`, `${Hb}_primitive${Lb.index}`, Lb, (bb => {
+             bb.parent = Yb, Sb.push(bb)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L821-L826` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L969-L985) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L821-L826)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const ss = this.core.nM();
-         if (0 === ss) return null;
-         const Cs = this.memory().buffer;
-         return Cs !== this.loadCountsBuffer && (this.loadCountsBuffer = Cs, this.loadCounts = new Uint32Array(Cs, ss, ks.Nb)), this.loadCounts
+       loadPrimitive(bb, Lb, Qb, Yb) {
+         const Vb = [],
+           Hb = this.node(Lb, !0);
+         if (Hb.sideOrientation = this.hT.useRightHandedSystem ? TL.b.CounterClockWiseSideOrientation : TL.b.ClockWiseSideOrientation, Vb.push(this.geometryData.load(bb, Qb, Hb).then((bb => {
+             if ((0, SL.c)(Hb)) {
+               var Lb, Qb;
+               const Yb = bb;
+               Hb.replaceModel(Yb, Int32Array.of(0, null !== (Lb = null === (Qb = Yb.indexData) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : Yb.vertexCount, 0, Yb.vertexCount))
+             } else this.create((() => (bb.applyToMesh(Hb), bb)))
+           }))), this.materials) {
+           const bb = 0 === Qb.mode ? TL.b.PointListDrawMode : TL.b.TriangleFillMode,
+             Lb = null === Qb.material ? null : this.asset.model.materials[Qb.material];
+           Vb.push(this.loadMaterial(Lb, bb, (bb => {
+             Hb.material = bb
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L828-L830` → after: `L987-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L987-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L987-L1026) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L828-L830)

```diff
-       headerView() {
-         const ss = this.memory().buffer;
-         return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.Ef(), ks.sb)), this.header
+       loadMaterial(bb, Lb, Qb) {
+         var Yb;
+         const Vb = `${null!==(Yb=null===bb||void 0===bb?void 0:bb.index)&&void 0!==Yb?Yb:"default"}:${Lb}`;
+         let Hb = this.materialData.get(Vb);
+         return Hb || (Hb = this.createMaterial(bb, Lb), this.materialData.set(Vb, Hb)), Qb(Hb.material), Hb.promise
+       }
+       createMaterial(bb, Lb) {
+         const Qb = bb ? bb.name || `material${bb.index}` : "__GLTFLoader._default",
+           {
+             style: Yb,
+             unlit: Vb
+           } = this.materials;
+         let Hb;
+         const Sb = this.create((() => {
+           const Sb = (0, aL.e)({
+             name: Qb,
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L842-L845` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1030-L1033) · [Before (L842-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L842-L845)

```diff
-     function Es(ss) {
-       os = {
-         scanned: !1
-       };
+     function PL() {
+       wL.e.dracoDecodes = xb.decodes, wL.e.dracoWorkersStarted = xb.workersStarted, wL.e.dracoMostWorkers = xb.mostWorkers
+     }
+     async function gL(bb, Lb, Qb, Vb, Hb) {
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L847` → after: `L1035-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1035-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1035-L1042) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L847)

```diff
-         return ss()
+         return await async function(bb, Lb, Qb, Vb, Hb, Sb) {
+           var rb;
+           let fb;
+           const mb = null === (rb = (0, iL.i)()) || void 0 === rb ? void 0 : rb.eF,
+             Ab = null !== mb && void 0 !== mb && mb.dG && Lb === mb.N_() ? mb : null,
+             Fb = Hb && !Ab;
+           return await VL(bb, Lb, Qb, Vb, Yb.b, (bb => (fb = new xL(Lb, Fb), new zL(bb, Lb, fb, Fb, new AL(Lb, Vb), Sb, Ab).load())), !Hb), fb
+         }(bb, Lb, Qb, Kb, Vb, Hb)
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L849` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1044) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L849)

```diff
-         os = null
+         PL()
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L852-L880` → after: `L1047-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1047-L1052) · [Before (L852-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L852-L880)

```diff
- 
-     function Ps() {
-       const ss = os;
-       if (null === ss) return (0, ks.i)();
-       const Cs = (0, ks.i)(!ss.scanned);
-       return ss.scanned = !0, Cs
-     }
-   },
-   39231: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks
-     });
-     const ks = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
- ... (13 more removed lines; see GitHub link above)
+     async function JL(bb, Lb, Qb, Vb) {
+       try {
+         return await VL(bb, Lb, Qb, Kb, Yb.b, (bb => Vb(bb, new AL(Lb, Kb))))
+       } finally {
+         PL()
+       }
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L882-L885` → after: `L1054-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1054-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1054-L1056) · [Before (L882-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L882-L885)

```diff
-     ts.d(Cs, {
-       e: () => Es,
-       i: () => ks,
-       k: () => os
+     FL = rb, ib || (ib = {
+       scriptUrl: new URL(FL.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(FL.wasmBinaryUrl, location.href).href
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L888-L930` → after: `L1059-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1059-L1061) · [Before (L888-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L888-L930)

```diff
-   38812: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       g: () => hs,
-       h: () => Ps,
-       l: () => xs
-     });
-     var ks = ts(38802),
-       os = ts(7);
-     const Es = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function Ps(ss) {
-       if (ss instanceof WebAssembly.RuntimeError) return !0;
-       const Cs = ss instanceof Error ? ss.stack : void 0;
-       return "string" === typeof Cs && Es.test(Cs)
-     }
- ... (27 more removed lines; see GitHub link above)
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L932-L939` → after: `L1063-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1063-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1063-L1079) · [Before (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L932-L939)

```diff
-         Cs = String(ss)
-       } catch {}
-       if ("[object Object]" !== Cs) return Cs;
-       try {
-         var ts, ks;
-         return null !== (ts = null === (ks = JSON.stringify(ss)) || void 0 === ks ? void 0 : ks.slice(0, ps)) && void 0 !== ts ? ts : Cs
-       } catch {
-         return Cs
+         try {
+           var Hb;
+           try {
+             Hb = new Vb.Blob([bb])
+           } catch (mb) {
+             (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
+           }
+           var Sb = Vb.URL || Vb.webkitURL,
+             rb = Sb.createObjectURL(Hb),
+             fb = new Vb[Lb](rb, Qb);
+           return Sb.revokeObjectURL(rb), fb
+         } catch (mb) {
+           return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
+         }
+       } catch (mb) {
+         if (!Yb) throw Error("Inline worker is not supported");
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L943-L947` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1083-L1084) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L943-L947)

```diff
-   39020: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39022: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   57156: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L949-L988` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/266.js#L1086-L1087) · [Before (L949-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/266.js#L949-L988)

```diff
-   38802: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks,
-       h: () => Es,
-       k: () => zs,
-       m: () => Ps,
-       p: () => os
-     });
-     const ks = /^alloc_failed (\d+) bytes$/;
- 
-     function os(ss, Cs) {
-       return Es(ss, Cs) ? `trap=alloc_failed ${Cs} bytes` : `trap=${ss}`
-     }
- 
-     function Es(ss, Cs) {
-       return "unreachable" === ss && Cs > 0
- ... (24 more removed lines; see GitHub link above)
+   57151: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   38868: (ss, Cs, ts) => {
+   57162: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/267.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/267.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Os,
-       ITEM_SPRITES: () => Es,
-       ITEM_SPRITES_WITHOUT_FILE: () => Ps,
-       ITEM_SPRITE_RUNS: () => os,
-       MAX_SPRITE_ITEM_ID: () => ks
+       default: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/267.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/267.js#L12-L16)

```diff
-     const ks = 10200,
-       os = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Es = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Ps = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Os = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
+ 
+     function Hb() {
+       return Vb()('/*! For license information please see c6caxy.procGen.worker.41b2b556.worker.js.LICENSE.txt */\n(()=>{var bb={68:bb=>{const Lb="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Qb=()=>Lb.now(),Yb=bb=>bb===1/0||(bb= … [truncated]
+     }
+   },
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
+       try {
+         try {
+           var Hb;
+           try {
+             Hb = new Vb.Blob([bb])
+           } catch (mb) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L4-L7)

```diff
-   44370: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps,
-       i: () => Es
+   57177: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L9-L10)

```diff
-     var ks = ts(2730),
-       os = ts(717);
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L12-L19` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L11-L12) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L12-L19)

```diff
-     function Es(ss, Cs) {
-       return null !== ss.gameSource && (0, ks.p)(Cs, ss.gameSource)
-     }
- 
-     function Ps(ss, Cs) {
-       if (null === ss.gameSource || "" === ss.gameSource || null === Cs) return !0;
-       const ts = (0, os.j)(Cs) ? (0, os.p)(Cs) : null;
-       return null !== ts && Es(ss, ts)
+     function Hb() {
+       return Vb()('(()=>{var bb={14:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_bg.f79e172d7f70f1472379.wasm"},23:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_textures_bg.3a1d080c53eb1007c983.wasm"},12:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L22-L36` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L15-L17) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L22-L36)

```diff
-   44345: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os
-     });
-     var ks = ts(698),
-       os = ts(44351),
-       Es = ts(39214);
-     async function Ps(ss) {
-       const Cs = await (0, os.f)({
-         Helmet: ts(41045),
-         Chestplate: ts(41049),
-         Gauntlets: ts(41059),
-         Leggings: ts(41052),
-         Boots: ts(41056)
-       } [ks.b[ss]]);
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L68-L286` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L20) · [Before (L68-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L68-L286)

```diff
-           zs = await createImageBitmap(Os, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (hs) {
-           throw new os.b("decode", `grayscale armour ${ks.b[ss]}`, {
-             cause: hs
-           })
-         }
-         return {
-           id: this.register(zs),
-           width: ts,
-           height: Es
-         }
-       }
-       part(ss) {
- ... (203 more removed lines; see GitHub link above)
+           var Hb;
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L288` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L22) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L288)

```diff
-             ts = ns(await this.fetchFile(ks))
+             Hb = new Vb.Blob([bb])
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L290-L292` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L24) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L290-L292)

```diff
-             throw new Es.b("fetch", ks, {
-               cause: os
-             })
+             (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L294-L520` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L26-L29) · [Before (L294-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L294-L520)

```diff
-           this.glbTakenCount.get(ss.word) === Cs && this.glbImages.set(ss.word, ts)
-         }
-         const ks = null === (Cs = ts) || void 0 === Cs ? void 0 : Cs[ss.index];
-         if (!ks) throw new Es.b("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
-           cause: null
-         });
-         return ks
-       }
-     }
- 
-     function Ms(ss) {
-       let {
-         kind: Cs,
-         index: ts,
-         word: ks
-       } = ss;
- ... (211 more removed lines; see GitHub link above)
+           var Sb = Vb.URL || Vb.webkitURL,
+             rb = Sb.createObjectURL(Hb),
+             fb = new Vb[Lb](rb, Qb);
+           return Sb.revokeObjectURL(rb), fb
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L522` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L31) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L522)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", ks), window.onbeforeunload = null
+           return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L776-L950` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/268.js#L34-L35) · [Before (L776-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/268.js#L776-L950)

```diff
-         throw new Os("fetch", ss, {
-           cause: ts
-         })
-       }
-     }
-     async function ps(ss, Cs, ts) {
-       try {
-         const Cs = new Blob([ss.slice()], {
-           type: "image/png"
-         });
-         return await createImageBitmap(Cs, {
-           premultiplyAlpha: "none",
-           colorSpaceConversion: "none",
-           imageOrientation: ts
-         })
-       } catch (ks) {
- ... (159 more removed lines; see GitHub link above)
+         if (!Yb) throw Error("Inline worker is not supported");
+         return new Vb[Lb](Yb, Qb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   39032: (ss, Cs, ts) => {
+   39461: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L32` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L8-L11) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L9-L32)

```diff
-     var ks = ts(5219);
-     let os = null,
-       Es = null;
- 
-     function Ps() {
-       return Es ??= ts.e(267).then((() => ts(38868))).then((ss => {
-         let {
-           ITEM_SPRITES: Cs,
-           ITEM_SPRITES_WITHOUT_FILE: ts,
-           ITEM_FILES_WITHOUT_SPRITE: Es
-         } = ss;
-         os = function(ss, Cs, ts) {
-           const os = new Set,
-             Es = (0, ks.E)(Cs);
-           let Ps = 0;
-           for (const [ks, Os] of ss.entries()) ks === Es[Ps] ? Ps++ : os.add(Os);
- ... (8 more removed lines; see GitHub link above)
+     const Yb = 1 << 20,
+       Vb = 1 << 21,
+       Hb = 1024,
+       Sb = 2048;
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L34-L36` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L13-L17) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L34-L36)

```diff
-     function Os(ss) {
-       var Cs, ts;
-       return null !== (Cs = null === (ts = os) || void 0 === ts ? void 0 : ts.has(ss)) && void 0 !== Cs && Cs
+     function rb(bb, Lb, Qb) {
+       const rb = bb + Yb,
+         fb = Lb + Hb,
+         mb = Qb + Yb;
+       return rb < 0 || rb >= Vb || mb < 0 || mb >= Vb || fb < 0 || fb >= Sb ? -1 : (rb * Vb + mb) * Sb + fb
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L39` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L20) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L39)

```diff
-   38924: (ss, Cs, ts) => {
+   39452: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L43-L44` → after: `L23-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L23-L29) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L43-L44)

```diff
-       h: () => as,
-       j: () => Fs
+       g: () => Sb,
+       i: () => Vb,
+       k: () => Hb,
+       n: () => Ab,
+       r: () => mb,
+       t: () => fb,
+       u: () => rb
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L46-L83` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L31-L32) · [Before (L46-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L46-L83)

```diff
-     var ks = ts(38928),
-       os = ts(8860),
-       Es = ts(8952),
-       Ps = ts(38936),
-       Os = ts(38940),
-       zs = ts(38949),
-       hs = ts(9305),
-       ps = ts(9428),
-       xs = ts(38956),
-       Ds = ts(9657),
-       qs = ts(8712),
-       fs = ts(9920),
-       Hs = ts(38964),
-       Ts = ts(38972),
-       Ms = ts(9941),
-       ws = ts(38981),
- ... (22 more removed lines; see GitHub link above)
+     Qb(4855);
+     Qb(39461);
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L85-L104` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L34) · [Before (L85-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L85-L104)

```diff
-     function ns(ss) {
-       return `team-${ss.iconName}`
-     }
-     const vs = new Map;
-     for (const [Bs, bs] of Object.entries(Ss)) {
-       const ss = ns(bs),
-         Cs = As.I[Bs];
-       Cs && vs.set(Cs.toLowerCase(), {
-         icon: ss,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
- ... (4 more removed lines; see GitHub link above)
+     function Yb(bb) {}
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L106-L111` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L36) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L106-L111)

```diff
-     function Gs(ss) {
-       if (ss !== ls) {
-         ls = ss;
-         for (const ss of Vs) ss()
-       }
-     }
+     function Vb(bb) {}
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L113-L116` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L38) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L113-L116)

```diff
-     function as(ss) {
-       var Cs;
-       return "string" === typeof ss && ls && null !== (Cs = vs.get(ss.toLowerCase())) && void 0 !== Cs ? Cs : null
-     }
+     function Hb(bb) {}
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L118-L129` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L40) · [Before (L118-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L118-L129)

```diff
-     function Fs(ss) {
-       return Vs.add(ss), () => {
-         Vs.delete(ss)
-       }
-     }
-   },
-   38918: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os,
-       d: () => Ps
-     });
-     var ks = ts(10026);
+     function Sb(bb) {}
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L131-L141` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L42) · [Before (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L131-L141)

```diff
-     function os(ss) {
-       const [Cs, ts, , , ks] = ss.icon;
-       return {
-         width: Cs,
-         height: ts,
-         path: "string" === typeof ks ? ks : ks.join(" ")
-       }
-     }
-     const Es = new Map([
-       ["trophy", os(ks.d)]
-     ]);
+     function rb(bb) {}
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L143-L146` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L44-L48) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L143-L146)

```diff
-     function Ps(ss) {
-       var Cs;
-       return null !== (Cs = Es.get(ss)) && void 0 !== Cs ? Cs : null
-     }
+     function fb(bb, Lb, Qb) {}
+ 
+     function mb(bb) {}
+ 
+     function Ab(bb) {}
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L148` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L50) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L148)

```diff
-   39006: (ss, Cs, ts) => {
+   39437: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L151` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L53) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L151)

```diff
-       g: () => zs,
+       i: () => kb,
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L153` → after: `L55-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L55-L68) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L153)

```diff
-       n: () => hs
+       l: () => pb,
+       o: () => Db,
+       s: () => jb,
+       t: () => Ib,
+       u: () => Nb,
+       x: () => ab,
+       B: () => lb,
+       D: () => Kb,
+       H: () => cb,
+       K: () => Pb,
+       N: () => tb,
+       O: () => Zb,
+       R: () => Eb,
+       V: () => Bb
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L155-L170` → after: `L70-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L70-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L70-L166) · [Before (L155-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L155-L170)

```diff
-     var ks = ts(2360);
-     let os = null,
-       Es = 0;
-     const Ps = new Set;
- 
-     function Os() {
-       return os
-     }
- 
-     function zs() {
-       return Es
-     }
- 
-     function hs(ss) {
-       os = ss, Es++, (0, ks.d)();
-       for (const Cs of Ps) Cs()
+     var Yb = Qb(6814),
+       Vb = Qb(39446),
+       Hb = (Qb(39452), Qb(7));
+     class Sb {
+       constructor(bb, Lb) {
+         this.memory = bb, this.access = Lb, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Hb.j(0), this.f32 = new Hb.g(0), this.u8 = new Hb.d(0), this.dataView = new Hb.i(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Hb.G)(this.memory()), this.u32 = new Hb.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Hb.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Hb.d(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, Hb.G)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L174-L189` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/269.js#L171-L174) · [Before (L174-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/269.js#L174-L189)

```diff
-       Ps.add(ss)
-     }
-   },
-   39024: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps,
-       g: () => Os
-     });
-     var ks = ts(39032);
-     let os = null,
-       Es = null;
- 
-     function Ps() {
-       return os ??= ts.e(81).then((() => ts(44733))).catch((ss => {
-         throw os = null, ss
-       })), os
+       if (0 === bb) return rb;
+       const Lb = new Hb.d(Yb.Sb);
+       for (let Qb = 0; Qb < Yb.Sb; Qb++) Lb[Qb] = bb >>> 8 * Qb & 255;
+       return Lb
```
