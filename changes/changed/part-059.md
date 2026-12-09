# Changed — Bundle Modifications Report (Part 059 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `59 / 127` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 058](part-058.md) · [Part 060 →](part-060.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 20. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L431-L436` → after: `L7136-L7138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7136-L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7136-L7138) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L431-L436)

```diff
-         offered: Qe,
-         needsLogin: je,
-         busy: le,
-         highlight: Me,
-         lit: Ye,
-         onBuy: re
+         card: pt,
+         controller: ht,
+         wide: Lt
```

#### 21. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L440-L445` → after: `L7142-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7142-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7142-L7151) · [Before (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L440-L445)

```diff
-       } = (0, Re.F)(), {
-         pack: fe
-       } = Qe, Ne = (0, Ke.g)(Qe.package);
-       return (0, Ae.jsxs)("div", {
-         className: ae()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Me
+       } = (0, Wt.A)(), At = () => {
+         ht.skip("guide")
+       }, bt = Pb(), Ut = Mb(ht, fb(pt), null, At, bt.compact);
+       return (0, Qt.jsx)(gb, {
+         wide: Lt,
+         fold: bt,
+         jobs: !0,
+         heading: (0, Qt.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+           children: Rt("greenvilleGame:tutJobsTitle")
```

#### 22. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L447-L451` → after: `L7153-L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7153-L7156) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L447-L451)

```diff
-         children: [(0, Ae.jsxs)("div", {
-           className: "NewPlayerDealPackArt",
-           children: [Ye && (0, Ae.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
+         body: (0, Qt.jsx)("ul", {
+           className: "GreenvilleTutorialCardJobs",
+           children: pt.places.map((tt => (0, Qt.jsxs)("li", {
+             className: "GreenvilleTutorialCardJob",
```

#### 23. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L453-L459` → after: `L7158-L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7158-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7158-L7173) · [Before (L453-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L453-L459)

```diff
-               className: "NewPlayerDealPackRays"
-             }), (0, Ae.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Ae.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Ae.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
+               className: "GreenvilleTutorialCardJobIcon",
+               "aria-hidden": "true",
+               children: (0, Qt.jsx)(Kt.e, {
+                 itemName: dL[jb[tt]],
+                 amount: 0
+               })
+             }), (0, Qt.jsx)("span", {
+               className: "GreenvilleTutorialCardJobName",
+               children: uL(Rt, tt)
+             }), (0, Qt.jsx)(Yp.m, {
+               className: "GreenvilleTutorialCardGo",
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 ht.goTo(tt)
+               },
+               children: Rt("greenvilleGame:tutGo")
```

#### 24. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L461-L492` → after: `L7175-L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7175-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7175-L7181) · [Before (L461-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L461-L492)

```diff
-           }), (0, Ae.jsx)("img", {
-             src: ie.b[Qe.tier],
-             alt: "",
-             draggable: !1
-           }), (0, Ae.jsx)("span", {
-             className: "NewPlayerDealTag",
-             children: we("newPlayerDeal:tag")
-           })]
-         }), (0, Ae.jsxs)("div", {
-           className: "NewPlayerDealPackText",
-           children: [(0, Ae.jsx)(oe.e, {
-             className: "NewPlayerDealPackAmount",
-             amount: fe.gems
-           }), (0, Ae.jsx)("span", {
-             className: "NewPlayerDealSplit",
-             children: we("newPlayerDeal:split", {
- ... (16 more removed lines; see GitHub link above)
+           }, tt)))
+         }),
+         actions: (0, Qt.jsx)(ub, {
+           owner: "guide",
+           skip: At,
+           showKey: Ut
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L498-L504` → after: `L7187-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7187-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7187-L7189) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L498-L504)

```diff
-         view: Qe,
-         needsLogin: je,
-         busy: Me,
-         highlight: ne,
-         lit: Ye = !1,
-         limitBelow: re = !0,
-         onBuy: oe
+         owner: pt,
+         skip: ht,
+         showKey: Lt
```

#### 26. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L508-L531` → after: `L7193-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7193-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7193-L7199) · [Before (L508-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L508-L531)

```diff
-       } = (0, Re.F)();
-       return (0, Ae.jsxs)("div", {
-         className: ae()("NewPlayerDealPacks", Qe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Qe.packs.map(((ee, Qe) => (0, Ae.jsxs)(le.Fragment, {
-           children: [Qe > 0 && (0, Ae.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, Ae.jsx)("i", {})
-           }), (0, Ae.jsx)(fe, {
-             offered: ee,
-             needsLogin: je,
-             busy: Me,
-             highlight: ne === ee.pack.packageId,
-             lit: Ye,
-             onBuy: () => {
-               oe(ee)
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Wt.A)();
+       return (0, Qt.jsxs)(Yp.h, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: ht,
+         children: [Rt("guide" === pt ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Lt && (0, Qt.jsx)(Cb, {
+           keyCode: "KeyX"
```

#### 27. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L561-L565` → after: `L7204-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7204-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7204-L7212) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L561-L565)

```diff
-     function ve(ee, Qe) {
-       null !== ee && (0, Ne.q)(ee) || ((0, Me.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Qe.pack.packageId}`
-       }), null !== ee && (0, Ne.y)(ee), Se(Qe.pack.gems))
+     function Pb() {
+       const tt = (0, Qb.f)(),
+         [pt, ht] = (0, Rt.useState)(!1);
+       return {
+         phone: tt,
+         expanded: pt,
+         setExpanded: ht,
+         compact: tt && !pt
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L569-L572` → after: `L7216-L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7216-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7216-L7234) · [Before (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L569-L572)

```diff
-       oe.NotificationProvider.showCustomPopup({
-         body: Qe => (0, pe.jsx)(he, {
-           gems: ee,
-           close: Qe
+       let {
+         wide: pt,
+         fold: {
+           phone: ht,
+           expanded: Lt,
+           setExpanded: Rt,
+           compact: At
+         },
+         jobs: bt = !1,
+         heading: Ut,
+         compactAction: Gt,
+         body: et,
+         actions: kt
+       } = tt;
+       return (0, Qt.jsxs)("div", {
+         className: rt()("GreenvilleTrackerCard GreenvilleTutorialCard", {
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L574-L575` → after: `L7236-L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7236-L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7236-L7257) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L574-L575)

```diff
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+         children: [(0, Qt.jsxs)("div", {
+           className: "GreenvilleTutorialCardMain",
+           children: [(0, Qt.jsxs)("div", {
+             className: "GreenvilleTutorialCardHead",
+             children: [ht && (0, Qt.jsxs)("button", {
+               type: "button",
+               className: "GreenvilleTutorialCardToggle",
+               "aria-expanded": Lt,
+               ...(0, BA.g)((() => {
+                 Rt(!Lt)
+               }), "pointerup"),
+               children: [Ut, (0, Qt.jsx)("span", {
+                 className: "GreenvilleTutorialCardChevron",
+                 "aria-hidden": "true",
+                 children: Lt ? "\u25b4" : "\u25be"
+               })]
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L581-L582` → after: `L7263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7263) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L581-L582)

```diff
-         gems: Qe,
-         close: je
+         controller: pt
```

#### 31. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L586-L601` → after: `L7270-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7270-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7270-L7290) · [Before (L586-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L586-L601)

```diff
-       } = (0, re.F)();
-       return (0, pe.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, pe.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, pe.jsx)(Ae.e, {
-             name: "circle-check"
-           }), (0, pe.jsx)(we.e, {
-             amount: Qe
-           }), (0, pe.jsx)("span", {
-             children: le("newPlayerDeal:added")
-           })]
-         }), (0, pe.jsx)(ie.t, {
-           className: "NewPlayerDealAddedOk",
-           onClick: je,
-           children: le("general:ok")
+       } = (0, Wt.A)(), Rt = pt.getTarget(), At = pt.getShownHome();
+       return null === Rt && null === At ? null : (0, Qt.jsxs)("div", {
+         className: "GreenvilleMarketWaypoints",
+         children: [null !== Rt && (0, Qt.jsx)(KR, {
+           bind: pt.markers.bindMarker(mb),
+           look: "house",
+           label: Lt(Rt.labelKey),
+           extra: ht && (0, Qt.jsx)(Qp.e, {
+             name: "hand-back-point-up",
+             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
+           }),
+           children: (0, Qt.jsx)(Qp.e, {
+             name: "flag"
+           })
+         }), null !== At && (0, Qt.jsx)(KR, {
+           bind: pt.markers.bindMarker(Tb),
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L607` → after: `L7467-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7467-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7467-L7470) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L607)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       let {
+         controller: pt
+       } = tt;
+       (0, qt.i)(Nb, null);
```

#### 33. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L609-L612` → after: `L7472-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7472-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7472-L7496) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L609-L612)

```diff
-         userContext: je
-       } = (0, Ke.c)(), Me = (ee, je) => {
-         Qe(), (0, ae.d)(ee, je, {
-           newPlayerDeal: !0
+         t: ht
+       } = (0, Wt.A)(), Lt = pt ? pt.getWeather() : "clear";
+       if ("clear" === Lt) return null;
+       const {
+         modifier: Rt,
+         icon: At,
+         nameKey: bt,
+         perkKey: Ut,
+         perk: Gt
+       } = cb[Lt], et = ht(Ut, {
+         percent: Math.round(100 * Math.abs(Vb[Lt][Gt] - 1))
+       });
+       return (0, Qt.jsx)(ft.i, {
+         placement: "statBars",
+         children: (0, Qt.jsxs)("div", {
+           className: rt()("GreenvilleWeatherChip", Rt),
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L614-L618` → after: `L7498-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7498-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7498-L7603) · [Before (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L614-L618)

```diff
-       }, {
-         purchaseUnderWay: ne,
-         notice: re,
-         buy: oe
-       } = (0, Re.e)(Me), ie = (0, Ye.usePageBillingEligible)(je), Ae = (0, Pe.j)(), we = null === Ae ? !ie : Ae.guest && !je.isLoggedIn();
+       })
+     }
+     const ab = function(tt, pt, ht, Lt) {
+       let kt, {
+         localPlayerId: Ot
+       } = Lt;
+       const rt = new yL((tt => {
+           At.m.bm(ZL, tt)
+         })),
+         ft = new Tt((tt => {
+           At.m.bm(mt, tt)
+         }), rt.holdFor),
+         Kt = {
+           onGain: () => {
+             kt.playSound(Ot, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
+           },
+ ... (90 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L620-L630` → after: `L7605-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7605-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7605-L7667) · [Before (L620-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L620-L630)

```diff
-         purchaseUnderWay: ne,
-         notice: re,
-         needsLogin: we,
-         buyPack: function(Qe, ae) {
-           (0, Ne.D)("new_player_deal.buy", (0, me.b)(Qe.arm, ee, ae.pack.packageId)), null === Ae ? oe(function(ee) {
-             return {
-               sku: ee.pack.packageId,
-               tier: ee.tier,
-               amount: ee.pack.gems,
-               bonusPercent: 0,
-               package: ee.package
+         onCreate: tt => {
+           kt = tt, Dt.start(tt), Ct = new oR(Yt), jt = new mR(tt, Yt), Xt = ht ? null : new xb(tt, Ot, (tt => {
+             At.m.bm(Nb, tt)
+           })), lt = new Kb(new et.b(qR, "greenvilleGame:marketDistance"), (tt => {
+             At.m.bm(kb, tt)
+           }), (pt => {
+             tt.sendMessageToServer("greenvilleTutorialAction", pt)
+           }), rt.celebrate, Dt), ut = (0, Gt.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Ab, {
+             controller: Bt,
+             nav: Dt
+           }), (0, Rt.createElement)(Et, {
+             controller: ft
+           }), (0, Rt.createElement)(HL, {
+             controller: rt
+           }), (0, Rt.createElement)(rR, {
+             market: Yt,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L632-L654` → after: `L7669-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7669-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7669-L7690) · [Before (L632-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L632-L654)

```diff
-           }(ae), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((ee => {
-             ! function(ee, Qe, je) {
-               const Me = (0, Ne.c)(Qe);
-               switch (ee.kind) {
-                 case "completed":
-                   ve(Me, je);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   ce.followForPage(ee.intentId, (() => {
-                     fe.premiumCurrencyWalletStore.refresh(), ve(Me, je)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (7 more removed lines; see GitHub link above)
+           }), Pt = (0, Gt.F)(Mt.open), gt = (0, Ut.x)({
+             id: "greenvilleMap",
+             labelKey: "greenvilleGame:map",
+             icon: {
+               kind: "item",
+               name: "Compass"
+             },
+             panel: !0,
+             onClick: Mt.open
+           })
+         },
+         onClose: () => {
+           var tt;
+           ut(), Pt(), gt(), Dt.dispose(), rt.dispose(), ft.dispose(), ot.dropPresses(), It.dropPresses(), Qt.dropPresses(), Ct.waypoints.dispose(), jt.dispose(), st.dropPresses(), dt.dropPresses(), lt.dispose(), Wt.dropPresses(), null === (tt = Xt) || void 0 === tt || tt.dispose( … [truncated]
+         },
+         onAfterRender: (tt, pt) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L659` → after: `L7695-L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7695-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7695-L7893) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L659)

```diff
-   37206: () => {}
+   43968: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt
+     });
+     var Lt = ht(97);
+     class Rt {
+       constructor(tt, pt) {
+         this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.d … [truncated]
+         const {
+           half: ht,
+           low: Rt,
+           high: At
+         } = pt.box;
+         this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
+       }
+       onAfterRender(tt) {
+ ... (183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/254.js#L4)

```diff
-   37218: (ee, Qe, je) => {
+   39763: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/254.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/254.js#L6)

```diff
-       c: () => le
+       b: () => Bt,
+       e: () => Dt,
+       h: () => Ct,
+       k: () => Mt
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L8` → after: `L11-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L11-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/254.js#L11-L596) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/254.js#L8)

```diff
-     const le = 10
+     var Lt = ht(39749),
+       Rt = ht(5860),
+       At = ht(39771),
+       bt = ht(5873);
+     const Ut = new(ht(39773).d)(new URL(ht.p + ht.u(43), ht.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Gt = ht(1166),
+       et = ht(97);
+     const kt = 3e4,
+       mt = 1e4;
+     let Tt = null,
+       Ot = !1,
+       rt = 0;
+     const ft = new Map;
+ ... (570 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [254, 255];
+ export const ids = [255];
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L4-L29) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   39883: (ee, Qe, je) => {
+   40461: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At
+     });
+     var Lt = ht(64),
+       Rt = ht(5143);
+ 
+     function At(tt, pt, ht) {
+       const At = (0, Lt.useRef)(null),
+         {
+           width: bt,
+           height: Ut
+         } = (0, Rt.e)(tt);
+       (0, Lt.useEffect)((() => {
+         const ht = pt(tt.current);
+         return At.current = ht, () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L10-L39` → after: `L35-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L35-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L35-L120) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L10-L39)

```diff
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(4056),
-       Re = je(39888),
-       ne = je(39906),
-       Ye = je(1412),
-       re = je(39885),
-       oe = je(39898),
-       Ke = je(1515);
- 
-     function ie(ee) {
-       let {
-         achievementKey: Qe,
-         unlockedAt: je
-       } = ee;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     var Lt = ht(40442),
+       Rt = ht(40437);
+ 
+     function At(tt, pt) {
+       let [ht, Lt, Rt] = tt;
+       return [0, .5, 1].map((tt => ({
+         timeFraction: tt,
+         rotation: {
+           LL: "catmull-rom-spline",
+           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
+         }
+       })))
+     }
+ 
+     function bt(tt, pt, ht) {
+       return {
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L44-L154` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L125-L134) · [Before (L44-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L44-L154)

```diff
-       let {
-         unlock: je,
-         onPick: le
-       } = ee;
-       const {
-         t: Me
-       } = (0, Ye.F)(), ae = null === je.achKey ? null : Re.d.getDefinition(je.achKey);
-       if (null !== je.achKey && !ae) return null;
-       const ne = null !== je.achKey ? (0, Ke.jsx)(ie, {
-         achievementKey: je.achKey,
-         unlockedAt: je.achUnlockedAt
-       }) : (0, Ke.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Me("achievements:secretTitle"),
-         children: (0, Ke.jsx)(we, {
-           scope: je.achScope
- ... (95 more removed lines; see GitHub link above)
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+   37503: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => et
+     });
+     var Lt = ht(1901),
+       Rt = ht(37510);
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L159` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L324-L325) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L159)

```diff
-         view: je
+         players: pt,
+         className: ht
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L161-L183` → after: `L327-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L327-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L327-L364) · [Before (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L161-L183)

```diff
-       const {
-         t: Ye,
-         selectedLanguage: re
-       } = (0, Me.F)();
-       if (!le.c && 0 === je.achShowcase.length) return null;
-       const Ke = (0, le.h)(null !== (Qe = je.achXp) && void 0 !== Qe ? Qe : 0);
-       return (0, oe.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [le.c && (0, oe.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, ne.S)(Ye, re.code, Ke),
-           style: {
-             color: (0, le.f)(Ke.level)
-           },
-           children: [(0, oe.jsx)(ae.e, {
-             name: "trophy"
- ... (7 more removed lines; see GitHub link above)
+       const Rt = (0, Lt.useRef)(null),
+         kt = (0, Lt.useMemo)((() => pt.map((tt => {
+           let {
+             cosmetics: pt,
+             size: ht,
+             heldGun: Lt
+           } = tt;
+           return {
+             cosmetics: pt,
+             size: ht,
+             bC: Lt.name,
+             animation: Lt.aimed ? Ut.d : Ut.h
+           }
+         }))), [pt]),
+         mt = function(tt) {
+           const [pt, ht] = (0, Lt.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L185-L245` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/255.js#L366) · [Before (L185-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/255.js#L185-L245)

```diff
-     }
-   },
-   39916: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ie,
-       f: () => Ye,
-       g: () => Ke,
-       h: () => re,
-       k: () => Re,
-       l: () => ne
-     });
-     var le = je(39888),
-       Me = je(4058),
-       ae = je(4056);
- 
-     function Re(ee) {
- ... (45 more removed lines; see GitHub link above)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [254, 256];
+ export const ids = [256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L4-L7)

```diff
-   45436: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Ae,
-       h: () => Ke
+   57702: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       MobPreview: () => mt
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L9-L10)

```diff
-     je(45444);
-     var le = je(1315),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L12-L66` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L11-L14) · [Before (L12-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L12-L66)

```diff
-       ae = je(1412),
-       Re = je(39885),
-       ne = je(45424),
-       Ye = je(39898),
-       re = je(45452),
-       oe = je(1515);
- 
-     function Ke() {
-       const {
-         t: ee
-       } = (0, ae.F)();
-       return (0, oe.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ee("achievements:unverifiedHint"),
-         children: ee("achievements:unverified")
-       })
- ... (39 more removed lines; see GitHub link above)
+       bt = ht(40461),
+       Ut = ht(37499),
+       Gt = ht(40430),
+       et = ht(1504);
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L69-L83` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L17) · [Before (L69-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L69-L83)

```diff
-       let {
-         snapshot: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, ae.F)();
-       return 0 === (0, re.f)(Qe).length ? null : (0, oe.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, oe.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: je("achievements:creatorGames")
-         }), (0, oe.jsx)(ie, {
-           snapshot: Qe
-         })]
-       })
+       return Ut.j.openMob(tt)
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L85-L86` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L19) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L85-L86)

```diff
- 
-     function we(ee) {
+     const mt = (0, Lt.memo)((function(tt) {
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L88` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L21-L24) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L88)

```diff
-         view: Qe
+         mobType: pt,
+         variation: ht = null,
+         animation: Rt = Gt.j,
+         className: Ut
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L90-L122` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L26-L34) · [Before (L90-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L90-L122)

```diff
-       const {
-         t: je,
-         selectedLanguage: le
-       } = (0, ae.F)(), re = null === Qe.unlockedAt;
-       return (0, oe.jsxs)("div", {
-         className: Me()("AchievementRow", {
-           Locked: re
-         }),
-         children: [(0, oe.jsx)(Re.d, {
-           className: "AchievementRowIcon",
-           scope: Qe.scope,
-           id: Qe.id,
-           locked: re
-         }), (0, oe.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, oe.jsx)("span", {
- ... (17 more removed lines; see GitHub link above)
+       const mt = (0, Lt.useRef)(null),
+         Tt = (0, Lt.useMemo)((() => ({
+           mobType: pt,
+           variation: ht,
+           animation: Rt
+         })), [pt, ht, Rt]);
+       return (0, bt.d)(mt, kt, Tt), (0, et.jsx)("div", {
+         className: At()("MobPreview", Ut),
+         ref: mt
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L124` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L36) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L124)

```diff
-     }
+     }))
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L126` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L38) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L126)

```diff
-   45399: (ee, Qe, je) => {
+   40461: (tt, pt, ht) => {
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L131-L138` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L42-L43) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L131-L138)

```diff
-     var le = je(4058),
-       Me = je(1412),
-       ae = je(39898),
-       Re = je(1515);
- 
-     function ne(ee) {
-       return `AchievementDifficulty-${ee}`
-     }
+     var Lt = ht(64),
+       Rt = ht(5143);
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L140-L160` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L45-L60) · [Before (L140-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L140-L160)

```diff
-     function Ye(ee) {
-       let {
-         difficulty: Qe,
-         labelShown: je = !0
-       } = ee;
-       const {
-         t: Ye
-       } = (0, Me.F)(), re = le.g.indexOf(Qe) + 1;
-       return (0, Re.jsxs)("span", {
-         className: `AchievementDifficultyPips ${ne(Qe)}`,
-         children: [(0, Re.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: le.g.map(((ee, Qe) => (0, Re.jsx)("span", {
-             className: Qe < re ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ee)))
- ... (5 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       const At = (0, Lt.useRef)(null),
+         {
+           width: bt,
+           height: Ut
+         } = (0, Rt.e)(tt);
+       (0, Lt.useEffect)((() => {
+         const ht = pt(tt.current);
+         return At.current = ht, () => {
+           ht.close(), At.current = null
+         }
+       }), [tt, pt]), (0, Lt.useEffect)((() => {
+         bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
+       }), [bt, Ut]), (0, Lt.useEffect)((() => {
+         At.current.show(ht)
+       }), [ht])
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L163` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L63) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L163)

```diff
-   39885: (ee, Qe, je) => {
+   40430: (tt, pt, ht) => {
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L165` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L65-L67) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L165)

```diff
-       d: () => Pe
+       d: () => Tt,
+       h: () => mt,
+       j: () => Gt
```

#### 15. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L167-L178` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L69-L70) · [Before (L167-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L167-L178)

```diff
-     var le = je(69),
-       Me = je(1315),
-       ae = je.n(Me),
-       Re = je(39888),
-       ne = je(4056),
-       Ye = je(4058);
-     const re = new Map([
-       [Ye.cb, () => je.e(351).then((() => je(54910))).then((ee => ee.default))]
-     ]);
-     var oe = je(1676),
-       Ke = je(1515);
-     const ie = new Map;
+     var Lt = ht(40442),
+       Rt = ht(40437);
```

#### 16. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L180-L197` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L72-L78) · [Before (L180-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L180-L197)

```diff
-     function Ae(ee) {
-       var Qe;
-       const [je, Me] = (0, le.useState)(null);
-       return (0, le.useEffect)((() => {
-         if (null === ee || ie.has(ee) || ! function(ee) {
-             return re.has(ee)
-           }(ee)) return;
-         let Qe = !0;
-         return async function(ee) {
-           const Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re).get(ee);
-           return Qe ? Qe().catch((Qe => (console.error(`Failed to load achievement art for ${ee}`, Qe), null))) : null
-         }(ee).then((je => {
-           null !== je && (ie.set(ee, je), Qe && Me({
-             scope: ee,
-             art: je
-           }))
- ... (2 more removed lines; see GitHub link above)
+     function At(tt, pt) {
+       let [ht, Lt, Rt] = tt;
+       return [0, .5, 1].map((tt => ({
+         timeFraction: tt,
+         rotation: {
+           LL: "catmull-rom-spline",
+           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
```

#### 17. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L199` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L80) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L199)

```diff
-       }), [ee]), null === ee ? null : (null === je || void 0 === je ? void 0 : je.scope) === ee ? je.art : null !== (Qe = ie.get(ee)) && void 0 !== Qe ? Qe : null
+       })))
```

#### 18. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L204-L257` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L83-L110) · [Before (L204-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L204-L257)

```diff
-     function Ne(ee) {
-       let {
-         src: Qe,
-         silhouette: je
-       } = ee;
-       const [Me] = (0, le.useState)((() => fe++)), [ae, Re] = (0, le.useState)(!1);
-       if (ae) return null;
-       const ne = `AchievementArtOutline${Me}${je?"Silhouette":""}`;
-       return (0, Ke.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Ke.jsxs)("filter", {
-           id: ne,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Ke.jsx)("feComponentTransfer", {
-             in: je ? "SourceAlpha" : "SourceGraphic",
- ... (38 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht) {
+       return {
+         Sh: 3200,
+         loop: !0,
+         tL: {
+           Root: {
+             timeline: [0, .5, 1].map((tt => ({
+               timeFraction: tt,
+               position: {
+                 LL: "catmull-rom-spline",
+                 point: [0, .5 === tt ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((tt => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L259-L260` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L112-L113) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L259-L260)

```diff
-         })]
-       })
+         }
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L262-L298` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L115-L120) · [Before (L262-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L262-L298)

```diff
-     const Pe = (0, le.memo)((function(ee) {
-       let {
-         scope: Qe,
-         id: je,
-         locked: le,
-         hidden: Me = !1,
-         lockBadge: Ye = !0,
-         className: re
-       } = ee;
-       const ie = Ae(Me ? null : Qe),
-         we = ie && Object.hasOwn(ie, je) ? ie[je] : null,
-         fe = Me ? null : function(ee, Qe) {
-           var je, le;
-           return null !== (je = null === (le = Re.d.getDefinition((0, ne.g)(ee, Qe))) || void 0 === le ? void 0 : le.category) && void 0 !== je ? je : null
-         }(Qe, je);
-       return (0, Ke.jsxs)("span", {
- ... (21 more removed lines; see GitHub link above)
+     const Ut = bt([0, 0, 0], [0, 0, 0], .07),
+       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
+       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
```

#### 21. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L300` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L122) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L300)

```diff
-   45424: (ee, Qe, je) => {
+   37510: (tt, pt, ht) => {
```

#### 22. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L302` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L124) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L302)

```diff
-       b: () => ne
+       e: () => At
```

#### 23. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L304-L344` → after: `L126-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L126-L144) · [Before (L304-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L304-L344)

```diff
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(1412),
-       Re = je(1515);
- 
-     function ne(ee) {
-       let {
-         value: Qe,
-         target: je,
-         compact: le = !1
-       } = ee;
-       const {
-         t: ne,
-         selectedLanguage: Ye
-       } = (0, ae.F)(), re = ne("achievements:progress", {
-         value: Qe.toLocaleString(Ye.code),
- ... (25 more removed lines; see GitHub link above)
+     const Lt = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Rt = {
+         ...Lt,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       At = {
+         player: Lt,
+         store: Rt,
+         showcase: {
+           ...Rt,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L346-L348` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L146-L149) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L346-L348)

```diff
-   56919: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       default: () => ye
+   37503: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => et
```

#### 25. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L350-L355` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L151-L152) · [Before (L350-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L350-L355)

```diff
-     var le = je(69),
-       Me = je(439),
-       ae = je(20),
-       Re = je(45334),
-       ne = je(1987),
-       Ye = je(45339);
+     var Lt = ht(1901),
+       Rt = ht(37510);
```

#### 26. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L358-L366` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L155-L158) · [Before (L358-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L358-L366)

```diff
-       switch (ee.kind) {
-         case "unlock":
-           return [ee.event.key];
-         case "moreUnlocks":
-           return ee.events.map((ee => ee.key));
-         case "backfill":
-           return ee.backfill.keys;
-         case "claimed":
-           return ee.claimed.keys
+       var pt;
+       return {
+         ...Rt.e.store,
+         yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
```

#### 27. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L371-L377` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L163-L165) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L371-L377)

```diff
-       return "moreUnlocks" === ee.kind && "moreUnlocks" === Qe.kind ? {
-         kind: "moreUnlocks",
-         events: [...ee.events, ...Qe.events]
-       } : "claimed" === ee.kind && "claimed" === Qe.kind ? {
-         kind: "claimed",
-         claimed: (0, Ye.g)(ee.claimed, Qe.claimed)
-       } : null
+       tt instanceof Promise ? tt.then(pt).catch((tt => {
+         console.error("Couldn't open the preview", tt)
+       })) : pt(tt)
```

#### 28. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L379-L421` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L167-L171) · [Before (L379-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L379-L421)

```diff
-     var Ke = je(1997),
-       ie = (je(39875), je(1315)),
-       Ae = je.n(ie),
-       we = je(151),
-       fe = je(4056),
-       Ne = je(39888),
-       Pe = je(4058),
-       me = je(1412),
-       pe = je(2748),
-       ce = je(2757),
-       ve = je(45373),
-       Se = je(45471),
-       he = je(45436),
-       Ge = je(39885),
-       Fe = je(45399),
-       ge = je(39898),
- ... (27 more removed lines; see GitHub link above)
+     class Ut {
+       constructor(tt) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
+           this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L423-L464` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L173-L175) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L423-L464)

```diff
-       const ae = (0, fe.j)(ee),
-         Re = Ne.d.getDefinition(ee);
-       return ae && Re ? {
-         key: ee,
-         scope: ae.scope,
-         id: ae.name,
-         title: Re.title,
-         description: Re.description,
-         difficulty: (0, Pe.L)(Re),
-         claimXp: (0, Pe._)(Re),
-         reward: Ne.d.getReward(ee),
-         creatorGameName: null,
-         companion: le
-       } : (console.warn(`No achievement ${ee} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       show(tt) {
+         var pt;
+         this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
```

#### 30. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L466-L508` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L177-L182) · [Before (L466-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L466-L508)

```diff
-       const ne = function(ee, Qe, je, le) {
-           const Me = je.filter((ee => le.unclaimed.includes(ee.key)));
-           let ae = 0;
-           for (const Ye of Me) ae += Ye.claimXp;
-           const Re = ee => le.rewardScopes.includes(ee.scope),
-             [ne] = Me;
-           if (1 === Me.length && ne.reward && !Re(ne)) return (0, ge.O)(ee, Qe, ae, [ne.reward], ne.scope);
-           const re = (0, Ye.i)(Me.map((ee => Re(ee) ? ee.reward : null)));
-           return (0, ge.O)(ee, Qe, ae, re, null)
-         }(ee, Qe, le, Me),
-         re = ae && null !== ne ? ee("achievements:toastToClaim", {
-           what: ne
-         }) : ne;
-       if ("backfill" === je.kind) return {
-         name: (0, ge.K)(ee, Qe, je.backfill.scope, je.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       resize(tt, pt) {
+         var ht;
+         this.size = {
+           width: tt,
+           height: pt
+         }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
```

#### 31. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L510-L516` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L184-L186) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L510-L516)

```diff
-       return {
-         name: ee("achievements:toastMoreUnlocked", {
-           count: Re
-         }),
-         happened: null,
-         gains: re,
-         description: null
+       close() {
+         var tt;
+         this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
```

#### 32. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L519-L606` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L189) · [Before (L519-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L519-L606)

```diff
- 
-     function qe(ee, Qe) {
-       return "claimed" !== ee.kind && re(ee).some((ee => Qe.claimable.includes(ee)))
-     }
- 
-     function Je(ee) {
-       const Qe = function(ee, Qe) {
-         const je = re(ee).flatMap((ee => {
-           var je;
-           return Qe.claimable.includes(ee) && null !== (je = ze(ee, Qe)) && void 0 !== je ? je : []
-         }));
-         return je.length > 0 ? Le(je).key : null
-       }(ee, Re.achievementClientState.getSnapshot());
-       null !== Qe && (0, Se.k)(Qe), ae.d.set({
-         openEverythingMenuName: Me.A
-       })
- ... (72 more removed lines; see GitHub link above)
+     class Gt {
```

#### 33. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L608` → after: `L191-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L191-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L191-L198) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L608)

```diff
-         this.options = ee, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
+           if (this.closed) tt.close();
+           else {
+             this.opened = tt, null !== this.size && tt.resize(...this.size);
+             for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
+             null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
+           }
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L610-L625` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L200-L201) · [Before (L610-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L610-L625)

```diff
-       attach(ee) {
-         const Qe = [ee.onUnlock((ee => {
-           this.push(ee)
-         })), ee.onBackfill((ee => {
-           this.pushBackfill(ee)
-         })), ee.onClaimed((ee => {
-           this.pushClaimed(ee)
-         })), ee.subscribe((() => {
-           !0 === ee.getSnapshot().hidden && this.clear()
-         })), ne.h.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const ee of Qe) ee();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 35. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L627-L628` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L203-L205) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L627-L628)

```diff
-       setHeld(ee) {
-         this.isHeld = ee, this.feed()
+       isReady() {
+         var tt, pt;
+         return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
```

#### 36. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L630-L631` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L207-L209) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L630-L631)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((ee => "claimed" === ee.kind)), ne.h.hideAchievements((ee => "claimed" !== ee.kind))
+       setCosmetic(tt, pt) {
+         var ht;
+         this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
```

#### 37. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L633-L636` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L211-L213) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L633-L636)

```diff
-       push(ee) {
-         this.pending.push(ee), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
```

#### 38. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L638-L642` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L215-L217) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L638-L642)

```diff
-       pushBackfill(ee) {
-         !this.options.isAchievementsMenuOpen() && ee.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: ee
-         })
+       playEmote(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
```

#### 39. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L644-L648` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L219-L221) · [Before (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L644-L648)

```diff
-       pushClaimed(ee) {
-         ee.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: ee
-         })
+       setArmour(tt) {
+         var pt;
+         this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
```

#### 40. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L650-L651` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L223-L225) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L650-L651)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], ne.h.hideAchievements((() => !0))
+       setParked(tt) {
+         var pt;
+         this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
```

#### 41. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L653-L669` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L227-L229) · [Before (L653-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L653-L669)

```diff
-       flush() {
-         const ee = this.pending.filter((ee => {
-           var Qe, je, le;
-           return this.options.isAnnounceable(ee.key) && (null === (Qe = null === (je = (le = this.options).announcesUnlock) || void 0 === je ? void 0 : je.call(le, ee.key)) || void 0 === Qe || Qe)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const Qe of ee) {
-             const ee = this.getCards(),
-               je = ee.filter((ee => "unlock" === ee.kind)).length < 3 && !ee.some((ee => "moreUnlocks" === ee.kind));
-             this.enqueue(je ? {
-               kind: "unlock",
-               event: Qe
-             } : {
-               kind: "moreUnlocks",
-               events: [Qe]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setStill(tt) {
+         var pt;
+         this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
```

#### 42. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L671-L672` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L231-L233) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L671-L672)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       setOrbit(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
```

#### 43. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L674-L675` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L235-L237) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L674-L675)

```diff
-       getShownCards() {
-         return ne.h.getToasts().flatMap((ee => "achievement" === ee.kind ? [ee.card] : []))
+       resetCamera() {
+         var tt;
+         null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
```

#### 44. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L677-L682` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L239-L241) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L677-L682)

```diff
-       enqueue(ee) {
-         for (const [Qe, je] of this.waiting.entries()) {
-           const le = oe(je, ee);
-           if (le) return void(this.waiting[Qe] = le)
-         }
-         this.waiting.push(ee), this.feed()
+       async untilDrawn(tt) {
+         var pt;
+         await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
```

#### 45. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L684-L687` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L243-L245) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L684-L687)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       resize() {
+         for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
```

#### 46. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L689-L697` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L247-L249) · [Before (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L689-L697)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((ee => !ne.h.joinAchievement((Qe => oe(Qe, ee))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && ne.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [ee, ...Qe] = this.waiting;
-             this.waiting = Qe, ne.h.showAchievement("moreUnlocks" === ee.kind && 1 === ee.events.length ? {
-               kind: "unlock",
-               event: ee.events[0]
-             } : ee)
-           }
+       close() {
+         var tt;
+         this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
```

#### 47. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L753-L755` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L253-L257) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L753-L755)

```diff
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ee, this.now = Qe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.host = null, this.makeDefault = null
+       }
+       setHost(tt) {
+         this.host = tt
```

#### 48. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L757-L758` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L259-L260) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L757-L758)

```diff
-       get() {
-         return this.rarities
+       setDefaultHost(tt) {
+         this.makeDefault = tt
```

#### 49. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L760-L762` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L262-L265) · [Before (L760-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L760-L762)

```diff
-       subscribe(ee) {
-         return this.listeners.add(ee), () => {
-           this.listeners.delete(ee)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 50. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L765-L773` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L269-L270) · [Before (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L765-L773)

```diff
-       load() {
-         const ee = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ee - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ee, this.fetchRarities().then((ee => {
-           this.mocked || this.set(ae(ee))
-         }), (ee => {
-           console.error("Failed to load achievement rarities", ee)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(tt) {
+         return new Ut(this.current().openMob(tt))
```

#### 51. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L775-L776` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L272-L273) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L775-L776)

```diff
-       setMock(ee) {
-         this.mocked = !0, this.set(ae(ee))
+       openPet(tt) {
+         return new Ut(this.current().openPet(tt))
```

#### 52. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L778-L780` → after: `L275-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L275-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L275-L285) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L778-L780)

```diff
-       set(ee) {
-         this.rarities = ee;
-         for (const Qe of this.listeners) Qe()
+       openMobLineup(tt) {
+         return new Ut(this.current().openMobLineup(tt))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(tt, pt) {
+         return new Gt(this.current().openCharacter(tt, pt))
```

#### 53. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L979-L983` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L289) · [Before (L979-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L979-L983)

```diff
-   39875: (ee, Qe, je) => {
-     const le = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, je(1412).c)(le)
-   },
-   45471: (ee, Qe, je) => {
+   37499: (tt, pt, ht) => {
```

#### 54. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L985` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L291) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L985)

```diff
-       c: () => ne,
+       e: () => Lt.c,
```

#### 55. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L987` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L293) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L987)

```diff
-       k: () => ae
+       j: () => Lt.g
```

#### 56. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L989-L995` → after: `L295-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L295-L298) · [Before (L989-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L989-L995)

```diff
-     const le = 5e3;
-     let Me = null;
- 
-     function ae(ee) {
-       Me = {
-         key: ee,
-         atMs: performance.now()
+     var Lt = ht(37503);
+     class Rt {
+       constructor(tt) {
+         this.load = tt, this.loaded = null, this.loading = null
```

#### 57. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L997-L1018` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L300-L303) · [Before (L997-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L997-L1018)

```diff
-     }
- 
-     function Re() {
-       return Me && performance.now() - Me.atMs < le ? Me.key : null
-     }
- 
-     function ne() {
-       Me = null
-     }
-   },
-   45452: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Re,
-       f: () => ae
-     });
-     var le = je(4056);
- ... (6 more removed lines; see GitHub link above)
+       run(tt) {
+         return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
+           throw this.loading = null, tt
+         })), this.loading.then(tt))
```

#### 58. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1022-L1055` → after: `L306-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L306-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L306-L320) · [Before (L1022-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L1022-L1055)

```diff
- 
-     function ae(ee) {
-       const {
-         creatorSet: Qe
-       } = ee, je = [];
-       if (Qe) {
-         const {
-           scope: ae,
-           name: Re
-         } = Qe.game, ne = Qe.achievements.map((Qe => {
-           const je = (0, le.g)(ae, Qe.id),
-             Me = Object.hasOwn(ee.unlocks, je) ? ee.unlocks[je] : null,
-             Re = Object.hasOwn(ee.counters, je) ? ee.counters[je] : 0;
-           return {
-             key: je,
-             scope: ae,
- ... (18 more removed lines; see GitHub link above)
+     class At {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), h … [truncated]
+       }
+       openMob(tt) {
+         return this.mobScene.run((pt => pt.openMobPreview(tt)))
+       }
+       openPet(tt) {
+         return this.mobScene.run((pt => pt.openPetPreview(tt)))
+       }
+       openMobLineup(tt) {
+         return this.mobScene.run((pt => pt.openMobLineupPreview(tt)))
+       }
+       openCharacter(tt, pt) {
+         return this.characterScene.run((ht => ht.openCharacterPreview(tt, pt)))
```

#### 59. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1068-L1075` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L324-L325) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L1068-L1075)

```diff
-     function Re(ee, Qe) {
-       const je = (0, le.j)(Qe);
-       if (!je || !(0, le.i)(je.scope)) return null;
-       const [Me] = ae(ee), Re = null !== Me && void 0 !== Me && Me.current && Me.scope === je.scope ? Me.achievements.find((ee => ee.key === Qe)) : void 0;
-       return Re ? {
-         ...Re,
-         gameName: Me.name
-       } : null
+     function bt(tt) {
+       return Lt.g.openMobLineup(tt)
```

#### 60. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1077-L1084` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/256.js#L327-L328) · [Before (L1077-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/256.js#L1077-L1084)

```diff
-   },
-   37218: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => le
-     });
-     const le = 10
-   },
-   45444: () => {}
+     Lt.g.setDefaultHost((() => new At))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [254, 257];
+ export const ids = [257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   54904: (ee, Qe, je) => {
+   40297: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       GameAchievementsPanel: () => ze,
-       default: () => Be
+       GiftOpening: () => Up
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L9-L11)

```diff
-     je(39875);
-     var le = je(69),
-       Me = je(1315),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L13-L28` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L11-L27) · [Before (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L13-L28)

```diff
-       Re = je(1288),
-       ne = je(39888),
-       Ye = je(45356),
-       re = je(1412),
-       oe = je(45343),
-       Ke = je(1768),
-       ie = je(1676),
-       Ae = je(45373),
-       we = je(45424),
-       fe = (je(45444), je(4058)),
-       Ne = je(39885),
-       Pe = je(45399),
-       me = je(45411),
-       pe = je(45431),
-       ce = je(39898),
-       ve = je(1515);
+       bt = ht(1418),
+       Ut = ht(22),
+       Gt = ht(1797),
+       et = ht(37510),
+       kt = ht(6434),
+       mt = ht(1762),
+       Tt = ht(1679),
+       Ot = ht(3907),
+       rt = ht(4448),
+       ft = ht(3896),
+       Kt = ht(1345),
+       it = ht(5507),
+       qt = ht(1504);
+     const ot = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L32-L33` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L31-L36) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L32-L33)

```diff
-         view: Qe,
-         className: je
+         wrap: pt,
+         className: ht,
+         rootRef: Lt,
+         bodyRef: Rt,
+         lidRef: bt,
+         seamRef: Ut
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L37-L41` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L116-L119) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L37-L41)

```diff
-       } = (0, re.F)(), Me = (0, ce.r)(le, Qe);
-       return null !== Me && (0, ve.jsx)("span", {
-         className: ae()("AchievementProgressNote", je),
-         title: le("achievements:progressLimitDetail"),
-         children: Me
+       } = (0, bt.A)(), Rt = (0, Yt.g)(null !== (pt = tt.message) && void 0 !== pt ? pt : "");
+       return null === Rt ? null : Lt(Rt.key, {
+         name: tt.recipientName,
+         tier: null !== (ht = tt.tierLabel) && void 0 !== ht ? ht : ""
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L48-L49` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L125-L126) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L48-L49)

```diff
-         view: Qe,
-         context: je
+         gift: pt,
+         shown: ht
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L52-L56` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L129-L130) · [Before (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L52-L56)

```diff
-         t: le,
-         selectedLanguage: Me
-       } = (0, re.F)(), Re = null === Qe.unlockedAt, ne = (0, ce.k)(le, Qe), Ye = Re || Qe.toClaim ? (0, ce.R)(le, Me.code, Qe.xp) : null, oe = je.rarities.get(Qe.key), Ke = (0, me.f)(le, Me.code, Qe, Date.now()), Ae = null === je.claims && Qe.scope !== fe.cb ? le("achievements:cl … [truncated]
-         game: (0, ce.v)(le, Qe.scope)
-       }) : le("achievements:toClaimTag");
+         t: Lt
+       } = (0, bt.A)(), Rt = Mt(pt);
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L58-L59` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L132-L133) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L58-L59)

```diff
-         className: ae()("AchievementRow", (0, Pe.d)(Qe.difficulty), {
-           Locked: Re
+         className: At()("GiftOpeningCard", {
+           GiftOpeningCardShown: ht
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L61-L113` → after: `L135-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L135-L143) · [Before (L61-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L61-L113)

```diff
-         children: [(0, ve.jsx)(Ne.d, {
-           className: "AchievementRowIcon",
-           scope: Qe.scope,
-           id: Qe.id,
-           locked: Re,
-           hidden: Qe.hidden
-         }), (0, ve.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, ve.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, ve.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, ce.G)(le, Qe), Qe.tier && (0, ve.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, ce.y)(le, Qe.tier),
-                 children: `${(0,he.t)(Qe.tier.index)}/${(0,he.t)(Qe.tier.count)}`
- ... (37 more removed lines; see GitHub link above)
+         children: [(0, qt.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Dt(Lt, pt.items)
+         }), null !== Rt && (0, qt.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: Rt
+         }), (0, qt.jsx)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: pt.senderName
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L120` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L150-L165) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L120)

```diff
-         secrets: Qe
+         gift: pt
+       } = tt;
+       const ht = Mt(pt);
+       return null === ht ? null : (0, qt.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${ht}"`
+       })
+     }
+ 
+     function lt(tt) {
+       let {
+         gift: pt,
+         preview: ht,
+         analyticsValue: Lt,
+         onReplay: Rt,
+         onClose: At
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L123-L125` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L168-L171) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L123-L125)

```diff
-         t: je,
-         selectedLanguage: le
-       } = (0, re.F)();
+         t: et
+       } = (0, bt.A)(), {
+         gameState: kt
+       } = (0, Ut.l)(["gameState"]), Ot = !ht && pt.items.cosmeticPacks.length > 0 && !(0, Ut.d)(kt);
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L127-L152` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L173-L197) · [Before (L127-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L127-L152)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, ve.jsx)(Ne.d, {
-           className: "AchievementRowIcon",
-           scope: Qe[0].scope,
-           id: Qe[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, ve.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, ve.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === Qe.length ? je("achievements:secretCountOne") : je("achievements:secretCountMany", {
-               count: Qe.length.toLocaleString(le.code)
-             })
-           }), (0, he.k)(Qe).map((ee => {
-             let [Qe, Me] = ee;
- ... (10 more removed lines; see GitHub link above)
+         className: "GiftOpeningButtons",
+         children: [ht && (0, qt.jsxs)(mt.e, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: Rt,
+           children: [(0, qt.jsx)(Tt.e, {
+             name: "rotate-right"
+           }), " ", et("giftOpening:replay")]
+         }), Ot && (0, qt.jsx)(mt.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, Gt.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L156-L157` → after: `L201-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L201-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L201-L598) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L156-L157)

```diff
-     var ge = je(39909);
-     const te = 6;
+     var Xt = ht(40304);
+     const st = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       dt = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       Wt = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (382 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L160-L177` → after: `L601-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L601-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L601-L626) · [Before (L160-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L160-L177)

```diff
-       var Qe;
-       let {
-         gameNameWithVariation: je,
-         inEventPanel: le
-       } = ee;
-       const Me = function(ee) {
-           var Qe;
-           return null !== (Qe = ne.d.getAchievementSetsForGame((0, Re.d)(ee, !0))[0]) && void 0 !== Qe ? Qe : null
-         }(je),
-         ae = (0, ge.h)(Me && {
-           achScope: Me.scope
-         }),
-         re = "loaded" === ae.status ? ae.response : null;
-       return Me && null !== (null === re || void 0 === re ? void 0 : re.achView) && (0, Ye.j)(null !== (Qe = null === re || void 0 === re ? void 0 : re.achReleasedScopes) && void 0 !== Qe ? Qe : Ye.b.releasedSets, Me.scope) ? (0, ve.jsx)(ze, {
-         set: Me,
-         response: re,
- ... (2 more removed lines; see GitHub link above)
+       const pt = Zt[tt];
+       return {
+         ...pt,
+         burstAt: pt.chargeMs + pt.hitStopMs
+       }
+     }
+     const Nt = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function wt(tt, pt, ht) {
+       const Lt = document.createElement("canvas"),
+         Rt = Math.ceil(tt * pt);
+       Lt.width = Rt, Lt.height = Rt;
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L182-L184` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L896) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L182-L184)

```diff
-         set: Qe,
-         response: je,
-         inEventPanel: Me
+         request: pt
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L187-L213` → after: `L899-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L899-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L899-L1042) · [Before (L187-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L187-L213)

```diff
-         t: Re,
-         selectedLanguage: ne
-       } = (0, re.F)(), [fe, Ne] = (0, le.useState)(!1), Pe = (0, le.useMemo)((() => function(ee) {
-         var Qe, je, le, Me, ae, Re, ne, re;
-         return (0, oe.b)({
-           hasRecord: null !== ee,
-           releasedScopes: null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.achReleasedScopes) && void 0 !== Qe ? Qe : Ye.b.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (je = null === ee || void 0 === ee || null === (le = ee.achOwnSet) || void 0 === le ? void 0 : le.achUnlocks) && void 0 !== je ? je : {},
-           claims: null !== (Me = null === ee || void 0 === ee || null === (ae = ee.achOwnSet) || void 0 === ae ? void 0 : ae.achClaims) && void 0 !== Me ? Me : {},
-           counters: null !== (Re = null === ee || void 0 === ee || null === (ne = ee.achOwnSet) || void 0 === ne ? void 0 : ne.achCounters) && void 0 !== Re ? Re : {},
-           showcase: null !== (re = null === ee || void 0 === ee ? void 0 : ee.achView.achShowcase) && void 0 !== re ? re : [],
-           creatorGames: [],
-           creatorSet: null,
-           companions: {}
- ... (11 more removed lines; see GitHub link above)
+         t: ht
+       } = (0, bt.A)(), {
+         userContext: Rt
+       } = (0, Kt.d)(), {
+         gift: ot,
+         preview: Yt
+       } = pt, {
+         isTouchScreen: Bt
+       } = (0, Ut.l)(["isTouchScreen"]), Dt = function(tt) {
+         var pt;
+         const ht = nt.g.find((pt => pt.id === tt));
+         return null !== (pt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : "classic"
+       }(ot.wrap), Mt = (st = ot.gems) >= vt[3] ? 3 : st >= vt[2] ? 2 : 1;
+       var st;
+       const dt = `${Dt}:t${Mt}`,
+         [Wt] = (0, Lt.useState)((() => function(tt, pt) {
+ ... (128 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L215-L232` → after: `L1044-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1044-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1044-L1052) · [Before (L215-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L215-L232)

```diff
-           className: "GameAchievementsPanelCard",
-           children: [(0, ve.jsxs)("div", {
-             className: "GameAchievementsPanelHeader",
-             children: [(0, ve.jsxs)("h2", {
-               className: "GameAchievementsPanelTitle",
-               children: [(0, ve.jsx)(ie.e, {
-                 name: "trophy"
-               }), Re("achievements:tab")]
-             }), null !== je && Se.total > 0 && (0, ve.jsx)(we.b, {
-               value: Se.unlocked,
-               target: Se.total,
-               compact: !0
-             }), null === je && Se.total > 0 && (0, ve.jsx)("span", {
-               className: "GameAchievementsPanelCount",
-               children: Re("achievements:gameToEarn", {
-                 count: Se.total.toLocaleString(ne.code)
- ... (2 more removed lines; see GitHub link above)
+           className: At()("GiftOpening", `GiftOpeningTier${Mt}`, `GiftOpeningPhase_${Pt}`, {
+             GiftOpeningDrawn: xt
+           }),
+           style: Op,
+           ref: Up.shake,
+           children: [(0, qt.jsx)("div", {
+             className: "GiftOpeningBackdrop"
+           }), (0, qt.jsx)("div", {
+             className: "GiftOpeningRays"
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L234-L239` → after: `L1054-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1054-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1054-L1101) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L234-L239)

```diff
-             className: "GameAchievementsPanelList",
-             children: [(fe ? pe : pe.slice(0, te)).map((ee => (0, ve.jsx)(Ge, {
-               view: ee,
-               context: ge
-             }, ee.key))), fe && ce.length > 0 && (0, ve.jsx)(Fe, {
-               secrets: ce
+             className: "GiftOpeningStage",
+             children: [(0, qt.jsx)("div", {
+               className: "GiftOpeningBeam",
+               ref: Up.beam
+             }), (0, qt.jsxs)("div", {
+               className: "GiftOpeningCharacter",
+               ref: Up.character,
+               children: [(0, qt.jsx)(Lt.Suspense, {
+                 fallback: null,
+                 children: (0, qt.jsx)(rt.d, {
+                   ref: St,
+                   framing: "store",
+                   owner: "other",
+                   turntableFromYaw: mp ? null : et.e.store.yaw,
+                   onNoWebGl: () => {
+                     ct(!0)
+ ... (32 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L241-L242` → after: `L1103-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1103-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1103-L1129) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L241-L242)

```diff
-           }), Be && (0, ve.jsx)(Ke.$, {
-             className: "GameAchievementsPanelMore SmallTextLight",
+           }), (0, qt.jsx)("canvas", {
+             className: "GiftOpeningFx",
+             ref: Up.canvas
+           }), (0, qt.jsx)("div", {
+             className: "GiftOpeningFlash",
+             ref: Up.flash
+           }), mp && (0, qt.jsxs)("div", {
+             className: "GiftOpeningTitle",
+             children: [(0, qt.jsx)("div", {
+               className: "SmallTextBold",
+               children: ht("giftOpening:sentYou", {
+                 name: ot.senderName
+               })
+             }), (0, qt.jsx)(jt, {
+               gift: ot
+             })]
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L244` → after: `L1131-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1131-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1131-L1145) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L244)

```diff
-               Ne(!fe)
+               var tt;
+               ("wait" !== Pt || kp) && (null === (tt = Jt.current) || void 0 === tt || tt.tap())
+             }
+           }), Tp && (0, qt.jsxs)(mt.h, {
+             className: "GiftOpeningSkip",
+             onClick: ep,
+             children: [ht("giftOpening:skip"), " ", (0, qt.jsx)(Tt.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === Pt && (0, qt.jsx)(lt, {
+             gift: ot,
+             preview: Yt,
+             analyticsValue: dt,
+             onReplay: () => {
+               wt(Zt + 1)
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L246-L248` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1147) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L246-L248)

```diff
-             children: fe ? Re("achievements:showLess") : Re("achievements:showAll", {
-               count: me.length.toLocaleString(ne.code)
-             })
+             onClose: Gp
```

#### 24. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L254` → after: `L1153-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1153-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1153-L1205) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L254)

```diff
-   37218: (ee, Qe, je) => {
+   37510: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At
+     });
+     const Lt = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Rt = {
+         ...Lt,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       At = {
+ ... (37 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L258` → after: `L1209-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1209-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/257.js#L1209-L1461) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/257.js#L258)

```diff
-     const le = 10
+     var Lt = ht(40308),
+       Rt = ht(864),
+       At = ht(7199),
+       bt = ht(40312),
+       Ut = ht(40321),
+       Gt = ht(40366),
+       et = ht(40324),
+       kt = ht(441),
+       mt = ht.n(kt),
+       Tt = ht(3028),
+       Ot = ht(40363),
+       rt = ht(26),
+       ft = ht(22),
+       Kt = ht(40327),
+       it = ht(40332),
+       qt = ht(40334),
+ ... (237 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258, 654];
+ export const ids = [258];
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   56890: (ee, Qe, je) => {
+   40292: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L6)

```diff
-       CharacterCustomisationUI: () => PQ
+       default: () => Lp
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L61` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L8-L15) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L8-L61)

```diff
-     var le = je(69),
-       Me = je(3622),
-       ae = je(5629),
-       Re = je(5614),
-       ne = je(1333),
-       Ye = je(1336),
-       re = je(1315),
-       oe = je.n(re),
-       Ke = je(767),
-       ie = je(706),
-       Ae = je(693),
-       we = je(439),
-       fe = je(1412),
-       Ne = je(2913),
-       Pe = je(1902),
-       me = je(4140),
- ... (38 more removed lines; see GitHub link above)
+     var Lt = ht(64);
+     const Rt = "newPlayerDeal",
+       At = 36e5,
+       bt = [4, 12, 20, 20, 30];
+     const Ut = 12 * At;
+ 
+     function Gt(tt) {
+       return tt - Ut
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L63-L127` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L17-L20) · [Before (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L63-L127)

```diff
-     class Ie extends Je.b {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ye;
-         super("saved outfits", (async Qe => {
-           const je = ee.isFor(Qe.whamm),
-             le = new Map(ee.slots),
-             Me = await We.b.getSavedOutfits(Qe);
-           return je ? ee.overlay(Me, le) : Me
-         })), this.unsaved = ee, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt, ht) {
+       const Lt = Gt(ht);
+       return pt >= Lt && pt < ht && (null === tt.lastShownAt || tt.lastShownAt < Lt)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L129-L131` → after: `L22-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L22-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L22-L59) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L129-L131)

```diff
-     const He = new Ie;
-     var se = je(1638),
-       be = je(1515);
+ 
+     function kt(tt, pt) {
+       const {
+         arrival: ht,
+         now: Lt,
+         endsAt: Rt,
+         playedOnDevice: Ut
+       } = pt;
+       return !(Lt >= Rt || !Ut) && (!(!et(tt, Lt, Rt) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === ht && Lt - tt.lastShownAt >= (Gt = tt.shownCount, bt[Math.min(Math.max(Gt, 1), bt.length) - 1] * At));
+       var Gt
+     }
+     var mt = ht(424),
+       Tt = ht(1797),
+       Ot = ht(22),
+       rt = ht(2477),
+       ft = ht(4346),
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L135-L136` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L63-L65) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L135-L136)

```diff
-         wornOutfit: Qe,
-         onApply: je
+         shownView: pt,
+         close: ht,
+         shownAt: Rt
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L140-L156` → after: `L69-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L69-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L69-L88) · [Before (L140-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L140-L156)

```diff
-       } = (0, fe.F)(), {
-         accountId: ae,
-         data: Re
-       } = (0, Je.h)(He, !1), {
-         userContext: Ye
-       } = (0, ne.c)();
- 
-       function re(ee) {
-         var je;
-         (0, pe.b)(null !== (je = He.getState().data) && void 0 !== je ? je : [], Qe, ee) ? Ce.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): He.save(ee, Qe)
-       }
-       return (0, le.useEffect)((() => {
-         He.ensureLoaded()
-       }), []), null === Re || ae !== Ye.whamm ? null : (0, be.jsxs)("div", {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, dt.A)(), bt = (0, Xt.L)(), {
+         purchaseUnderWay: Ut,
+         notice: Gt,
+         needsLogin: et,
+         buyPack: kt
+       } = (0, Ft.c)("popup", (() => {
+         ht(!1)
+       })), mt = null === bt;
+       (0, Lt.useEffect)((() => {
+         mt && ht(!1)
+       }), [mt, ht]);
+       const Tt = null !== bt && void 0 !== bt ? bt : pt;
+       (0, Lt.useLayoutEffect)((() => {
+         Rt.current = performance.now()
+       }), [Rt]);
+       const Ot = tt => {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L158-L159` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L90-L91) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L158-L159)

```diff
-           className: "CharCustomisationGroupLabel",
-           children: Me("homePage:myOutfits")
+           className: "NewPlayerDealPopupTitle",
+           children: At("newPlayerDeal:title")
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L161-L224` → after: `L93-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L93-L125) · [Before (L161-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L161-L224)

```diff
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: Re.map(((ee, le) => {
-             const Re = (0, pe.h)(ee);
-             return (0, be.jsxs)("div", {
-               className: oe()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !Re
-               }),
-               children: [(0, be.jsxs)("div", {
-                 ...(0, Se.gb)(),
-                 role: Re ? "button" : "link",
-                 "data-pad-focusable": !0,
-                 className: oe()("CharacterPresetCard SavedOutfitCard", {
-                   SavedOutfitCardEmpty: Re,
-                   CharacterPresetCardActive: !Re && (0, pe.f)(ee, Qe)
-                 }),
-                 onClick: () => {
- ... (48 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPopupSub",
+           children: At("newPlayerDeal:samePrice")
+         }), (0, nt.jsx)(Pt.d, {
+           className: "NewPlayerDealClockBig",
+           endsAt: Tt.endsAt,
+           children: (0, nt.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: At("newPlayerDeal:limit")
+           })
+         }), (0, nt.jsx)(Pt.g, {
+           view: Tt,
+           needsLogin: et,
+           busy: Ut,
+           highlight: null,
+           lit: !0,
+           limitBelow: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L242-L247` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L132-L133) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L242-L247)

```diff
-         Ul: Qe,
-         ql: je,
-         missingRanks: le,
-         playerRanks: Me,
-         canBuy: ae,
-         closePopup: Re
+         arm: pt,
+         children: ht
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L249-L313` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L135-L137) · [Before (L249-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L249-L313)

```diff
-       const {
-         t: ne
-       } = (0, fe.F)(), Ye = (0, he.n)(Date.now()), re = Ae.i.find((ee => Me.includes(ee.rank))), oe = ne((void 0 === re ? Ye : (0, he.i)(re.id)).nameKey), {
-         title: Ke,
-         subtitle: we,
-         textOpts: Ne,
-         soldRankUnlocks: Pe
-       } = function(ee, Qe, je, le) {
-         const Me = ee.find((ee => !(0, Ae.e)(Ae.i, ee)));
-         if (void 0 === Me) return {
-           title: je.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Me) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (49 more removed lines; see GitHub link above)
+       return (0, Lt.useEffect)((() => {
+         (0, Xt.B)(!0)
+       }), []), (0, Xt.N)(pt, "popup"), ht
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L318-L320` → after: `L140-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L140-L165) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L318-L320)

```diff
-     function Ze(ee, Qe) {
-       const je = (0, Ne.m)(ee, Qe);
-       return void 0 === (null === je || void 0 === je ? void 0 : je.colourGroup) ? null : `${je.cosmeticPack}_${ee}_${je.colourGroup}`
+     function yt(tt) {
+       let pt = null;
+       const ht = {
+         current: 1 / 0
+       };
+       let Lt = () => {};
+       It.NotificationProvider.showCustomPopup({
+         body: Rt => (Lt = Rt, (0, nt.jsx)(Zt, {
+           arm: tt.arm,
+           children: (0, nt.jsx)(vt, {
+             shownView: tt,
+             close: tt => {
+               pt ??= tt, Rt()
+             },
+             shownAt: ht
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L323-L330` → after: `L172-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L172-L179) · [Before (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L323-L330)

```diff
-     function De(ee, Qe) {
-       const je = new Set,
-         le = new Set;
-       for (const Me of Object.keys(Ne.g[ee])) {
-         const ae = Ze(ee, Me);
-         null !== ae && ((0, ue.r)(ee, Me, Qe) ? le : je).add(ae)
-       }
-       return new Set([...je].filter((ee => le.has(ee))))
+     function Vt(tt) {
+       const pt = Date.now() + Ht;
+       return new Promise((ht => {
+         const Lt = () => {
+           tt() ? (0, Mt.g)() || It.NotificationProvider.hasPopup() || (0, Dt.l)() || (0, Xt.p)() || null !== Ot.b.get("openEverythingMenuName") ? Date.now() > pt ? ht(!1) : setTimeout(Lt, xt) : ht(!0) : ht(!1)
+         };
+         Lt()
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L333` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L185) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L333)

```diff
-     function eQ(ee, Qe, je) {
+     function St(tt, pt) {
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L335-L338` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L187) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L335-L338)

```diff
-       const Me = (0, Ne.m)(ee, Qe);
-       if (void 0 === (null === Me || void 0 === Me ? void 0 : Me.colourGroup)) return null;
-       const ae = null === (le = ge.d[Me.cosmeticPack].colourGroups) || void 0 === le ? void 0 : le[Me.colourGroup];
-       return !0 !== (null === ae || void 0 === ae ? void 0 : ae.showSwatchSelector) || je.has(Ze(ee, Qe)) ? null : ae
+       return (null === (ht = Et) || void 0 === ht ? void 0 : ht.accountId) === pt && Et.shownCount === tt.shownCount
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L341-L344` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L190-L191) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L341-L344)

```diff
-     function QQ(ee, Qe, je, le) {
-       const Me = (0, Ne.p)(ee, Qe),
-         ae = (0, te.G)(ee, Qe, je);
-       return !(Me.purchasable && !ae && !le) && (Me.clientSelectable || ae)
+     function Jt(tt, pt, ht) {
+       return !!St(pt, ht) && (Et = null, (0, Xt.t)(ht), yt(tt), !0)
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L346-L362` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L193-L205) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L346-L362)

```diff
- 
-     function jQ(ee, Qe, je, le) {
-       const Me = De(ee, Qe),
-         ae = [],
-         Re = Object.keys(Ne.g[ee]).sort(((Qe, je) => {
-           var le, Me, ae, Re;
-           return (null !== (le = null === (Me = (0, Ne.m)(ee, Qe)) || void 0 === Me ? void 0 : Me.clientIdx) && void 0 !== le ? le : 0) - (null !== (ae = null === (Re = (0, Ne.m)(ee, je)) || void 0 === Re ? void 0 : Re.clientIdx) && void 0 !== ae ? ae : 0)
-         }));
-       for (const Ye of Re) {
-         var ne;
-         if (!QQ(ee, Ye, Qe, je)) continue;
-         const Re = eQ(ee, Ye, Me),
-           re = (0, Ne.k)(Ye);
-         if (null === Re || !re) {
-           ae.push({
-             ql: Ye,
- ... (1 more removed lines; see GitHub link above)
+     async function tp(tt, pt, ht, Lt) {
+       if (zt) return !1;
+       let Rt;
+       zt = !0;
+       try {
+         Rt = await async function(tt) {
+           const {
+             newPlayerDeal: pt,
+             counted: ht
+           } = await (0, ot.postJsonWithMetricsCookiesAndJsonResponse)(`${qt.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: tt
+           }, {
+             retries: 1
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L364-L371` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L207-L215) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L364-L371)

```diff
-           continue
-         }
-         const oe = (0, ge.g)(Re.colours),
-           Ke = null !== (ne = le[Ze(ee, Ye)]) && void 0 !== ne ? ne : oe;
-         (null === (0, Ne.m)(ee, `${ee}_${re[0]}_${Ke}`) ? oe : Ke).toString() === re[1].toString() && ae.push({
-           ql: Ye,
-           hasColours: !0
-         })
+           return {
+             newPlayerDeal: pt,
+             counted: !0 === ht
+           }
+         }(pt.shownCount)
+       } catch (At) {
+         return console.error("New player deal: counting a showing of its popup failed", At), !1
+       } finally {
+         zt = !1
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L373` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L217-L220) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L373)

```diff
-       return ae
+       return (0, Xt.E)(ht, Rt.newPlayerDeal), Rt.counted && null !== Rt.newPlayerDeal && (Et = {
+         accountId: Lt,
+         shownCount: Rt.newPlayerDeal.shownCount
+       }, "landingPage" === Ot.b.get("gameState") && Jt(tt, Rt.newPlayerDeal, Lt)), !0
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L375-L386` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L222) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L375-L386)

```diff
-     const lQ = CSS.supports("content-visibility", "auto");
- 
-     function MQ(ee, Qe, je) {
-       const Me = (0, le.useRef)(null),
-         ae = (0, le.useRef)(new Map),
-         Re = (0, le.useRef)(null),
-         ne = (0, le.useRef)(null),
-         [Ye, re] = (0, le.useState)(new Set);
- 
-       function oe() {
-         null !== ne.current && (cancelAnimationFrame(ne.current), ne.current = null)
-       }
+     let pp = null;
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L388-L413` → after: `L224-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L224-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L224-L265) · [Before (L388-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L388-L413)

```diff
-       function Ke(ee, Qe, je) {
-         if (0 === je) return void(ne.current = null);
-         const le = Me.current,
-           ae = le.scrollTop;
-         le.scrollTop += ee.getBoundingClientRect().top - le.getBoundingClientRect().top;
-         const Re = le.scrollTop === ae ? Qe + 1 : 0;
-         ne.current = Re > 2 ? null : requestAnimationFrame((() => {
-           Ke(ee, Re, je - 1)
-         }))
-       }
-       return (0, le.useEffect)((() => {
-         if (lQ) return;
-         const ee = new Map;
-         for (const [je, le] of ae.current) ee.set(le, je);
-         const Qe = new IntersectionObserver((Qe => {
-           const je = Qe.filter((ee => ee.isIntersecting));
- ... (10 more removed lines; see GitHub link above)
+     function hp(tt, pt, ht, Rt, At) {
+       var bt;
+       const {
+         gameState: Ut
+       } = (0, Ot.l)(["gameState"]), Tt = "landingPage" === Ut, {
+         pointing: rt
+       } = (0, Bt.g)(), ft = (0, Lt.useRef)(rt);
+       ft.current = rt;
+       const Kt = (0, Lt.useRef)(tt);
+       Kt.current = tt;
+       const qt = (0, Lt.useRef)(pt);
+       qt.current = pt;
+       const ot = (0, Lt.useRef)(ht);
+       ot.current = ht;
+       const [It, Dt] = (0, Lt.useState)(null), Mt = (0, Lt.useRef)(0), Ct = (0, Lt.useRef)(0), jt = (0, Lt.useRef)(!1), lt = (0, Lt.useCallback)((tt => {
+         "open" === function(tt) {
+ ... (26 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L415` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L267) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L415)

```diff
-           Qe.disconnect()
+           clearTimeout(pt)
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L417-L427` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L269-L274) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L417-L427)

```diff
-       }), [ee]), (0, le.useLayoutEffect)((() => {
-         var le;
-         const Me = 0 === Qe.seq ? ee[0] : ee.includes(Qe.tab) ? Qe.tab : null !== (le = Re.current) && void 0 !== le ? le : ee[0];
-         Re.current = Me, je(Me);
-         const ne = ae.current.get(Qe.tab);
-         return 0 !== Qe.seq && ne && Ke(ne, 0, 30), oe
-       }), [Qe]), {
-         listRef: Me,
-         listProps: {
-           onScroll: function() {
-             if (null !== ne.current) return;
+       }), [Tt, Xt, lt]);
+       const st = null !== tt && null !== Rt && null === At;
+       (0, Lt.useEffect)((() => {
+         if (null === It || !st || Ct.current >= It.seq) return;
+         const tt = () => Mt.current === It.seq && "landingPage" === Ot.b.get("gameState"),
+           pt = setTimeout((() => {
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L429-L445` → after: `L276-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L276-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L276-L298) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L429-L445)

```diff
-               le = Qe.getBoundingClientRect().top,
-               Ye = Qe.scrollTop + Qe.clientHeight >= Qe.scrollHeight - 2;
-             let re = ee[0];
-             for (const je of ee) {
-               const ee = ae.current.get(je);
-               ee && (Ye || ee.getBoundingClientRect().top <= le + 48) && (re = je)
-             }
-             re !== Re.current && (Re.current = re, je(re))
-           },
-           onWheel: oe,
-           onTouchStart: oe,
-           onPointerDown: oe,
-           onKeyDown: oe
-         },
-         isSectionDrawn: ee => lQ || Ye.has(ee),
-         sectionRef: ee => Qe => {
- ... (1 more removed lines; see GitHub link above)
+               ht = qt.current;
+             if (null === pt || null === ht || !tt()) return;
+             Ct.current = It.seq;
+             const Lt = Date.now(),
+               At = St(ht, Rt);
+             if (!(At || kt(ht, {
+                 arrival: It.kind,
+                 now: Lt,
+                 endsAt: pt.endsAt,
+                 playedOnDevice: Qt.g.getItem(mt.Rb) > 0
+               }))) return void(jt.current = !1);
+             const bt = et(ht, Lt, pt.endsAt);
+             Vt(tt).then((async tt => {
+               const pt = Kt.current;
+               tt && null !== pt && qt.current === ht && (!ft.current || bt || function(tt, pt) {
+                 return Qt.g.getItem(ct + tt) === pt
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L447` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L300) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L447)

```diff
-       }
+       }), [It, st, Rt])
```

#### 27. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L453-L461` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L303) · [Before (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L453-L461)

```diff
-     function YQ(ee) {
-       let {
-         emotes: Qe,
-         equippedEmoteIds: je,
-         ownedPacks: le,
-         onUpdateLoadout: Me,
-         onEmoteSelected: ae,
-         onEquipPreviewSkin: Re
-       } = ee;
+     function Lp() {
```

#### 28. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L463-L481` → after: `L305-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L305-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L305-L316) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L463-L481)

```diff
-         t: ne
-       } = (0, fe.F)(), Ye = new Set(je), re = je.length >= Ke.l;
-       return (0, be.jsxs)(be.Fragment, {
-         children: [!1, (0, be.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, be.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: ne("emotes:equippedCount", {
-               count: je.length,
-               max: Ke.l
-             })
-           }), (0, be.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: ne("emotes:loadoutHint")
-           })]
-         }), (0, be.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         userContext: tt
+       } = (0, jt.d)(), pt = (0, rt.usePurchasesAllowed)(), [ht, At] = (0, Lt.useState)(st.j);
+       (0, Lt.useEffect)((() => (At((0, st.j)()), (0, st.l)(At))), []);
+       const bt = (0, Xt.d)(tt);
+       ! function(tt, pt, ht) {
+         const [At, bt] = (0, Lt.useState)(0);
+         (0, Lt.useEffect)((() => {
+           if (!pt || null === tt) return;
+           if (null !== ht) return void(0, Xt.A)(tt, (0, st.f)());
+           if (null !== (0, Xt.g)(tt)) return;
+           let Lt, At = !1;
+           return (0, Kt.getBillingClient)().getOfferings(Rt).then((pt => {
```

#### 29. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L483` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L318) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L483)

```diff
-               ql: Ke
+               offering: ht
```

#### 30. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L485-L543` → after: `L320-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L320-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L320-L392) · [Before (L485-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L485-L543)

```diff
-             const ie = Ke,
-               Ae = je.indexOf(ie),
-               we = -1 !== Ae,
-               fe = (0, ue.r)("emote", ie, le),
-               Ne = fe || !we && re;
-             return (0, be.jsxs)("div", {
-               className: oe()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: we
-               }),
-               onClick: () => {
-                 ae(ie)
-               },
-               children: [(0, be.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, be.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
- ... (43 more removed lines; see GitHub link above)
+             (0, Xt.A)(tt, null === ht ? [] : ht.packages.filter(ft.isPricedPackage))
+           }), (tt => {
+             console.error("New player deal: loading its prices failed", tt), At || (Lt = setTimeout((() => {
+               bt((tt => tt + 1))
+             }), wt))
+           })), () => {
+             At = !0, clearTimeout(Lt)
+           }
+         }), [tt, pt, ht, At])
+       }(bt, null !== (0, Xt.i)(tt) && (pt || null !== ht), ht);
+       const Ut = (0, Xt.L)();
+       return hp(Ut, (0, Xt.i)(tt), tt, bt, ht),
+         function() {
+           const {
+             userContext: tt
+           } = (0, jt.d)(), {
+ ... (57 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L549-L552` → after: `L415-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L415-L417) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L549-L552)

```diff
-         Ul: je,
-         ql: le,
-         colourGroup: Me,
-         onPickColour: ae
+         endsAt: pt,
+         className: ht,
+         children: Lt
```

#### 32. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L554-L560` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L419-L420) · [Before (L554-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L554-L560)

```diff
-       const Re = null === (Qe = (0, Ne.k)(le)) || void 0 === Qe ? void 0 : Qe[1].toString(),
-         ne = Me.colours.map(((ee, Qe) => ({
-           colour: ee,
-           index: Qe
-         }))).sort(((ee, Qe) => ee.colour.order - Qe.colour.order));
-       return (0, be.jsxs)("div", {
-         className: "CharCustomisationPiecePanel",
+       return (0, Ot.jsxs)("span", {
+         className: At()("NewPlayerDealClock", ht),
```

#### 33. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L562-L586` → after: `L422-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L422-L425) · [Before (L562-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L562-L586)

```diff
-           className: "CharCustomisationPiecePanelIcon",
-           name: we.L[je]
-         }), (0, be.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: ne.map((ee => {
-             let {
-               colour: Qe,
-               index: je
-             } = ee;
-             return (0, be.jsx)("button", {
-               type: "button",
-               "data-pad-focusable": !0,
-               "aria-label": `${je+1}`,
-               className: oe()("CosmeticColorOption", {
-                 CosmeticColorOptionSelected: Re === je.toString()
-               }),
- ... (9 more removed lines; see GitHub link above)
+           name: "hourglass"
+         }), (0, Ot.jsx)(Gt.g, {
+           toTime: pt
+         }), Lt]
```

#### 34. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L613-L616` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L431-L436) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L613-L616)

```diff
-         get: {
-           kind: Qe,
-           pack: je
-         }
+         offered: pt,
+         needsLogin: ht,
+         busy: Lt,
+         highlight: Rt,
+         lit: Gt,
+         onBuy: et
```

#### 35. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L620-L630` → after: `L440-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L440-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L440-L492) · [Before (L620-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L620-L630)

```diff
-       } = (0, fe.F)();
-       return (0, be.jsxs)(Se.P, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, oQ.i)(je, "triedOnGet")
-         },
-         children: [(0, be.jsx)(Le.e, {
-           name: "store"
-         }), "characters" === Qe ? le("homePage:getPack", {
-           name: (0, KQ.i)(je)
-         }) : le(iQ[Qe])]
+       } = (0, bt.A)(), {
+         pack: ft
+       } = pt, Kt = (0, mt.g)(pt.package);
+       return (0, Ot.jsxs)("div", {
+         className: At()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Rt
+         }),
+         children: [(0, Ot.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [Gt && (0, Ot.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+             children: [(0, Ot.jsx)("span", {
+               className: "NewPlayerDealPackRays"
+             }), (0, Ot.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+ ... (37 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L637-L638` → after: `L498-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L498-L504) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L637-L638)

```diff
-         locked: Qe,
-         children: je
+         view: pt,
+         needsLogin: ht,
+         busy: Rt,
+         highlight: Ut,
+         lit: Gt = !1,
+         limitBelow: et = !0,
+         onBuy: kt
```

#### 37. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L640-L642` → after: `L506-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L506-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L506-L565) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L640-L642)

```diff
-       return Qe ? (0, be.jsx)(NQ, {
-         children: je
-       }) : je
+       const {
+         t: mt
+       } = (0, bt.A)();
+       return (0, Ot.jsxs)("div", {
+         className: At()("NewPlayerDealPacks", pt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [pt.packs.map(((tt, pt) => (0, Ot.jsxs)(Lt.Fragment, {
+           children: [pt > 0 && (0, Ot.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, Ot.jsx)("i", {})
+           }), (0, Ot.jsx)(ft, {
+             offered: tt,
+             needsLogin: ht,
+             busy: Rt,
+             highlight: Ut === tt.pack.packageId,
+             lit: Gt,
+ ... (44 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L646-L657` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L569-L572) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L646-L657)

```diff
-       var Qe;
-       let {
-         children: je
-       } = ee;
-       const {
-         t: le
-       } = (0, fe.F)(), {
-         userContext: Me
-       } = (0, ne.c)(), ae = null !== (Qe = Me.dailyDrop) && void 0 !== Qe && Qe.hidden ? le("dailyDrop:lockedFromHidden") : le("dailyDrop:lockedFrom");
-       return (0, be.jsx)(nQ.g, {
-         tooltipInner: (0, be.jsx)(be.Fragment, {
-           children: ae
+       kt.NotificationProvider.showCustomPopup({
+         body: pt => (0, ot.jsx)(Bt, {
+           gems: tt,
+           close: pt
```

#### 39. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L659` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L574-L575) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L659)

```diff
-         children: je
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 40. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L662-L663` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L578-L579) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L662-L663)

```diff
-     const PQ = (0, le.memo)((function(ee) {
-       var Qe, je;
+ 
+     function Bt(tt) {
```

#### 41. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L665-L667` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L581-L582) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L665-L667)

```diff
-         sections: re,
-         jump: Je,
-         onSectionShown: We
+         gems: pt,
+         close: ht
```

#### 42. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L671-L1067` → after: `L586-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L586-L596) · [Before (L671-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L671-L1067)

```diff
-       } = (0, fe.F)(), {
-         userContext: ye,
-         isUserContextUpdating: Ie
-       } = (0, ne.c)(), He = (0, Me.d)(), {
-         gameState: Oe
-       } = (0, Ge.n)(["gameState"]), [Xe, QQ] = (0, le.useState)({}), lQ = (0, le.useRef)(Xe);
-       lQ.current = Xe;
-       const [aQ, RQ] = (0, le.useState)({}), [nQ, oQ] = (0, le.useState)(null), {
-         previewEmote: KQ,
-         triggerEmote: iQ
-       } = (0, ce.b)(), NQ = (0, le.useRef)(Ke.v.reduce(((ee, Qe) => (ee[Qe] = (0, me.d)(Qe), ee)), {})), PQ = (0, le.useRef)(!1), mQ = (0, le.useRef)(null), {
-         listRef: pQ,
-         listProps: cQ,
-         isSectionDrawn: vQ,
-         sectionRef: SQ
-       } = MQ(re, Je, We), [hQ, GQ] = (0, le.useState)(!1), FQ = (0, le.useRef)(KQ);
- ... (381 more removed lines; see GitHub link above)
+       } = (0, et.A)();
+       return (0, ot.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, ot.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, ot.jsx)(Ot.e, {
+             name: "circle-check"
+           }), (0, ot.jsx)(rt.b, {
+             amount: pt
+           }), (0, ot.jsx)("span", {
+             children: Lt("newPlayerDeal:added")
```

#### 43. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1069` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L598-L602) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1069)

```diff
-         })
+         }), (0, ot.jsx)(Tt.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: ht,
+           children: Lt("general:ok")
+         })]
```

#### 44. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1071-L1086` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L604) · [Before (L1071-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1071-L1086)

```diff
-     }))
-   },
-   56896: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       CharacterPreview: () => Pe
-     });
-     var le = je(69),
-       Me = je(4941),
-       ae = je(767),
-       Re = je(4140),
-       ne = je(37185),
-       Ye = je(37179),
-       re = je(4917),
-       oe = je(4476),
-       Ke = je(1539),
-       ie = je(1515);
+     }
```

#### 45. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1088-L1099` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L606-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L606-L612) · [Before (L1088-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1088-L1099)

```diff
-     function Ae(ee, Qe, je) {
-       let {
-         framing: le,
-         owner: Me
-       } = je;
-       try {
-         (0, Ke.logClientErrorFromEveryPage)(Qe, {
-           site: "characterPreview",
-           step: ee,
-           framing: le,
-           owner: Me,
-           client: Ye.f.client()
+     function Dt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: ht
+       } = (0, mt.d)(), Rt = (tt, ht) => {
+         pt(), (0, At.c)(tt, ht, {
+           newPlayerDeal: !0
```

#### 46. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1101-L1218` → after: `L614-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L614-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L614-L630) · [Before (L1101-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1101-L1218)

```diff
-       } catch (ae) {
-         console.warn("Failed to log the character preview's failure", ae)
-       }
-     }
-     let we = null;
-     const fe = [],
-       Ne = .6 * Math.PI,
-       Pe = (0, le.memo)((0, le.forwardRef)((function(ee, Qe) {
-         let {
-           onReady: je,
-           onDrawn: Ke,
-           onSetupFailed: Pe,
-           owner: me = "other",
-           framing: pe = "player",
-           forcedCosmetics: ce,
-           sR: ve,
- ... (102 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: Ut,
+         notice: et,
+         buy: kt
+       } = (0, bt.b)(Rt), Tt = (0, Gt.usePageBillingEligible)(ht), Ot = (0, it.j)(), rt = null === Ot ? !Tt : Ot.guest && !ht.isLoggedIn();
+       return {
+         purchaseUnderWay: Ut,
+         notice: et,
+         needsLogin: rt,
+         buyPack: function(pt, At) {
+           (0, Kt.y)("new_player_deal.buy", (0, qt.c)(pt.arm, tt, At.pack.packageId)), null === Ot ? kt(function(tt) {
+             return {
+               sku: tt.pack.packageId,
+               tier: tt.tier,
+               amount: tt.pack.gems,
+               bonusPercent: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1220-L1350` → after: `L632-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L632-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L632-L655) · [Before (L1220-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1220-L1350)

```diff
-           }
-         }), [ce, pe, ke]), (0, le.useEffect)((() => {
-           const ee = re.b.register(me);
-           let Qe = !0;
-           const je = ee => {
-             const je = ze.current,
-               le = Ye.f.openCharacter(Fe.current, pe);
-             if (ze.current = le, we = le, je) {
-               je.close();
-               const {
-                 width: ee,
-                 height: Qe
-               } = Be.current;
-               ee > 0 && Qe > 0 && le.resize(ee, Qe)
-             }
-             Te.current = {}, qe(!1), le.ready.then((() => {
- ... (115 more removed lines; see GitHub link above)
+           }(At), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((tt => {
+             ! function(tt, pt, ht) {
+               const Rt = (0, Kt.d)(pt);
+               switch (tt.kind) {
+                 case "completed":
+                   Qt(Rt, ht);
+                   break;
+                 case "pending":
+                 case "blocked":
+                   It.followForPage(tt.intentId, (() => {
+                     ft.premiumCurrencyWalletStore.refresh(), Qt(Rt, ht)
+                   }));
+                   break;
+                 case "unknownPackage":
+ ... (8 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1363` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/258.js#L658-L659) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/258.js#L1363)

```diff
-   }
+   },
+   37523: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   37277: (ee, Qe, je) => {
+   37529: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L152-L163` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/259.js#L8) · [Before (L152-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/259.js#L152-L163)

```diff
-     let le = {
-       fire: () => {},
-       close: () => {}
-     };
- 
-     function Me(ee) {
-       le = ee
-     }
- 
-     function ae() {
-       return le
-     }
+     const Lt = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/260.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/260.js#L2)

```diff
- export const ids = [260];
+ export const ids = [259, 260];
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L163` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/260.js#L4-L163)

```diff
-   37317: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Me,
-       g: () => ae
-     });
-     var le = je(5394);
- 
-     function Me() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Qe = new BroadcastChannel(le.j);
-         Qe.postMessage({
-           stored: ee
-         }), Qe.close()
-       } catch {
- ... (144 more removed lines; see GitHub link above)
+   40213: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L167-L185` → after: `L8-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/260.js#L8-L216) · [Before (L167-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/260.js#L167-L185)

```diff
-       h: () => me
-     });
-     var le = je(746),
-       Me = je(2740),
-       ae = je(5386),
-       Re = je(5394),
-       ne = je(37317),
-       Ye = je(37311),
-       re = je(58381),
-       oe = je(45266),
-       Ke = je(45250),
-       ie = je(7104);
-     const Ae = {
-       pack: null,
-       gameSource: null
-     };
- ... (3 more removed lines; see GitHub link above)
+       g: () => ft
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(4129),
+       bt = ht(40227),
+       Ut = ht(40247),
+       Gt = ht(1418),
+       et = ht(40222),
+       kt = ht(40239),
+       mt = ht(1504);
+ 
+     function Tt(tt) {
+       let {
+         achievementKey: pt,
+         unlockedAt: ht
+ ... (193 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L187-L190` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/260.js#L218-L224) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/260.js#L187-L190)

```diff
-       readyWithin(ee) {
-         return Promise.race([this.ready, new Promise((Qe => {
-           setTimeout(Qe, ee)
-         }))])
+       if (0 === ht.length && 0 === bt.length) return null;
+       const Gt = new Set(bt);
+       return {
+         keys: ht,
+         xp: Ut,
+         inGames: bt.length,
+         inGameScope: 1 === Gt.size ? [...Gt][0] : null
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L192-L458` → after: `L226-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/260.js#L226-L245) · [Before (L192-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/260.js#L192-L458)

```diff
-       current() {
-         return this.state
-       }
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
-         }
-       }
-       onPlayerPackChange(ee) {
-         return this.ownListeners.add(ee), () => {
-           this.ownListeners.delete(ee)
-         }
-       }
-       isUsingCustomGameTexturePack(ee) {
-         return (0, Ke.c)(this.state, ee)
- ... (251 more removed lines; see GitHub link above)
+     }
+ 
+     function et(tt) {
+       return tt.achSets.filter((tt => tt.achScope !== Rt.db && tt.achUnlocked > 0)).sort(((tt, pt) => pt.achUnlocked - tt.achUnlocked || pt.achUnlocked / pt.achTotal - tt.achUnlocked / tt.achTotal))
+     }
+     const kt = 4;
+ 
+     function mt(tt) {
+       return tt > kt + 1 ? kt : tt
+     }
+ 
+     function Tt(tt) {
+       return tt.achRecent.filter((pt => null === pt.achKey || !tt.achShowcase.includes(pt.achKey)))
+     }
+   },
+   37529: (tt, pt, ht) => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261];
+ export const ids = [259, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/261.js#L4-L1007) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   37339: (ee, Qe, je) => {
+   45800: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ot,
+       f: () => mt
+     });
+     ht(45809);
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(40222),
+       Ut = ht(45788),
+       Gt = ht(40239),
+       et = ht(45817),
+       kt = ht(1504);
+ 
+     function mt() {
+ ... (988 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L55` → after: `L1010-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1010-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/261.js#L1010-L1045) · [Before (L7-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/261.js#L7-L55)

```diff
-       e: () => we,
-       h: () => Pe,
-       k: () => Re,
-       n: () => ne,
-       r: () => ae,
-       s: () => Ne,
-       u: () => ie,
-       x: () => Ae,
-       z: () => Ye,
-       D: () => Ke
-     });
-     const le = 1179937895,
-       Me = 1313821514;
-     class ae extends Error {
-       constructor(ee) {
-         super(`GLB refused: it ${ee}`), this.reason = ee, this.name = "GlbRefused"
- ... (33 more removed lines; see GitHub link above)
+       f: () => At
+     });
+     var Lt = ht(4129);
+ 
+     function Rt(tt, pt) {
+       let ht = 0;
+       for (const At in tt.unlocks) {
+         var Rt;
+         (null === (Rt = (0, Lt.k)(At)) || void 0 === Rt ? void 0 : Rt.scope) === pt && ht++
+       }
+       return ht
+     }
+ 
+     function At(tt) {
+       const {
+         creatorSet: pt
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L57-L148` → after: `L1047-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1047-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/261.js#L1047-L1076) · [Before (L57-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/261.js#L57-L148)

```diff
-           return "object" === typeof Re && null !== Re ? {
-             json: Re,
-             jsonEnd: 20 + ae,
-             length: je
-           } : null
-         }(je);
-       if (null === Re) throw new ae(oe);
-       const ne = Re.json,
-         {
-           jsonEnd: Ye,
-           length: Ke
-         } = Re,
-         ie = new DataView(je.buffer, je.byteOffset, je.byteLength);
-       let Ae = -1,
-         we = 0;
-       for (let le = Ye; le < Ke;) {
- ... (76 more removed lines; see GitHub link above)
+         }));
+         ht.push({
+           scope: At,
+           name: bt,
+           current: !0,
+           unlocked: Rt(tt, At),
+           total: Ut.length,
+           achievements: [...Ut.filter((tt => null !== tt.unlockedAt)), ...Ut.filter((tt => null === tt.unlockedAt))]
+         })
+       }
+       for (const Lt of tt.creatorGames) Lt.scope !== (null === pt || void 0 === pt ? void 0 : pt.game.scope) && ht.push({
+         scope: Lt.scope,
+         name: Lt.name,
+         current: !1,
+         unlocked: Rt(tt, Lt.scope),
+         total: null,
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L150-L309` → after: `L1078-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1078-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/261.js#L1078-L1084) · [Before (L150-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/261.js#L150-L309)

```diff
-   37322: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       packDisplayName: () => fe,
-       packModelMessage: () => Ne,
-       packModelSummary: () => me,
-       refusedPackModels: () => Pe
-     });
-     var le = je(37330),
-       Me = je(37339);
-     const ae = "DRACO",
-       Re = 0,
-       ne = 1,
-       Ye = 0,
-       re = 1,
-       oe = 32768;
- 
- ... (144 more removed lines; see GitHub link above)
+   37529: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     const Lt = 10
+   },
+   45809: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [262];
+ export const ids = [259, 262];
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/262.js#L4-L254) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   37330: (ee, Qe, je) => {
+   55351: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       GameAchievementsPanel: () => Xt,
+       default: () => lt
+     });
+     ht(40208);
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(1300),
+       Ut = ht(40227),
+       Gt = ht(45738),
+       et = ht(1418),
+       kt = ht(45731),
+       mt = ht(1762),
+       Tt = ht(1679),
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L8` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/262.js#L256) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/262.js#L6-L8)

```diff
-       b: () => Te,
-       f: () => Le,
-       g: () => ze
+       d: () => Lt
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L10-L396` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/262.js#L258) · [Before (L10-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/262.js#L10-L396)

```diff
-     var le = je(37339);
-     const Me = {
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
-       ae = {
-         items: 1024,
-         perFile: 1024,
- ... (371 more removed lines; see GitHub link above)
+     const Lt = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 658];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   37348: (ee, Qe, je) => {
+   57266: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L15` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/263.js#L6-L15)

```diff
-       animatedBlockTextures: () => Ye,
-       armourAtlasUrl: () => Re,
-       averageColors: () => re,
-       blockAtlasUrls: () => ae,
-       blockAtlasWidth: () => le,
-       buildHash: () => Ke,
-       builtTextureIndexFingerprint: () => oe,
-       imagesPerAtlas: () => Me,
-       outputHash: () => ie,
-       rotatedBlockTextures: () => ne
+       CharacterCustomisationUI: () => qp
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L17-L11103` → after: `L8-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/263.js#L8-L1362) · [Before (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/263.js#L17-L11103)

```diff
-     const le = 8,
-       Me = [256, 256, 256, 256, 256, 256, 130],
-       ae = [je(37355), je(37362), je(37366), je(37371), je(37375), je(37382), je(37387)],
-       Re = je(37391),
-       ne = {
-         "alloy_kiln_top[rot[1": je(37397),
-         "alloy_kiln_top[rot[2": je(37401),
-         "alloy_kiln_top[rot[3": je(37410),
-         "alloy_kiln_top[rot[4": je(37418),
-         "auto_bench_top[rot[1": je(37422),
-         "auto_bench_top[rot[2": je(37430),
-         "auto_bench_top[rot[3": je(37435),
-         "auto_bench_top[rot[4": je(37443),
-         "belt_tunnel_exit_top[rot[1": je(37445),
-         "belt_tunnel_exit_top[rot[2": je(37450),
-         "belt_tunnel_exit_top[rot[3": je(37456),
- ... (11071 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(3686),
+       At = ht(5895),
+       bt = ht(5866),
+       Ut = ht(1345),
+       Gt = ht(1348),
+       et = ht(1330),
+       kt = ht.n(et),
+       mt = ht(752),
+       Tt = ht(702),
+       Ot = ht(696),
+       rt = ht(424),
+       ft = ht(1418),
+       Kt = ht(2945),
+       it = ht(1901),
+       qt = ht(4218),
+ ... (1339 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L4-L6)

```diff
-   39304: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       WasmTextureWorker: () => me
+   37603: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       f: () => At,
+       i: () => Rt
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L11` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L10-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L8-L11)

```diff
-     var le = je(718),
-       Me = je(5345),
-       ae = je(39308),
-       Re = je.n(ae);
+     let Lt = "/";
+ 
+     function Rt(tt) {
+       Lt = tt
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L14` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L17) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L14)

```diff
-       return Re()('(()=>{var ee={d:(Qe,je)=>{for(var le in je)ee.o(je,le)&&!ee.o(Qe,le)&&Object.defineProperty(Qe,le,{enumerable:!0,get:je[le]})},o:(ee,Qe)=>Object.prototype.hasOwnProperty.call(ee,Qe),r:ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e … [truncated]
+       return Lt
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16-L20` → after: `L19-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L19-L54) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L16-L20)

```diff
-     var Ye = je(39311),
-       re = je(5372),
-       oe = je(5386),
-       Ke = je(5378),
-       ie = je(5350);
+     let bt = !1;
+     async function Ut(tt, pt) {
+       if (!bt) {
+         bt = !0;
+         try {
+           const [{
+             reloadBloxd: Lt
+           }, {
+             NotificationProvider: Rt
+           }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
+           if (!tt || !0 === await Rt.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L22-L23` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L56-L65) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L22-L23)

```diff
-     function Ae(ee) {
-       return "" === ee ? [] : ee.split("\0")
+     function At(tt, pt) {
+       return Lt = tt, Rt = null, Ut(pt), () => {
+         Lt === tt && (Lt = null, Rt = null)
+       }
+     }
+ 
+     function bt() {
+       return null === Rt ? null : {
+         ...Rt
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L27-L28` → after: `L69-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L69-L81) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L27-L28)

```diff
-       if ("" !== ee)
-         for (const Qe of ee.split("\n")) console.error(Qe)
+       var pt;
+       null !== (pt = Lt) && void 0 !== pt && pt(tt) && (Rt = {
+         ...tt
+       })
+     }
+ 
+     function Gt() {
+       return "undefined" === typeof location ? null : function(tt) {
+         const pt = new URLSearchParams(tt).get("renderDistanceMax");
+         if (null === pt || !/^\d{1,2}$/.test(pt)) return null;
+         const ht = Number(pt);
+         return ht >= 1 && ht <= 64 ? ht : null
+       }(location.search)
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L32-L278` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L85-L87) · [Before (L32-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L32-L278)

```diff
-       return async function(ee, Qe) {
-         const je = Object.keys(ee),
-           le = [],
-           Me = new Map,
-           ae = new Uint32Array(je.length);
-         for (const [Re, ne] of je.entries()) {
-           const {
-             url: Qe
-           } = ee[ne];
-           Me.has(Qe) || (Me.set(Qe, le.length), le.push(Qe)), ae[Re] = Me.get(Qe)
-         }
-         return {
-           sources: await Qe(le),
-           names: je.join("\0"),
-           sourceOfName: ae
-         }
- ... (231 more removed lines; see GitHub link above)
+       return null === pt ? tt : {
+         horizontal: Math.min(tt.horizontal, pt),
+         vertical: tt.vertical
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L92-L95) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L283)

```diff
-       return Qe > 0 ? `${ee}, its module's memory ${Math.round(Qe/2**20)} MiB` : ee
+       return null === pt ? tt : et(null !== tt && void 0 !== tt ? tt : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, pt)
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L286` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L98) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L286)

```diff
-   39329: (ee, Qe, je) => {
+   45606: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L288-L291` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L100-L101) · [Before (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L288-L291)

```diff
-       c: () => le,
-       e: () => Me,
-       g: () => ae,
-       j: () => Re
+       d: () => Rt,
+       e: () => At
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L293-L294` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L103) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L293-L294)

```diff
-     const le = 1024,
-       Me = 1024 * le;
+     let Lt = null;
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L296-L297` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L105-L109) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L296-L297)

```diff
-     function ae(ee) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, ee / Me)))
+     function Rt(tt, pt) {
+       Lt = {
+         conn: tt,
+         reason: pt
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L301` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L113-L115) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L301)

```diff
-       return (ee / Me).toFixed(1)
+       var pt;
+       const ht = (null === (pt = Lt) || void 0 === pt ? void 0 : pt.conn) === tt ? Lt.reason : null;
+       return Lt = null, ht
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L304-L325` → after: `L118-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L118-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/264.js#L118-L162) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/264.js#L304-L325)

```diff
-   39308: ee => {
-     ee.exports = function(ee, Qe, je, le) {
-       var Me = self || window;
-       try {
-         try {
-           var ae;
-           try {
-             ae = new Me.Blob([ee])
-           } catch (re) {
-             (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
-           }
-           var Re = Me.URL || Me.webkitURL,
-             ne = Re.createObjectURL(ae),
-             Ye = new Me[Qe](ne, je);
-           return Re.revokeObjectURL(ne), Ye
-         } catch (re) {
- ... (6 more removed lines; see GitHub link above)
+   39905: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt,
+       g: () => Gt,
+       j: () => Ut,
+       l: () => et
+     });
+     var Lt = ht(2403);
+     let Rt = null,
+       At = 0;
+     const bt = new Set;
+ 
+     function Ut() {
+       return Rt
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L5)

```diff
-   43877: (ee, Qe, je) => {
+   37634: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       f: () => At
+     });
+     var Lt = ht(5653);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const pt = new BroadcastChannel(Lt.l);
+         pt.postMessage({
+           stored: tt
+         }), pt.close()
+       } catch {
+         return null
+       }
+       return tt
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L11)

```diff
-       return ee instanceof Uint8Array && (!le() || !Buffer.isBuffer(ee))
+       const pt = "object" === typeof tt && null !== tt ? tt.stored : null;
+       return "string" === typeof pt ? pt : null
+     }
+   },
+   37629: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt,
+       g: () => Rt,
+       h: () => At
+     });
+     var Lt = ht(5653);
+     async function Rt(tt, pt, ht) {
+       let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const At = bt(await tt.getItem(Lt.f, pt));
+       if (null === At || Rt()) return null;
+       const Ut = await tt.getItem(Lt.h, pt);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L15)

```diff
-       return ee instanceof ArrayBuffer
+       return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
+         console.error("Error removing temporary texture pack: ", tt)
+       }), Lt.s)
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L19-L37)

```diff
-       return !!le() && Buffer.isBuffer(ee)
-     }
-     var ne = je(43879).d,
-       Ye = je(43885).c,
-       re = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Qe.c = function(ee) {
-       if (!Me(ee) && !ae(ee) && !Re(ee)) throw new TypeError(re);
-       var Qe = !1,
-         je = !1;
-       Me(ee) ? Qe = !0 : ae(ee) && (je = !0, ee = new Uint8Array(ee));
-       var le, ne, oe, Ke = new Ye(ee),
-         ie = Ke.maxCompressedLength();
-       if (Qe ? (le = new Uint8Array(ie), oe = Ke.compressToBuffer(le)) : je ? (le = new ArrayBuffer(ie), ne = new Uint8Array(le), oe = Ke.compressToBuffer(ne)) : (le = Buffer.alloc(ie), oe = Ke.compressToBuffer(le)), !le.slice) {
-         var Ae = new Uint8Array(Array.prototype.slice.call(le, 0, oe));
-         if (Qe) return Ae;
-         if (je) return Ae.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof tt || null === tt) return null;
+       const pt = tt.metaData;
+       return "object" !== typeof pt || null === pt || "string" !== typeof pt.id ? null : tt
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L40-L48)

```diff
-   43885: (ee, Qe) => {
-     var je = new Array(15);
- 
-     function le(ee, Qe) {
-       return 506832829 * ee >>> Qe
-     }
- 
-     function Me(ee, Qe) {
-       return ee[Qe] + (ee[Qe + 1] << 8) + (ee[Qe + 2] << 16) + (ee[Qe + 3] << 24)
+   58777: (tt, pt, ht) => {
+     function Lt(tt) {
+       return null === tt.gameSource ? "player" : "customGame"
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L51-L52)

```diff
-     function ae(ee, Qe, je) {
-       return ee[Qe] === ee[je] && ee[Qe + 1] === ee[je + 1] && ee[Qe + 2] === ee[je + 2] && ee[Qe + 3] === ee[je + 3]
+     function At(tt) {
+       return "" === tt || "string" === typeof tt && Rt.test(tt)
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L55-L61)

```diff
-     function Re(ee, Qe, je, le, Me) {
-       return je <= 60 ? (le[Me] = je - 1 << 2, Me += 1) : je < 256 ? (le[Me] = 240, le[Me + 1] = je - 1, Me += 2) : (le[Me] = 244, le[Me + 1] = je - 1 & 255, le[Me + 2] = je - 1 >>> 8, Me += 3),
-         function(ee, Qe, je, le, Me) {
-           var ae;
-           for (ae = 0; ae < Me; ae++) je[le + ae] = ee[Qe + ae]
-         }(ee, Qe, le, Me, je), Me + je
-     }
+     function bt(tt) {
+       return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
+         let [pt, ht] = tt;
+         return "type" === pt || At(ht)
+       })))
+     }
+     const Ut = /(?:src|image|image-set|cross-fade)\(/i,
+       Gt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       et = /url\(/gi,
+       kt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       mt = new Set([...kt.map((tt => new URL(tt).origin)), "https://fonts.gstatic.com"]),
+       Tt = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L63-L64)

```diff
-     function ne(ee, Qe, je, le) {
-       return le < 12 && je < 2048 ? (ee[Qe] = 1 + (le - 4 << 2) + (je >>> 8 << 5), ee[Qe + 1] = 255 & je, Qe + 2) : (ee[Qe] = 2 + (le - 1 << 2), ee[Qe + 1] = 255 & je, ee[Qe + 2] = je >>> 8, Qe + 3)
+     function Ot(tt) {
+       var pt, ht;
+       if (tt.includes("\\") || Ut.test(tt)) return !0;
+       const Lt = [...tt.matchAll(Gt)];
+       return Lt.length !== (null !== (pt = null === (ht = tt.match(et)) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0) || !Lt.every((tt => {
+         var pt, ht, Lt;
+         let {
+           groups: Rt
+         } = tt;
+         return function(tt) {
+           try {
+             return kt.every((pt => {
+               const ht = new URL(tt, pt);
+               return "data:" === ht.protocol || mt.has(ht.origin) || Tt.has(ht.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L67-L69)

```diff
-     function Ye(ee, Qe, je, le) {
-       for (; le >= 68;) Qe = ne(ee, Qe, je, 64), le -= 64;
-       return le > 64 && (Qe = ne(ee, Qe, je, 60), le -= 60), ne(ee, Qe, je, le)
+     function rt(tt) {
+       var pt, ht, Lt, Rt, Ut, Gt, et;
+       const kt = [...Object.values(null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {}), ...Object.values(null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {})],
+         mt = [...Object.values(null !== (Lt = null === (Rt = tt.customCss) || void 0 === Rt ? void 0 : Rt.fontFaces) && void 0 !== Lt ? Lt : {}), ...Object.values(null !== (Ut = null === (Gt = tt.customCss) || void 0 === Gt ? void 0 : Gt.classStyles) && void 0 !== Ut ? Ut : {})]. … [truncated]
+       return !kt.every(At) || !Object.values(null !== (et = tt.skyBoxes) && void 0 !== et ? et : {}).every(bt) || mt.some((tt => "string" === typeof tt && Ot(tt)))
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L72-L103)

```diff
-     function re(ee, Qe, ne, re, oe) {
-       for (var Ke = 1; 1 << Ke <= ne && Ke <= 14;) Ke += 1;
-       var ie = 32 - (Ke -= 1);
-       "undefined" === typeof je[Ke] && (je[Ke] = new Uint16Array(1 << Ke));
-       var Ae, we = je[Ke];
-       for (Ae = 0; Ae < we.length; Ae++) we[Ae] = 0;
-       var fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe = Qe + ne,
-         ge = Qe,
-         te = Qe,
-         Be = !0;
-       if (ne >= 15)
-         for (fe = Fe - 15, Pe = le(Me(ee, Qe += 1), ie); Be;) {
-           ce = 32, me = Qe;
-           do {
-             if (Ne = Pe, ve = ce >>> 5, ce += 1, me = (Qe = me) + ve, Qe > fe) {
-               Be = !1;
- ... (16 more removed lines; see GitHub link above)
+     function ft(tt, pt) {
+       if (null === tt || "player" === pt || !rt(tt)) return tt;
+       const ht = {
+         ...tt
+       };
+       return tt.textureOverrides && (ht.textureOverrides = it(tt.textureOverrides, At, "texture")), tt.modelOverrides && (ht.modelOverrides = it(tt.modelOverrides, At, "model")), tt.skyBoxes && (ht.skyBoxes = it(tt.skyBoxes, bt, "sky")), tt.customCss && (ht.customCss = function(t … [truncated]
+         const pt = tt => it(tt, (tt => "string" === typeof tt && !Ot(tt)), "CSS"),
+           {
+             fontFaces: ht,
+             classStyles: Lt
+           } = Kt(tt) ? tt : {},
+           Rt = {};
+         for (const [At, bt] of Object.entries(Kt(Lt) ? Lt : {})) Rt[At] = pt(bt);
+         return {
+           fontFaces: (Array.isArray(ht) ? ht : []).map(pt),
+           classStyles: Rt
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L105)

```diff
-       return te < Fe && (oe = Re(ee, te, Fe - te, re, oe)), oe
+       }(tt.customCss)), ht
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L109-L138` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L141) · [Before (L109-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L109-L138)

```diff
-       this.array = ee
-     }
-     oe.prototype.maxCompressedLength = function() {
-       var ee = this.array.length;
-       return 32 + ee + Math.floor(ee / 6)
-     }, oe.prototype.compressToBuffer = function(ee) {
-       var Qe, je = this.array,
-         le = je.length,
-         Me = 0,
-         ae = 0;
-       for (ae = function(ee, Qe, je) {
-           do {
-             Qe[je] = 127 & ee, (ee >>>= 7) > 0 && (Qe[je] += 128), je += 1
-           } while (ee > 0);
-           return je
-         }(le, ee, ae); Me < le;) ae = re(je, Me, Qe = Math.min(le - Me, 65536), ee, ae), Me += Qe;
- ... (14 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt && !Array.isArray(tt)
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L141-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L144-L155) · [Before (L141-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L141-L198)

```diff
-     function ae(ee) {
-       this.array = ee, this.pos = 0
-     }
-     ae.prototype.readUncompressedLength = function() {
-       for (var ee, Qe, je = 0, le = 0; le < 32 && this.pos < this.array.length;) {
-         if (ee = this.array[this.pos], this.pos += 1, (Qe = 127 & ee) << le >>> le !== Qe) return -1;
-         if (je |= Qe << le, ee < 128) return je;
-         le += 7
-       }
-       return -1
-     }, ae.prototype.uncompressToBuffer = function(ee) {
-       for (var Qe, ae, Re, ne, Ye = this.array, re = Ye.length, oe = this.pos, Ke = 0; oe < Ye.length;)
-         if (Qe = Ye[oe], oe += 1, 0 === (3 & Qe)) {
-           if ((ae = 1 + (Qe >>> 2)) > 60) {
-             if (oe + 3 >= re) return !1;
-             Re = ae - 60, ae = 1 + ((ae = Ye[oe] + (Ye[oe + 1] << 8) + (Ye[oe + 2] << 16) + (Ye[oe + 3] << 24)) & je[Re]), oe += Re
- ... (42 more removed lines; see GitHub link above)
+     function it(tt, pt, ht) {
+       const Lt = Object.entries(Kt(tt) ? tt : {}),
+         Rt = Lt.filter((tt => {
+           let [, ht] = tt;
+           return !pt(ht)
+         }));
+       if (Rt.length > 0) {
+         const tt = Rt.map((tt => {
+           let [pt] = tt;
+           return pt
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${ht} files that name another site: ${tt.join(", ")}`)
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L202` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L163) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L202)

```diff
-   44036: (ee, Qe, je) => {
+   58780: (tt, pt, ht) => {
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L206-L306` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L166-L167) · [Before (L206-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L206-L306)

```diff
-       f: () => re,
-       h: () => Ae,
-       k: () => Re,
-       n: () => we
-     });
-     var le = je(44040);
-     const Me = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       ae = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Re = ee => {
-         if (!ee || ee.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const Qe = new le.d(ee),
-           je = ne(Qe),
-           {
-             frequencyIndex: Me,
-             sampleRate: Re
-           } = Ye(Qe),
- ... (85 more removed lines; see GitHub link above)
+       g: () => ot,
+       k: () => qt
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L310` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L185) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L310)

```diff
-         this.bytes = ee, this.pos = 0
+         this.host = tt, this.ready = void 0, this.state = Ot, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L312-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L187-L190) · [Before (L312-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L312-L320)

```diff
-       seekToByte(ee) {
-         this.pos = 8 * ee
-       }
-       readBit() {
-         const ee = Math.floor(this.pos / 8),
-           Qe = this.bytes[ee] ?? 0,
-           je = 7 - (7 & this.pos),
-           le = (Qe & 1 << je) >> je;
-         return this.pos++, le
+       readyWithin(tt) {
+         return Promise.race([this.ready, new Promise((pt => {
+           setTimeout(pt, tt)
+         }))])
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L322-L326)

```diff
-       readBits(ee) {
-         if (1 === ee) return this.readBit();
-         let Qe = 0;
-         for (let je = 0; je < ee; je++) Qe <<= 1, Qe |= this.readBit();
-         return Qe
+       current() {
+         return this.state
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L328-L334)

```diff
-       writeBits(ee, Qe) {
-         const je = this.pos + ee;
-         for (let le = this.pos; le < je; le++) {
-           const ee = Math.floor(le / 8);
-           let Me = this.bytes[ee];
-           const ae = 7 - (7 & le);
-           Me &= ~(1 << ae), Me |= (Qe & 1 << je - le - 1) >> je - le - 1 << ae, this.bytes[ee] = Me
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L338-L342)

```diff
-       copyBits(ee, Qe) {
-         let je = 0;
-         for (; je < ee - 7; je += 8) this.writeBits(8, Qe.readBits(8));
-         const le = ee - je;
-         le > 0 && this.writeBits(le, Qe.readBits(le))
+       onPlayerPackChange(tt) {
+         return this.ownListeners.add(tt), () => {
+           this.ownListeners.delete(tt)
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const ee = this.pos / 8,
-           Qe = this.bytes[ee] ?? 0;
-         return this.pos += 8, Qe
+       isUsingCustomGameTexturePack(tt) {
+         return (0, mt.d)(this.state, tt)
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L350-L351)

```diff
-       skipBits(ee) {
-         this.pos += ee
+       setGamePackConfirm(tt) {
+         this.confirmGamePack = tt
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(tt) {
+         return this.listeners.set(tt, null), this.ready.then((() => {
+           this.deliver(tt)
+         })), () => {
+           this.listeners.delete(tt)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L356-L358)

```diff
-       clone() {
-         const ee = new le(this.bytes);
-         return ee.pos = this.pos, ee
+       async setPlayerPack(tt) {
+         const pt = Kt(tt) ? null : tt;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(pt), this.change({
+           pack: pt,
+           gameSource: null
+         }, !1);
+         const ht = await this.storePlayerPack(pt);
+         return ht && this.announce(), ht
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L360-L427` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L228-L240) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L360-L427)

```diff
-     }
-   },
-   44053: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => De,
-       h: () => Ye,
-       k: () => eQ,
-       o: () => Ve,
-       q: () => re,
-       u: () => de,
-       v: () => wQ,
-       w: () => Pe,
-       x: () => me,
-       A: () => ue,
-       B: () => ve,
-       C: () => Ce,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(tt, pt, ht) {
+         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== ht && void 0 !== ht ? ht : performance.now() + kt.e) - performance.now()));
+         const At = ++this.picks,
+           bt = () => this.Wr || this.picks !== At || !Rt(),
+           Ut = () => {
+             this.Wr || this.picks !== At || Rt() || this.usePlayerPack()
+           },
+           Gt = (0, Lt.j)(tt) ? (0, Lt.o)(tt) : null;
+         if (null === Gt) return void this.usePlayerPack();
+         let mt = null,
+           Ot = null;
+         const rt = function(tt) {
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L429-L467` → after: `L242-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L242-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L242-L251) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L429-L467)

```diff
-           1 === Qe ? ee = le.getUint8(je) : 2 === Qe ? ee = le.getUint16(je, !1) : 3 === Qe ? ee = (0, Me.wb)(le, je, !1) : ((0, Me.M)(4 === Qe), ee = le.getUint32(je, !1)), je += Qe, yield {
-             offset: je,
-             length: ee
-           }, je += ee
-         }
-       },
-       we = ee => 31 & ee,
-       fe = ee => {
-         const Qe = [],
-           je = ee.length;
-         for (let le = 0; le < je; le++) le + 2 < je && 0 === ee[le] && 0 === ee[le + 1] && 3 === ee[le + 2] ? (Qe.push(0, 0), le += 2) : Qe.push(ee[le]);
-         return new Uint8Array(Qe)
-       },
-       Ne = new Uint8Array([0, 0, 0, 1]),
-       Pe = ee => {
-         const Qe = ee.reduce(((ee, Qe) => ee + Ne.byteLength + Qe.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const ht = new Promise(((ht, Lt) => {
+             pt = setTimeout((() => {
+               Lt(new Error(`no answer in ${tt} ms`))
+             }), tt)
+           }));
+           return ht.catch((() => {})), {
+             passed: ht,
+             clear: () => {
+               clearTimeout(pt)
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L469-L473` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L253) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L469-L473)

```diff
-           ae += Qe, le.set(Re, ae), ae += Re.byteLength
-         }
-         return le
-       },
-       pe = ee => {
+         }(2e4);
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L475-L501` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L255-L258) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L475-L501)

```diff
-           const Qe = [],
-             je = [],
-             le = [];
-           for (const Me of ie(ee)) {
-             const ae = ee.subarray(Me.offset, Me.offset + Me.length),
-               Re = we(ae[0]);
-             Re === Ye.SPS ? Qe.push(ae) : Re === Ye.PPS ? je.push(ae) : Re === Ye.SPS_EXT && le.push(ae)
-           }
-           if (0 === Qe.length) return null;
-           if (0 === je.length) return null;
-           const ae = Qe[0],
-             Re = he(ae);
-           (0, Me.M)(null !== Re);
-           const ne = 100 === Re.profileIdc || 110 === Re.profileIdc || 122 === Re.profileIdc || 144 === Re.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const tt = await Promise.race([pt.packKey(Gt), rt.passed]);
+           if (null !== tt && this.onGamePack && this.state.gameSource === tt) return void Ut();
+           if (null !== tt && tt === this.skippedKey) return void(this.Wr || this.picks !== At || this.usePlayerPack());
+           mt = null === tt ? null : await Promise.race([ft(Gt, tt, pt), rt.passed])
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L503-L543` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L260-L262) · [Before (L503-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L503-L543)

```diff
-           return ae.b._error("Error building AVC Decoder Configuration Record:", Qe), null
-         }
-       },
-       ce = ee => {
-         const Qe = [];
-         Qe.push(ee.configurationVersion), Qe.push(ee.avcProfileIndication), Qe.push(ee.profileCompatibility), Qe.push(ee.avcLevelIndication), Qe.push(252 | 3 & ee.lengthSizeMinusOne), Qe.push(224 | 31 & ee.sequenceParameterSets.length);
-         for (const je of ee.sequenceParameterSets) {
-           const ee = je.byteLength;
-           Qe.push(ee >> 8), Qe.push(255 & ee);
-           for (let le = 0; le < ee; le++) Qe.push(je[le])
-         }
-         Qe.push(ee.pictureParameterSets.length);
-         for (const je of ee.pictureParameterSets) {
-           const ee = je.byteLength;
-           Qe.push(ee >> 8), Qe.push(255 & ee);
-           for (let le = 0; le < ee; le++) Qe.push(je[le])
- ... (25 more removed lines; see GitHub link above)
+           const tt = !this.Wr && this.picks === At && this.holdsOtherGamePack(Gt);
+           this.host.warn(`the texture pack of ${Gt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, qt), tt && this.usePlayerPack(), Ut(), Ot = {
+             error: qt
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L545-L648` → after: `L264-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L264-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L264-L285) · [Before (L545-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L545-L648)

```diff
-           const Ke = Qe.getUint8(je++),
-             ie = [];
-           for (let Me = 0; Me < Ke; Me++) {
-             const le = Qe.getUint16(je, !1);
-             je += 2, ie.push(ee.subarray(je, je + le)), je += le
-           }
-           const Ae = {
-             configurationVersion: le,
-             avcProfileIndication: ae,
-             profileCompatibility: Re,
-             avcLevelIndication: ne,
-             lengthSizeMinusOne: Ye,
-             sequenceParameterSets: oe,
-             pictureParameterSets: ie,
-             chromaFormat: null,
-             bitDepthLumaMinus8: null,
- ... (88 more removed lines; see GitHub link above)
+         } finally {
+           rt.clear()
+         }
+         if (null !== Ot) return void(bt() || this.isUsingCustomGameTexturePack(Gt) || !await this.retryAfterFailure(Gt, Ot.error) || bt() || await this.packForGame(tt, pt, void 0, Rt));
+         if (bt()) return void Ut();
+         null !== mt && (0, et.g)(mt.pack) && (this.host.warn(`the texture pack of ${Gt} names files on other sites: the player's own shows`, null), mt = null);
+         const Kt = null !== mt && null !== this.playerPack && (0, Tt.b)(mt.pack, this.playerPack),
+           it = null === mt || Kt || await this.confirmed(mt.pack, Gt) ? null : mt.key;
+         bt() ? Ut() : (null !== it && (this.skippedKey = it, mt = null), null === mt ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: mt.pack,
+           gameSource: mt.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L650-L776` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L287) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L650-L776)

```diff
-           const Qe = fe(ee),
-             je = new oe.d(Qe);
-           je.skipBits(1), je.skipBits(2);
-           if (7 !== je.readBits(5)) return null;
-           const ae = je.readAlignedByte(),
-             Re = je.readAlignedByte(),
-             ne = je.readAlignedByte();
-           (0, Me.Hc)(je);
-           let Ye = 1,
-             re = 0,
-             Ke = 0,
-             ie = 0;
-           if (100 === ae || 110 === ae || 122 === ae || 244 === ae || 44 === ae || 83 === ae || 86 === ae || 118 === ae || 128 === ae) {
-             Ye = (0, Me.Hc)(je), 3 === Ye && (ie = je.readBits(1)), re = (0, Me.Hc)(je), Ke = (0, Me.Hc)(je), je.skipBits(1);
-             if (je.readBits(1))
-               for (let ee = 0; ee < (3 !== Ye ? 8 : 12); ee++) {
- ... (111 more removed lines; see GitHub link above)
+           return await ht(tt, pt)
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L778` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L289) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L778)

```diff
-           return ae.b._error("Error parsing AVC SPS:", Qe), null
+           return this.host.warn(`the texture pack prompt of ${pt} failed: the pack is skipped`, Lt), !1
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L780-L795` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L291-L295) · [Before (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L780-L795)

```diff
-       },
-       Ge = ee => {
-         const Qe = (0, Me.Hc)(ee);
-         ee.skipBits(4), ee.skipBits(4);
-         for (let je = 0; je <= Qe; je++)(0, Me.Hc)(ee), (0, Me.Hc)(ee), ee.skipBits(1);
-         ee.skipBits(5), ee.skipBits(5), ee.skipBits(5), ee.skipBits(5)
-       },
-       Fe = (ee, Qe) => {
-         if (Qe.description) {
-           const je = 3 & (0, Me.vd)(Qe.description)[21];
-           return Ae(ee, je + 1)
-         }
-         return ie(ee)
-       },
-       ge = ee => ee >> 1 & 63,
-       te = ee => {
+       }
+       async retryAfterFailure(tt, pt) {
+         var ht;
+         const Lt = null === (ht = this.confirmGamePack) || void 0 === ht ? void 0 : ht.failed;
+         if (void 0 === Lt) return !1;
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L797-L937` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L297) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L797-L937)

```diff
-           const Qe = [],
-             je = [],
-             le = [],
-             Re = [];
-           for (const Me of ie(ee)) {
-             const ae = ee.subarray(Me.offset, Me.offset + Me.length),
-               ne = ge(ae[0]);
-             ne === re.VPS_NUT ? Qe.push(ae) : ne === re.SPS_NUT ? je.push(ae) : ne === re.PPS_NUT ? le.push(ae) : ne !== re.PREFIX_SEI_NUT && ne !== re.SUFFIX_SEI_NUT || Re.push(ae)
-           }
-           if (0 === je.length || 0 === le.length) return null;
-           const ne = (ee => {
-             try {
-               const Qe = new oe.d(fe(ee));
-               Qe.skipBits(16), Qe.readBits(4);
-               const je = Qe.readBits(3),
-                 le = Qe.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           return await Lt(tt, pt)
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L939-L1030` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L299) · [Before (L939-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L939-L1030)

```diff
-           return ae.b._error("Error building HEVC Decoder Configuration Record:", Qe), null
-         }
-       },
-       Be = (ee, Qe) => {
-         const je = ee.readBits(2),
-           le = ee.readBits(1),
-           Me = ee.readBits(5);
-         let ae = 0;
-         for (let oe = 0; oe < 32; oe++) ae = ae << 1 | ee.readBits(1);
-         const Re = new Uint8Array(6);
-         for (let oe = 0; oe < 6; oe++) Re[oe] = ee.readBits(8);
-         const ne = ee.readBits(8),
-           Ye = [],
-           re = [];
-         for (let oe = 0; oe < Qe; oe++) Ye.push(ee.readBits(1)), re.push(ee.readBits(1));
-         if (Qe > 0)
- ... (76 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack failure prompt of ${tt} failed: the pack is skipped`, pt), !1
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1032-L1065` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L301-L307) · [Before (L1032-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L1032-L1065)

```diff
-       },
-       qe = (ee, Qe, je) => {
-         let le = !1,
-           ae = !1,
-           Re = !1;
-         Qe && (le = 1 === ee.readBits(1), ae = 1 === ee.readBits(1), (le || ae) && (Re = 1 === ee.readBits(1), Re && (ee.readBits(8), ee.readBits(5), ee.readBits(1), ee.readBits(5)), ee.readBits(4), ee.readBits(4), Re && ee.readBits(4), ee.readBits(5), ee.readBits(5), ee.readBits … [truncated]
-         for (let ne = 0; ne <= je; ne++) {
-           let Qe = !0;
-           1 === ee.readBits(1) || (Qe = 1 === ee.readBits(1));
-           let je = !1;
-           Qe ? (0, Me.Hc)(ee) : je = 1 === ee.readBits(1);
-           let ne = 1;
-           if (!je) {
-             ne = (0, Me.Hc)(ee) + 1
-           }
-           le && Je(ee, ne, Re), ae && Je(ee, ne, Re)
- ... (18 more removed lines; see GitHub link above)
+       }
+       async readPlayerPack() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== tt && this.ownAnnouncements.delete(tt)) return;
+         await this.ready;
+         const pt = this.ownChanges;
+         let ht;
```

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1067-L1129` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L309) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L1067-L1129)

```diff
-           const Qe = (0, Me.sd)(ee);
-           let je = 0;
-           const le = Qe.getUint8(je++),
-             ae = Qe.getUint8(je++),
-             Re = ae >> 6 & 3,
-             ne = ae >> 5 & 1,
-             Ye = 31 & ae,
-             re = Qe.getUint32(je, !1);
-           je += 4;
-           const oe = ee.subarray(je, je + 6);
-           je += 6;
-           const Ke = Qe.getUint8(je++),
-             ie = (15 & Qe.getUint8(je++)) << 8 | Qe.getUint8(je++),
-             Ae = 3 & Qe.getUint8(je++),
-             we = 3 & Qe.getUint8(je++),
-             fe = 7 & Qe.getUint8(je++),
- ... (47 more removed lines; see GitHub link above)
+           ht = await this.host.store.getItem(bt.e, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1131-L1769` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L311) · [Before (L1131-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L1131-L1769)

```diff
-           return ae.b._error("Error deserializing HEVC Decoder Configuration Record:", Qe), null
-         }
-       };
-     var ye;
-     ! function(ee) {
-       ee[ee.audAllowed = 0] = "audAllowed", ee[ee.beforeFirstVcl = 1] = "beforeFirstVcl", ee[ee.afterFirstVcl = 2] = "afterFirstVcl", ee[ee.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ee[ee.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(ye || (ye = {}));
-     const Ie = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (623 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Rt)
```

#### 40. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1771-L1778` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L313-L318) · [Before (L1771-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L1771-L1778)

```diff
-       },
-       wQ = ee => {
-         const Qe = new Uint8Array(20),
-           je = (0, Me.sd)(Qe);
-         je.setUint32(0, ee.sampleRate), je.setUint32(4, ee.bitRate), je.setUint32(8, ee.bitRate), Qe[12] = ee.pcmResolution;
-         const le = ee.core && !ee.hasExtensions ? 1 : 0,
-           ae = new oe.d(Qe);
-         return ae.seekToByte(13), ae.writeBits(2, Math.max(oQ.indexOf(ee.sampleCount), 0)), ae.writeBits(5, le), ae.writeBits(1, ee.core?.lfePresent ? 1 : 0), ae.writeBits(6, ee.core?.amode ?? 0), ae.writeBits(14, ee.core ? ee.core.frameSize - 1 : 0), ae.writeBits(1, 0), ae.write … [truncated]
+         if (this.Wr || this.ownChanges !== pt) return;
+         const Lt = it(ht);
+         (0, Tt.f)(Lt, this.playerPack) || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
+           pack: Lt,
+           gameSource: null
+         }, !1))
```

#### 41. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1780-L2281` → after: `L320-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L320-L326) · [Before (L1780-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L1780-L2281)

```diff
-   },
-   44046: (ee, Qe, je) => {
-     je.d(Qe, {
-       $: () => We,
-       A: () => Se,
-       B: () => ve,
-       F: () => ce,
-       I: () => ze,
-       M: () => Be,
-       O: () => te,
-       S: () => ge,
-       U: () => ye,
-       Y: () => Ie,
-       c: () => Ye,
-       d: () => oe,
-       f: () => ne,
- ... (486 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.Wr = !0, this.listeners.clear()
+       }
+       async readStored() {
```

#### 42. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2283-L2377` → after: `L328-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L328-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L328-L355) · [Before (L2283-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2283-L2377)

```diff
-           codec: Qe,
-           codecDescription: je,
-           colorSpace: ae,
-           avcCodecInfo: Re,
-           hevcCodecInfo: ne,
-           vp9CodecInfo: Ye,
-           av1CodecInfo: re,
-           proresFormat: oe
-         } = ee;
-         if ("avc" === Qe) {
-           if ((0, Me.M)(null !== ee.avcType), Re) {
-             const Qe = new Uint8Array([Re.avcProfileIndication, Re.profileCompatibility, Re.avcLevelIndication]);
-             return `avc${ee.avcType}.${(0,Me.T)(Qe)}`
-           }
-           if (!je || je.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
-           return `avc${ee.avcType}.${(0,Me.T)(je.subarray(1,4))}`
- ... (79 more removed lines; see GitHub link above)
+           store: tt,
+           warn: pt
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Gt.g)(tt, !0, (tt => {
+           pt("the custom game's texture pack wasn't removed from storage", tt)
+         })).then((tt => {
+           this.takeOneShot(tt)
+         }), (tt => {
+           pt("the custom game's texture pack didn't read: the player's own shows", tt)
+         })), tt.getItem(bt.e, !0).then((tt => {
+           this.takeStoredOwn(tt)
+         }), (tt => {
+           pt("the stored texture pack didn't read: the default pack shows", tt), this.takeStoredOwn(null)
+         }))]), this.update()
+       }
+       takeOneShot(tt) {
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2379` → after: `L357-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L357-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L357-L364) · [Before (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2379)

```diff
-         const Qe = Fe.exec(ee);
+         0 === this.changes ? this.state = pt : this.change(pt, !1)
+       }
+       async update() {
+         const tt = this.playerPack,
+           pt = null === tt || void 0 === tt ? void 0 : tt.metaData.id;
+         if (!tt || !pt || !this.host.fetchLatest || pt === Rt.c || pt === Rt.s.CUSTOM) return;
+         const ht = Rt.w[pt];
+         if (void 0 === ht || tt.metaData.version >= ht) return;
```

#### 44. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2381-L2392` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L366-L369) · [Before (L2381-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2381-L2392)

```diff
-         (0, Me.M)(Qe), je = "u" === Qe[1] ? "unsigned" : "s" === Qe[1] ? "signed" : "float";
-         return {
-           dataType: je,
-           sampleSize: Number(Qe[2]) / 8,
-           littleEndian: "be" !== Qe[3],
-           silentValue: "pcm-u8" === ee ? 128 : 0
-         }
-       },
-       te = ee => ee.startsWith("avc1") || ee.startsWith("avc3") ? "avc" : ee.startsWith("hev1") || ee.startsWith("hvc1") ? "hevc" : "vp8" === ee ? "vp8" : ee.startsWith("vp09") ? "vp9" : ee.startsWith("av01") ? "av1" : Ne.includes(ee) ? "prores" : "mp3" === ee || "mp4a.69" === ee … [truncated]
-       Be = ee => "avc" === ee ? {
-         avc: {
-           format: "avc"
+         try {
+           Lt = it(await this.host.fetchLatest(pt))
+         } catch (At) {
+           return void this.host.warn(`texture pack ${pt} didn't update to version ${ht}`, At)
```

#### 45. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2394-L2396` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L371-L385) · [Before (L2394-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2394-L2396)

```diff
-       } : "hevc" === ee ? {
-         hevc: {
-           format: "hevc"
+         null === Lt || this.Wr || this.playerPack !== tt || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
+           pack: Lt,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Lt) && this.announce())
+       }
+       announce() {
+         const tt = (0, Ut.c)();
+         null !== tt && this.ownAnnouncements.add(tt)
+       }
+       setOwn(tt) {
+         this.playerPack = tt;
+         for (const ht of [...this.ownListeners]) try {
+           ht()
+         } catch (pt) {
+           this.host.warn("a texture pack listener threw", pt)
```

#### 46. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2398-L2401` → after: `L387-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L387-L398) · [Before (L2398-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2398-L2401)

```diff
-       } : {},
-       ze = ee => "aac" === ee ? {
-         aac: {
-           format: "aac"
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(tt) {
+         try {
+           return null === tt ? (await this.host.store.removeItem(bt.e), !0) : await this.host.store.setItem(bt.e, tt)
+         } catch (pt) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", pt), !1
```

#### 47. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2403-L2405` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L400-L404) · [Before (L2403-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2403-L2405)

```diff
-       } : "opus" === ee ? {
-         opus: {
-           format: "opus"
+       }
+       change(tt, pt) {
+         if (!this.Wr) {
+           this.changes++, this.onGamePack = pt, this.state = tt;
+           for (const tt of [...this.listeners.keys()]) this.deliver(tt)
```

#### 48. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2407-L2437` → after: `L406-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L406-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L406-L414) · [Before (L2407-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2407-L2437)

```diff
-       } : {},
-       Le = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ne],
-       Te = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
-       Ue = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
-       qe = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
-       Je = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
-       We = (ee, Qe) => {
-         if (!ee) throw new TypeError("Video chunk metadata must be provided.");
-         if ("object" !== typeof ee) throw new TypeError("Video chunk metadata must be an object.");
-         if (!ee.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
-         if ("object" !== typeof ee.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
-         if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
-         if (!Le.some((Qe => ee.decoderConfig.codec.startsWith(Qe)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
-         if (!Number.isInteger(ee.decoderConfig.codedWidth) || ee.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
-         if (!Number.isInteger(ee.decoderConfig.codedHeight) || ee.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
-         if (void 0 !== ee.decoderConfig.displayAspectWidth && (!Number.isInteger(ee.decoderConfig.displayAspectWidth) || ee.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive … [truncated]
- ... (15 more removed lines; see GitHub link above)
+       }
+       deliver(tt) {
+         if (!this.Wr && this.listeners.has(tt) && this.listeners.get(tt) !== this.state) {
+           this.listeners.set(tt, this.state);
+           try {
+             tt(this.state)
+           } catch (pt) {
+             this.host.warn("a texture pack listener threw", pt)
+           }
```

#### 49. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2869-L3444` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L418-L422) · [Before (L2869-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L2869-L3444)

```diff
-     class Ke extends ae {
-       constructor(ee) {
-         if (super(), !le.m.includes(ee)) throw new TypeError(`Invalid subtitle codec '${ee}'. Must be one of: ${le.m.join(", ")}.`);
-         this._codec = ee
-       }
-     }
-   },
-   44022: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => ae,
-       f: () => Ye,
-       h: () => Me,
-       i: () => ne,
-       k: () => Re,
-       n: () => re
-     });
- ... (560 more removed lines; see GitHub link above)
+     async function ft(tt, pt, ht) {
+       const Lt = (0, Gt.c)(await ht.fetchPack(pt));
+       if (null !== Lt) return {
+         pack: Lt,
+         key: pt
```

#### 50. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3446-L3550` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L424-L430) · [Before (L3446-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L3446-L3550)

```diff
-     let zQ, LQ = 1;
-     const TQ = new Map,
-       UQ = new Map,
-       qQ = () => "undefined" === typeof window,
-       JQ = () => {
-         const ee = new Map,
-           Qe = new Map;
-         self.onmessage = je => {
-           const le = je.data;
-           switch (le.type) {
-             case "set-timeout": {
-               const Qe = setTimeout((() => {
-                 ee.delete(le.timerId), self.postMessage({
-                   type: "fire",
-                   timerId: le.timerId
-                 })
- ... (89 more removed lines; see GitHub link above)
+       const Rt = await ht.packKey(tt);
+       if (null === Rt) return null;
+       const At = (0, Gt.c)(await ht.fetchPack(Rt));
+       if (null === At) throw new Error(`no texture pack at ${Rt}`);
+       return {
+         pack: At,
+         key: Rt
```

#### 51. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3553-L3597` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L433-L435) · [Before (L3553-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L3553-L3597)

```diff
-     const bQ = ee => null !== ee && "object" === typeof ee && Object.getPrototypeOf(ee) === Object.prototype && Object.values(ee).every((ee => "string" === typeof ee))
-   },
-   44030: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Wj,
-       h: () => Cj,
-       j: () => Jj,
-       k: () => Uj,
-       n: () => Ij
-     });
-     var le = je(44036),
-       Me = je(44046);
-     var ae;
-     ! function(ee) {
-       ee[ee.FrameCount = 1] = "FrameCount", ee[ee.FileSize = 2] = "FileSize", ee[ee.Toc = 4] = "Toc"
-     }(ae || (ae = {}));
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Kt(tt) {
+       return null === tt || tt.metaData.id === Rt.c
```

#### 52. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3599-L3632` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L437-L440) · [Before (L3599-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L3599-L3632)

```diff
-     const re = (ee, Qe) => {
-         if (ee.filePos < ee.start || ee.filePos + Qe > ee.end) throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Qe}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       oe = (ee, Qe) => {
-         re(ee, Qe);
-         const je = ee.bytes.subarray(ee.bufferPos, ee.bufferPos + Qe);
-         return ee.bufferPos += Qe, je
-       };
-     var Ke, ie;
-     ! function(ee) {
-       ee[ee.Unsynchronisation = 128] = "Unsynchronisation", ee[ee.ExtendedHeader = 64] = "ExtendedHeader", ee[ee.ExperimentalIndicator = 32] = "ExperimentalIndicator", ee[ee.Footer = 16] = "Footer"
-     }(Ke || (Ke = {})),
-     function(ee) {
-       ee[ee.ISO_8859_1 = 0] = "ISO_8859_1", ee[ee.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ee[ee.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ee[ee.UTF_8 = 3] = "UTF_8"
-     }(ie || (ie = {}));
-     var Ae = je(44022);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function it(tt) {
+       const pt = (0, Gt.c)(tt);
+       return Kt(pt) ? null : pt
```

#### 53. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3634-L3684` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L442-L448) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L3634-L3684)

```diff
-     var fe = je(44053),
-       Ne = je(44040);
-     var Pe = je(44073),
-       me = je(44064);
-     class pe {
-       constructor(ee) {
-         this.writer = ee, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(ee) {
-         this.helperView.setUint32(0, ee, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(ee) {
-         this.helperView.setUint32(0, Math.floor(ee / 2 ** 32), !1), this.helperView.setUint32(4, ee, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(ee) {
-         for (let Qe = 0; Qe < ee.length; Qe++) this.helperView.setUint8(Qe % 8, ee.charCodeAt(Qe)), Qe % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function qt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.e;
+       if (null === tt.pack) return null;
+       const {
+         packAssets: Lt
+       } = await Promise.all([ht.e(267), ht.e(58)]).then((() => ht(68653)));
+       return Lt(tt, pt)
```

#### 54. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3686-L8303` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/265.js#L450-L457) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/265.js#L3686-L8303)

```diff
-     const ce = new Uint8Array(8),
-       ve = new DataView(ce.buffer),
-       Se = ee => [(ee % 256 + 256) % 256],
-       he = ee => (ve.setUint16(0, ee, !1), [ce[0], ce[1]]),
-       Ge = ee => (ve.setInt16(0, ee, !1), [ce[0], ce[1]]),
-       Fe = ee => (ve.setUint32(0, ee, !1), [ce[1], ce[2], ce[3]]),
-       ge = ee => (ve.setUint32(0, ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
-       te = ee => (ve.setInt32(0, ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
-       Be = ee => (ve.setUint32(0, Math.floor(ee / 2 ** 32), !1), ve.setUint32(4, ee, !1), [ce[0], ce[1], ce[2], ce[3], ce[4], ce[5], ce[6], ce[7]]),
-       ze = ee => (ve.setInt32(0, Math.floor(ee / 2 ** 32), !1), ve.setUint32(4, ee, !1), [ce[0], ce[1], ce[2], ce[3], ce[4], ce[5], ce[6], ce[7]]),
-       Le = ee => (ve.setInt16(0, 256 * ee, !1), [ce[0], ce[1]]),
-       Te = ee => (ve.setInt32(0, 65536 * ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
-       Ue = ee => (ve.setInt32(0, 2 ** 30 * ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
-       qe = (ee, Qe) => {
-         const je = [];
-         let le = ee;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function ot(tt) {
+       const pt = (0, bt.w)();
+       return null === pt ? () => {} : (pt.onmessage = pt => {
+         tt.readPlayerPack((0, Ut.f)(pt.data))
+       }, () => {
+         pt.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   45601: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       default: () => ae
+   37652: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => ft,
+       h: () => rt,
+       k: () => it,
+       o: () => bt,
+       r: () => Ut,
+       s: () => At,
+       w: () => Kt,
+       A: () => Tt,
+       D: () => Ot,
+       F: () => Gt,
+       I: () => mt
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L9` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L18-L34) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L8-L9)

```diff
-     var le = je(39308),
-       Me = je.n(le);
+     const Lt = 1179937895,
+       Rt = 1313821514;
+     class At extends Error {
+       constructor(tt) {
+         super(`GLB refused: it ${tt}`), this.reason = tt, this.name = "GlbRefused"
+       }
+     }
+     class bt extends Error {
+       constructor(tt) {
+         super(tt), this.name = "GlbError"
+       }
+     }
+     class Ut extends bt {
+       constructor(tt, pt, ht) {
+         super(`fetching ${tt} failed: ${0===pt?ht:`${pt} ${ht}`}`), this.status = pt
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L11-L12` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L36-L37) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L11-L12)

```diff
-     function ae() {
-       return Me()('/*! For license information please see replayMoments.worker.bf319d30.worker.js.LICENSE.txt */\n(()=>{var ee={12:(ee,Qe,je)=>{var le=je(14),Me=je(28);ee.exports={Protocol:le.Service,assemble:le.assembleProtocol},Me.copyOwnProperties(le,ee.exports)},14:(ee,Qe,je) … [truncated]
+     function Gt(tt) {
+       return Reflect.get(tt, "scene")
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L15-L17` → after: `L150-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L150-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L150-L185) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L15-L17)

```diff
-   39308: ee => {
-     ee.exports = function(ee, Qe, je, le) {
-       var Me = self || window;
+   37640: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       packDisplayName: () => ft,
+       packModelMessage: () => Kt,
+       packModelSummary: () => qt,
+       refusedPackModels: () => it
+     });
+     var Lt = ht(37643),
+       Rt = ht(37652);
+     const At = "DRACO",
+       bt = 0,
+       Ut = 1,
+       Gt = 0,
+       et = 1,
+       kt = 32768;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L19-L24` → after: `L187-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L187-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L187-L227) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L19-L24)

```diff
-         try {
-           var ae;
-           try {
-             ae = new Me.Blob([ee])
-           } catch (re) {
-             (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
+         for (let tt = 0; tt < At.length; tt++)
+           if (Lt() !== At.charCodeAt(tt)) return null;
+         const pt = Lt(),
+           Tt = Lt(),
+           Ot = Lt(),
+           rt = Lt(),
+           ft = Lt() | Lt() << 8;
+         if (2 !== pt) return null;
+         0 !== (ft & kt) && function(tt, pt, ht) {
+           const Lt = () => {
+               pt(ht())
+             },
+             Rt = () => {
+               let ht = 1,
+                 Rt = !0;
+               for (; ht > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L33-L35` → after: `L230-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L230-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/266.js#L230-L262) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/266.js#L33-L35)

```diff
-       } catch (re) {
-         if (!le) throw Error("Inline worker is not supported");
-         return new Me[Qe](le, je)
+         if (rt !== et) return null;
+         Lt(), Tt < 2 && mt();
+         const it = mt();
+         return {
+           faces: mt(),
+           vertices: it,
+           minor: Tt
+         }
+       } catch {
+         return null
+       }
+     }
+ 
+     function Tt(tt, pt, ht) {
+       var Lt, Rt;
+       if (null === (Lt = null === (Rt = tt.extensionsUsed) || void 0 === Rt ? void 0 : Rt.includes("KHR_draco_mesh_compression")) || void 0 === Lt || !Lt) return null;
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L4-L7)

```diff
-   57341: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       loadGlbAsset: () => gQ,
-       loadGlbTree: () => FQ
+   37643: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => dt,
+       f: () => st,
+       h: () => Xt
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9-L15` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L10) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L9-L15)

```diff
-     var le = je(41789),
-       Me = je(799),
-       ae = je(1432);
- 
-     function Re(ee) {
-       return (0, Me.isThroughDiscordProxy)() ? `https://${ae.c.discordDomain}/${ee.href}` : ee.href
-     }
+     var Lt = ht(37652);
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L17-L52` → after: `L12-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L12-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L12-L56) · [Before (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L17-L52)

```diff
-       scriptUrl: Re(new je.U(je(57348))),
-       wasmBinaryUrl: Re(new je.U(je(57354)))
-     };
-     var Ye = je(3003),
-       re = je(39308),
-       oe = je.n(re);
- 
-     function Ke() {
-       return oe()('(()=>{class ee extends Error{}function Qe(Qe,je){const le=Qe._malloc(je);if(0===le)throw new ee(`Draco: the decoder\'s heap refused ${je} bytes`);return le}function je(je,le,Me,ae){let Re=null,ne=null,Ye=null;try{Re=new je.Decoder,ne=new je.DecoderBuffer,ne.Ini … [truncated]
-     }
-     var ie = je(117),
-       Ae = je(5958),
-       we = je(976);
-     const fe = 2;
-     const Ne = 1e3;
-     let Pe = null,
- ... (20 more removed lines; see GitHub link above)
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
+       At = {
+         items: 1024,
+         perFile: 1024,
+         surfaces: 256,
+         few: 64,
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L54-L118` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L58-L67) · [Before (L54-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L54-L118)

```diff
-         return new Promise(((Qe, le) => {
-           const Me = new Ke;
-           Me.onerror = ee => {
-             Me.onmessage = null, Me.onerror = null, Me.terminate(), le(new Error("Draco: the decode worker failed to start" + (ee.message ? `: ${ee.message}` : " (its script did not load)")))
-           }, Me.onmessage = ee => {
-             let {
-               data: je
-             } = ee;
-             Me.onmessage = null, Me.onerror = null, "initDone" === je.id ? Qe(Me) : (Me.terminate(), le(new Error(`Draco: ${"initError"===je.id?je.message:"the worker did not start"}`)))
-           };
-           const ae = je.slice().buffer,
-             Re = {
-               id: "init",
-               url: ee,
-               wasmBinary: ae
-             };
- ... (49 more removed lines; see GitHub link above)
+         return pt
+       }))),
+       rt = {
+         1: "line",
+         2: "line loop",
+         3: "line strip",
+         5: "triangle strip",
+         6: "triangle fan"
+       },
+       ft = 5126;
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L121-L136` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L70) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L121-L136)

```diff
-       const Qe = pe.find((ee => !ee.busy));
-       if (Qe) ge(Qe, ee);
-       else {
-         if (he ??= (0, Ae.e)() ? 1 : function(ee, Qe) {
-             const je = ee ? Math.max(1, Math.min(Math.floor(.5 * ee), 4)) : 1;
-             return Qe ? Math.min(je, fe) : je
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ie.isMobile)()), pe.length < he) {
-           const Qe = {
-             worker: Ge(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return pe.push(Qe), Se.mostWorkers = Math.max(Se.mostWorkers, pe.length), void ge(Qe, ee)
-         }
-         ce.push(ee)
-       }
+       return tt.toLocaleString("en-US")
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L140-L339` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L74) · [Before (L140-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L140-L339)

```diff
-       return new Promise(((le, Me) => {
-         te({
-           data: new Int8Array(ee.buffer, ee.byteOffset, ee.byteLength).slice(),
-           attributeIds: Qe,
-           expected: je,
-           resolve: le,
-           reject: Me
-         })
-       }))
-     }
-     var ze = je(41231),
-       Le = je(41238),
-       Te = je(37339),
-       Ue = je(37330);
-     const qe = {
-       index: -1,
- ... (184 more removed lines; see GitHub link above)
+       return tt > pt ? `has ${Kt(tt)} ${ht} (the limit is ${Kt(pt)})` : null
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L366-L368` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L78) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L366-L368)

```diff
-       var je;
-       const le = null !== (je = Ce.get(ee)) && void 0 !== je ? je : Qe(ee);
-       return Ce.set(ee, le), le
+       return Number.isInteger(tt) && tt >= 0 && tt < (null !== pt && void 0 !== pt ? pt : 0)
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L372-L376` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L82) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L372-L376)

```diff
-       const Qe = ee.bufferView,
-         je = 5125 === ee.componentType ? Uint32Array : Uint16Array,
-         le = Qe.bytes.buffer,
-         Me = Qe.bytes.byteOffset + (ee.byteOffset || 0);
-       return Me % je.BYTES_PER_ELEMENT !== 0 ? new je(le.slice(Me, Me + ee.count * je.BYTES_PER_ELEMENT), 0) : new je(le, Me, ee.count)
+       return Number.isInteger(tt) && tt >= 0
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L380-L388` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L86) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L380-L388)

```diff
-       if (ee.min && ee.max) return [new Float64Array(ee.min), new Float64Array(ee.max)];
-       const je = Qe.find((ee => {
-           let {
-             kind: Qe
-           } = ee;
-           return "position" === Qe
-         })),
-         le = je ? (0, Le.f)(je, ee.count) : new Float32Array(0);
-       return (0, Le.o)(le.length / 3, ((ee, Qe) => le[3 * ee + Qe]))
+       return void 0 !== tt && (!Array.isArray(tt) || tt.length > pt)
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L432-L456` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L90) · [Before (L432-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L432-L456)

```diff
-       const je = Qe.attributes.map((ee => {
-         let {
-           kind: Qe,
-           data: je,
-           size: le,
-           byteOffset: Me,
-           byteStride: ae,
-           normalized: Re
-         } = ee;
-         return {
-           kind: Qe,
-           data: je,
-           offset: Me,
-           stride: ae,
-           components: le,
-           glType: 5120 + be.indexOf(je.constructor),
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt && Object.keys(tt).length > pt
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L460-L461` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L94-L95) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L460-L461)

```diff
-       const Qe = ee.lastIndexOf("/");
-       return Qe < 0 ? "" : ee.substring(0, Qe + 1)
+       var pt;
+       return `${tt.normalized?"normalized ":""}${null!==(pt=Lt.h[tt.componentType])&&void 0!==pt?pt:tt.componentType} ${tt.type}`
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L465-L484` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L99-L101) · [Before (L465-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L465-L484)

```diff
-       return ee.name || `node${ee.index}`
-     }
-     const xe = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       Ee = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       Ve = {
-         9728: 1,
-         9729: 7,
- ... (4 more removed lines; see GitHub link above)
+       const pt = pt => {
+         var ht;
+         return null !== (ht = tt[pt]) && void 0 !== ht ? ht : -1
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L486-L490` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L103) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L486-L490)

```diff
- 
-     function ue(ee) {
-       var Qe, je, le, Me;
-       const ae = null !== (Qe = ee.minFilter) && void 0 !== Qe ? Qe : 9987;
-       return 9729 === (null !== (je = ee.magFilter) && void 0 !== je ? je : 9729) ? null !== (le = Ee[ae]) && void 0 !== le ? le : 3 : null !== (Me = Ve[ae]) && void 0 !== Me ? Me : 4
+       return 255 === pt(0) && 216 === pt(1) ? "JPEG" : 82 === pt(0) && 73 === pt(1) && 87 === pt(8) && 69 === pt(9) ? "WebP" : 171 === pt(0) && 75 === pt(1) && 84 === pt(2) && 88 === pt(3) ? "KTX2" : "non-PNG"
```

#### 14. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L498-L499` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L107) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L498-L499)

```diff
-       var Qe;
-       return null !== (Qe = Ze[null !== ee && void 0 !== ee ? ee : 10497]) && void 0 !== Qe ? Qe : 1
+       return tt.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((pt, ht) => tt[ht] === pt)) && 73 === tt[12] && 72 === tt[13] && 68 === tt[14] && 82 === tt[15]
```

#### 15. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L503` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L111) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L503)

```diff
-       return 9728 === ee.minFilter || 9729 === ee.minFilter
+       return /^[aeiou]/i.test(tt) ? `an ${tt}` : `a ${tt}`
```

#### 16. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L507-L513` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L115-L116) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L507-L513)

```diff
-       var Qe, je, le;
-       const Me = Float64Array.from(null !== (Qe = ee.scale) && void 0 !== Qe ? Qe : [1, 1, 1]);
-       return ee.hasCamera && (Me[0] = -1), {
-         translation: Float64Array.from(null !== (je = ee.translation) && void 0 !== je ? je : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (le = ee.rotation) && void 0 !== le ? le : [0, 0, 0, 1]),
-         scale: Me
-       }
+       const pt = tt.byteStride;
+       return void 0 === pt || Number.isInteger(pt) && pt >= 4 && pt <= 252 && pt % 4 === 0
```

#### 17. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L516-L795` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L119-L124) · [Before (L516-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L516-L795)

```diff
-     function jQ(ee, Qe) {
-       let {
-         translation: je,
-         rotation: le,
-         scale: Me
-       } = ee;
-       const ae = new Float32Array(16);
-       return (0, ze.e)(Me, 0, le, 0, je, 0, ae), Qe && (0, ze.n)(ae, Qe, 0, ae), ae
-     }
-     class lQ {
-       constructor(ee, Qe, je, le) {
-         this.model = ee, this.decode = Qe, this.fileInfo = je, this.uniqueRootUrl = le, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const Me = new Set,
-           ae = (Qe, je) => {
-             const le = ee.nodes[Qe];
-             if (this.parents.has(le)) throw new Te.k(`/nodes/${Qe}: Invalid recursive node hierarchy`);
- ... (264 more removed lines; see GitHub link above)
+     function jt(tt, pt, ht) {
+       var Lt, Rt;
+       const At = null === (Lt = tt.bufferViews) || void 0 === Lt ? void 0 : Lt[ht];
+       if (!At || !pt || 0 !== At.buffer) return null;
+       const bt = null !== (Rt = At.byteOffset) && void 0 !== Rt ? Rt : 0;
+       return !ot(bt) || !ot(At.byteLength) || bt + At.byteLength > pt.byteLength ? null : pt.subarray(bt, bt + At.byteLength)
```

#### 18. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L806-L809` → after: `L128-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L128-L139) · [Before (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L806-L809)

```diff
-       ee.metadata = ee.metadata || {};
-       const je = ee._internalMetadata = ee._internalMetadata || {},
-         le = je.Rk = je.Rk || {};
-       (le.pointers = le.pointers || []).push(Qe)
+       var ht, Rt, At;
+       const bt = Lt.w[pt.type],
+         Ut = Lt.d[pt.componentType];
+       if (!bt || !Ut || !Number.isInteger(pt.count) || pt.count < 0) return !1;
+       if (void 0 === pt.bufferView) return !0;
+       const Gt = null === (ht = tt.bufferViews) || void 0 === ht ? void 0 : ht[pt.bufferView],
+         et = null !== (Rt = pt.byteOffset) && void 0 !== Rt ? Rt : 0;
+       if (!Gt || !ot(et) || et % Ut !== 0) return !1;
+       const kt = bt * Ut,
+         mt = null !== (At = Gt.byteStride) && void 0 !== At ? At : kt;
+       if (mt < kt) return !1;
+       return (0 === pt.count ? 0 : et + mt * (pt.count - 1) + kt) <= Gt.byteLength
```

#### 19. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L812-L816` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L142-L143) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L812-L816)

```diff
-     function cQ(ee, Qe) {
-       if (Qe && Object.keys(Qe).length > 0) {
-         const je = ee.metadata = ee.metadata || {};
-         (je.Rk = je.Rk || {}).extras = Qe
-       }
+     function Xt(tt) {
+       return tt > Rt.fileBytes ? `is ${(tt/bt).toFixed(1)} MiB (the limit is ${Rt.fileBytes/bt} MiB)` : null
```

#### 20. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L820-L833` → after: `L147-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L147-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L147-L212) · [Before (L820-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L820-L833)

```diff
-       Qe.position = ee.translation ? AQ.Qf.FromArray(ee.translation) : AQ.Qf.Zero(), Qe.rotationQuaternion = ee.rotation ? AQ.Quaternion.FromArray(ee.rotation) : AQ.Quaternion.Identity(), Qe.JK = ee.scale ? AQ.Qf.FromArray(ee.scale) : AQ.Qf.One()
-     }
-     class SQ {
-       constructor(ee, Qe) {
-         if (this.KN = ee, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Qe) {
-           const Qe = ee.Dw(),
-             je = ee.sE.add((() => {
-               this.dispose()
-             })),
-             le = Qe.Zw.add((() => {
-               for (const ee of [...this.geometries, ...this.meshes, ...this.textures]) ee._rebuild()
-             }));
-           this.release = () => {
-             ee.sE.remove(je), Qe.Zw.remove(le)
+       try {
+         return function(tt, pt) {
+           var ht, bt, mt, Kt, ot, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt;
+           const Nt = Array.isArray(tt.extensionsUsed) && tt.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(tt, pt) {
+               var ht, Lt;
+               const {
+                 items: Rt,
+                 perFile: bt,
+                 surfaces: Ut,
+                 few: Gt,
+                 bounds: et,
+                 attributeMembers: kt
+               } = At;
+               if (It(tt.extensionsRequired, Gt) || It(tt.animations, 1 / 0) || It(tt.skins, 1 / 0)) return !0;
+               if (null !== (ht = tt.animations) && void 0 !== ht && ht.length || null !== (Lt = tt.skins) && void 0 !== Lt && Lt.length) return !1;
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L835-L898` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L214-L221) · [Before (L835-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L835-L898)

```diff
-         }
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const ee of this.meshes) this.KN.dRe(ee);
-           for (const ee of this.materials) this.KN.addMaterial(ee);
-           for (const ee of this.geometries) this.KN.addGeometry(ee);
-           for (const ee of this.transformNodes) this.KN.addTransformNode(ee);
-           for (const ee of this.textures) this.KN.addTexture(ee)
-         }
-       }
-       dispose() {
- ... (48 more removed lines; see GitHub link above)
+           if (null !== (mt = tt.animations) && void 0 !== mt && mt.length) return "has animations";
+           if (null !== (Kt = tt.skins) && void 0 !== Kt && Kt.length) return "uses skins";
+           const Vt = null !== (ot = tt.buffers) && void 0 !== ot ? ot : [];
+           for (const [Lt, Rt] of Vt.entries()) {
+             if (void 0 !== Rt.uri) return Gt;
+             if (Lt > 0 || !pt) return Ut
+           }
+           for (const [Lt, Rt] of(null !== (ct = tt.bufferViews) && void 0 !== ct ? ct : []).entries()) {
```

#### 22. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L900-L902` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L223) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L900-L902)

```diff
-             ae.meshes.push(Qe);
-             const ee = Qe.geometry;
-             ee && !ae.geometries.includes(ee) && ae.geometries.push(ee)
+             if (!jt(tt, pt, Lt) || !Ct(Rt)) return Ut
```

#### 23. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L904-L925` → after: `L225-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L225-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L225-L248) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L904-L925)

```diff
-         }
-       }
-       createRoot() {
-         const ee = this.node("__root__", !0);
-         this.root = ee, ee.sG(!1), this.KN.useRightHandedSystem || vQ(xe, ee)
-       }
-       loadScene() {
-         const ee = [];
-         for (const Qe of this.asset.model.rootNodes) ee.push(this.loadNode(this.asset.model.nodes[Qe], (ee => {
-           ee.parent = this.root
-         })));
-         return ee.push(Promise.resolve()), Promise.all(ee).then((() => {}))
-       }
-       loadNode(ee, Qe) {
-         const je = `/nodes/${ee.index}`,
-           le = [],
- ... (6 more removed lines; see GitHub link above)
+           const zt = null !== (Xt = tt.accessors) && void 0 !== Xt ? Xt : [];
+           for (const Lt of zt) {
+             if (void 0 !== Lt.sparse) return "uses sparse accessors";
+             const pt = Number.isInteger(Lt.count) ? it(Lt.count, Rt.accessorElements, "elements in an accessor") : null;
+             if (pt) return pt;
+             if (!lt(tt, Lt)) return Ut
+           }
+           const Et = null !== (st = tt.scenes) && void 0 !== st ? st : [];
+           if (1 !== Et.length) return `has ${Et.length} scenes`;
+           const St = (0, Lt.F)(tt);
+           if (void 0 !== St && 0 !== St) return Ut;
+           const Jt = null !== (dt = tt.nodes) && void 0 !== dt ? dt : [],
+             tp = null !== (Wt = tt.meshes) && void 0 !== Wt ? Wt : [],
+             pp = null !== (ut = tt.materials) && void 0 !== ut ? ut : [],
+             hp = null !== (Pt = tt.textures) && void 0 !== Pt ? Pt : [],
+             Lp = null !== (gt = tt.images) && void 0 !== gt ? gt : [],
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L927-L942` → after: `L250-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L250-L255) · [Before (L927-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L927-L942)

```diff
-             for (const Qe of ee.children) le.push(this.loadNode(this.asset.model.nodes[Qe], (ee => {
-               ee.parent = Me
-             })));
-             (je => {
-               cQ(je, ee.extras), Qe(je)
-             })(Me)
-           };
-         if (null === ee.mesh) {
-           const Qe = this.node(Xe(ee), !1);
-           this.nodeObjects.set(ee.index, Qe), Me(Qe)
-         } else {
-           const Qe = this.asset.model.meshes[ee.mesh];
-           le.push(this.loadMesh(`/meshes/${Qe.index}`, ee, Qe, Me))
-         }
-         return Promise.all(le).then((() => {
-           for (const je of null !== (Qe = this.nodePrimitives.get(ee.index)) && void 0 !== Qe ? Qe : []) {
+           const Up = new Set,
+             Gp = tt => {
+               var pt;
+               return !Up.has(tt) && (Up.add(tt), (null !== (pt = Jt[tt].children) && void 0 !== pt ? pt : []).every(Gp))
+             };
+           for (const Lt of null !== (ep = Et[0].nodes) && void 0 !== ep ? ep : []) {
```

#### 25. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L944` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L257) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L944)

```diff
-             rQ(je)
+             if (!qt(Lt, Jt.length) || Ap.has(Lt) || !Gp(Lt)) return Ut
```

#### 26. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L946-L973` → after: `L259-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L259-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L259-L279) · [Before (L946-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L946-L973)

```diff
-           return this.nodeObjects.get(ee.index)
-         }))
-       }
-       loadMesh(ee, Qe, je, le) {
-         const Me = [],
-           ae = Xe(Qe);
-         if (1 === je.primitives.length) {
-           const le = je.primitives[0];
-           Me.push(this.loadPrimitive(`${ee}/primitives/${le.index}`, ae, le, (ee => {
-             this.nodeObjects.set(Qe.index, ee), this.nodePrimitives.set(Qe.index, [ee])
-           })))
-         } else {
-           const le = this.node(ae, !1);
-           this.nodeObjects.set(Qe.index, le);
-           const Re = [];
-           this.nodePrimitives.set(Qe.index, Re);
- ... (12 more removed lines; see GitHub link above)
+           for (const Lt of Jt) {
+             if (void 0 !== Lt.matrix) return "uses node matrices";
+             if (void 0 !== Lt.skin) return "uses skins";
+             if (void 0 !== Lt.weights) return "uses morph targets";
+             if (void 0 !== Lt.mesh && !qt(Lt.mesh, tp.length)) return Ut;
+             const tt = [
+               [Lt.translation, 3],
+               [Lt.rotation, 4],
+               [Lt.scale, 3]
+             ];
+             for (const [pt, ht] of tt)
+               if (void 0 !== pt && (!Array.isArray(pt) || pt.length !== ht || !pt.every((tt => Number.isFinite(tt))))) return Ut
+           }
+           let kp = -1,
+             mp = 0,
+             Tp = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L975-L1019` → after: `L281-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L281-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L281-L374) · [Before (L975-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L975-L1019)

```diff
-               const le = ee;
-               ae.replaceModel(le, Int32Array.of(0, null !== (Qe = null === (je = le.indexData) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : le.vertexCount, 0, le.vertexCount))
-             } else this.create((() => (ee.applyToMesh(ae), ee)))
-           }))), this.materials) {
-           const ee = 0 === je.mode ? fQ.e.PointListDrawMode : fQ.e.TriangleFillMode,
-             Qe = null === je.material ? null : this.asset.model.materials[je.material];
-           Me.push(this.loadMaterial(Qe, ee, (ee => {
-             ae.material = ee
-           })))
-         }
-         return pQ(ae, ee), le(ae), Promise.all(Me).then((() => ae))
-       }
-       loadMaterial(ee, Qe, je) {
-         var le;
-         const Me = `${null!==(le=null===ee||void 0===ee?void 0:ee.index)&&void 0!==le?le:"default"}:${Qe}`;
-         let ae = this.materialData.get(Me);
- ... (29 more removed lines; see GitHub link above)
+               const Rt = null !== (rp = ht.mode) && void 0 !== rp ? rp : 4;
+               var Kp;
+               if (4 !== Rt && 0 !== Rt) return `uses ${null!==(Kp=rt[Rt])&&void 0!==Kp?Kp:`mode ${Rt}`} primitives`;
+               if (void 0 !== ht.targets) return "uses morph targets";
+               if (void 0 !== ht.material && !qt(ht.material, pp.length)) return Ut;
+               const At = Nt ? null === (fp = ht.extensions) || void 0 === fp ? void 0 : fp.KHR_draco_mesh_compression : void 0;
+               if (At) {
+                 if (4 !== Rt) return "uses Draco-compressed points";
+                 if (!jt(tt, pt, At.bufferView) || "object" !== typeof At.attributes) return Ut
+               }
+               const bt = ht.attributes;
+               if ("object" !== typeof bt || null === bt) return Ut;
+               if (void 0 === bt.POSITION) return "has a primitive with no positions";
+               if (!qt(bt.POSITION, zt.length)) return Ut;
+               const Gt = zt[bt.POSITION].count;
+               for (const [tt, pt] of Object.entries(bt)) {
+ ... (78 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1021-L1026` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L376-L379) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L1021-L1026)

```diff
-           cQ(Re, ee.extras), pQ(Re, Qe)
-         }
-         return this.tree.materials.push(Re), {
-           material: Re,
-           promise: ne
-         }
+           return null
+         }(tt, pt)
+       } catch {
+         return Ut
```

#### 29. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1030-L1061` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L383-L385) · [Before (L1030-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L1030-L1061)

```diff
-     function GQ() {
-       iQ.d.dracoDecodes = Se.decodes, iQ.d.dracoWorkersStarted = Se.workersStarted, iQ.d.dracoMostWorkers = Se.mostWorkers
-     }
-     async function FQ(ee, Qe, je, Me, ae) {
-       try {
-         return await async function(ee, Qe, je, Me, ae, Re) {
-           var ne;
-           let Ye;
-           const re = null === (ne = (0, PQ.i)()) || void 0 === ne ? void 0 : ne.CK,
-             oe = null !== re && void 0 !== re && re.hf && Qe === re.yE() ? re : null,
-             Ke = ae && !oe;
-           return await MQ(ee, Qe, je, Me, le.d, (ee => (Ye = new SQ(Qe, Ke), new hQ(ee, Qe, Ye, Ke, new oQ(Qe, Me), Re, oe).load())), !ae), Ye
-         }(ee, Qe, je, Be, Me, ae)
-       } finally {
-         GQ()
-       }
- ... (16 more removed lines; see GitHub link above)
+     function dt(tt) {
+       const pt = Xt(tt.byteLength);
+       if (pt) return pt;
```

#### 30. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1063-L1076` → after: `L387-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L387-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L387-L391) · [Before (L1063-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L1063-L1076)

```diff
-         try {
-           var ae;
-           try {
-             ae = new Me.Blob([ee])
-           } catch (re) {
-             (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
-           }
-           var Re = Me.URL || Me.webkitURL,
-             ne = Re.createObjectURL(ae),
-             Ye = new Me[Qe](ne, je);
-           return Re.revokeObjectURL(ne), Ye
-         } catch (re) {
-           return new Me[Qe]("data:application/javascript,".concat(encodeURIComponent(ee)), je)
-         }
+         const {
+           json: pt,
+           bin: ht
+         } = (0, Lt.I)(tt);
+         return st(pt, ht)
```

#### 31. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1078-L1079` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/267.js#L393-L394) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/267.js#L1078-L1079)

```diff
-         if (!le) throw Error("Inline worker is not supported");
-         return new Me[Qe](le, je)
+         if (ht instanceof Lt.s) return ht.reason;
+         throw ht
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   57363: (ee, Qe, je) => {
+   37657: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/268.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/268.js#L6)

```diff
-       default: () => ae
+       animatedBlockTextures: () => Gt,
+       armourAtlasUrl: () => bt,
+       averageColors: () => et,
+       blockAtlasUrls: () => At,
+       blockAtlasWidth: () => Lt,
+       buildHash: () => mt,
+       builtTextureIndexFingerprint: () => kt,
+       imagesPerAtlas: () => Rt,
+       outputHash: () => Tt,
+       rotatedBlockTextures: () => Ut
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L37` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/268.js#L17-L11103) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/268.js#L8-L37)

```diff
-     var le = je(39308),
-       Me = je.n(le);
- 
-     function ae() {
-       return Me()('/*! For license information please see pj3onf.procGen.worker.4f03e174.worker.js.LICENSE.txt */\n(()=>{var ee={77:ee=>{const Qe="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,je=()=>Qe.now(),le=ee=>ee===1/0||(ee= … [truncated]
-     }
-   },
-   39308: ee => {
-     ee.exports = function(ee, Qe, je, le) {
-       var Me = self || window;
-       try {
-         try {
-           var ae;
-           try {
-             ae = new Me.Blob([ee])
-           } catch (re) {
- ... (14 more removed lines; see GitHub link above)
+     const Lt = 8,
+       Rt = [256, 256, 256, 256, 256, 256, 130],
+       At = [ht(37659), ht(37661), ht(37665), ht(37669), ht(37671), ht(37676), ht(37681)],
+       bt = ht(37690),
+       Ut = {
+         "alloy_kiln_top[rot[1": ht(37699),
+         "alloy_kiln_top[rot[2": ht(37708),
+         "alloy_kiln_top[rot[3": ht(37711),
+         "alloy_kiln_top[rot[4": ht(37715),
+         "auto_bench_top[rot[1": ht(37721),
+         "auto_bench_top[rot[2": ht(37728),
+         "auto_bench_top[rot[3": ht(37734),
+         "auto_bench_top[rot[4": ht(37737),
+         "belt_tunnel_exit_top[rot[1": ht(37743),
+         "belt_tunnel_exit_top[rot[2": ht(37748),
+         "belt_tunnel_exit_top[rot[3": ht(37757),
+ ... (11071 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   57371: (ee, Qe, je) => {
+   39647: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/269.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/269.js#L6)

```diff
-       default: () => ae
+       WasmTextureWorker: () => qt
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/269.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/269.js#L8)

```diff
-     var le = je(39308),
+     var Lt = ht(709),
+       Rt = ht(5584),
+       At = ht(39649),
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L12` → after: `L14-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L14-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/269.js#L14-L301) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/269.js#L12)

```diff
-       return Me()('(()=>{var ee={13:(ee,Qe,je)=>{ee.exports=je.p+"static/media/zstdDecodeWorker.388a996b5f4a60423415.js"},22:(ee,Qe,je)=>{ee.exports=je.p+"static/media/bloxd_wasm_bg.5f8c972450ecfb7d4d0f.wasm"},24:(ee,Qe,je)=>{ee.exports=je.p+"static/media/bloxd_wasm_textures_bg.e … [truncated]
+       return bt()('(()=>{var tt={d:(pt,ht)=>{for(var Lt in ht)tt.o(ht,Lt)&&!tt.o(pt,Lt)&&Object.defineProperty(pt,Lt,{enumerable:!0,get:ht[Lt]})},o:(tt,pt)=>Object.prototype.hasOwnProperty.call(tt,pt),r:tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t … [truncated]
+     }
+     var Gt = ht(39658),
+       et = ht(5619),
+       kt = ht(5642),
+       mt = ht(5633),
+       Tt = ht(5593);
+ 
+     function Ot(tt) {
+       return "" === tt ? [] : tt.split("\0")
+     }
+ 
+     function rt(tt) {
+       if ("" !== tt)
+         for (const pt of tt.split("\n")) console.error(pt)
+     }
+ ... (272 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L15` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/269.js#L304) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/269.js#L15)

```diff
-   39308: ee => {
+   39649: tt => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L11` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L5-L8) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L4-L11)

```diff
-   39710: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ne
-     });
-     const le = 1 << 20,
-       Me = 1 << 21,
-       ae = 1024,
-       Re = 2048;
+   44250: (tt, pt, ht) => {
+     function Lt() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L17` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L10-L37) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L13-L17)

```diff
-     function ne(ee, Qe, je) {
-       const ne = ee + le,
-         Ye = Qe + ae,
-         re = je + le;
-       return ne < 0 || ne >= Me || re < 0 || re >= Me || Ye < 0 || Ye >= Re ? -1 : (ne * Me + re) * Re + Ye
+     function Rt(tt) {
+       return tt instanceof Uint8Array && (!Lt() || !Buffer.isBuffer(tt))
+     }
+ 
+     function At(tt) {
+       return tt instanceof ArrayBuffer
+     }
+ 
+     function bt(tt) {
+       return !!Lt() && Buffer.isBuffer(tt)
+     }
+     var Ut = ht(44253).e,
+       Gt = ht(44256).d,
+       et = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     pt.d = function(tt) {
+       if (!Rt(tt) && !At(tt) && !bt(tt)) throw new TypeError(et);
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L20-L32` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L40-L41) · [Before (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L20-L32)

```diff
-   39704: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => le,
-       g: () => Re,
-       i: () => Me,
-       m: () => ae,
-       p: () => oe,
-       t: () => re,
-       v: () => Ye,
-       z: () => ne
-     });
-     je(4976);
-     je(39710);
+   44256: (tt, pt) => {
+     var ht = new Array(15);
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L34` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L43-L45) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L34)

```diff
-     function le(ee) {}
+     function Lt(tt, pt) {
+       return 506832829 * tt >>> pt
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L36` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L47-L49) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L36)

```diff
-     function Me(ee) {}
+     function Rt(tt, pt) {
+       return tt[pt] + (tt[pt + 1] << 8) + (tt[pt + 2] << 16) + (tt[pt + 3] << 24)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L38` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L51-L53) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L38)

```diff
-     function ae(ee) {}
+     function At(tt, pt, ht) {
+       return tt[pt] === tt[ht] && tt[pt + 1] === tt[ht + 1] && tt[pt + 2] === tt[ht + 2] && tt[pt + 3] === tt[ht + 3]
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L40` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L55-L61) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L40)

```diff
-     function Re(ee) {}
+     function bt(tt, pt, ht, Lt, Rt) {
+       return ht <= 60 ? (Lt[Rt] = ht - 1 << 2, Rt += 1) : ht < 256 ? (Lt[Rt] = 240, Lt[Rt + 1] = ht - 1, Rt += 2) : (Lt[Rt] = 244, Lt[Rt + 1] = ht - 1 & 255, Lt[Rt + 2] = ht - 1 >>> 8, Rt += 3),
+         function(tt, pt, ht, Lt, Rt) {
+           var At;
+           for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
+         }(tt, pt, Lt, Rt, ht), Rt + ht
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L42` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L63-L65) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L42)

```diff
-     function ne(ee) {}
+     function Ut(tt, pt, ht, Lt) {
+       return Lt < 12 && ht < 2048 ? (tt[pt] = 1 + (Lt - 4 << 2) + (ht >>> 8 << 5), tt[pt + 1] = 255 & ht, pt + 2) : (tt[pt] = 2 + (Lt - 1 << 2), tt[pt + 1] = 255 & ht, tt[pt + 2] = ht >>> 8, pt + 3)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L44` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L67-L70) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L44)

```diff
-     function Ye(ee, Qe, je) {}
+     function Gt(tt, pt, ht, Lt) {
+       for (; Lt >= 68;) pt = Ut(tt, pt, ht, 64), Lt -= 64;
+       return Lt > 64 && (pt = Ut(tt, pt, ht, 60), Lt -= 60), Ut(tt, pt, ht, Lt)
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L46` → after: `L72-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L72-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L72-L106) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L46)

```diff
-     function re(ee) {}
+     function et(tt, pt, Ut, et, kt) {
+       for (var mt = 1; 1 << mt <= Ut && mt <= 14;) mt += 1;
+       var Tt = 32 - (mt -= 1);
+       "undefined" === typeof ht[mt] && (ht[mt] = new Uint16Array(1 << mt));
+       var Ot, rt = ht[mt];
+       for (Ot = 0; Ot < rt.length; Ot++) rt[Ot] = 0;
+       var ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = pt + Ut,
+         Ct = pt,
+         jt = pt,
+         lt = !0;
+       if (Ut >= 15)
+         for (ft = Mt - 15, it = Lt(Rt(tt, pt += 1), Tt); lt;) {
+           It = 32, qt = pt;
+           do {
+             if (Kt = it, Qt = It >>> 5, It += 1, qt = (pt = qt) + Qt, pt > ft) {
+               lt = !1;
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L48` → after: `L108-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L108-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L108-L126) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L48)

```diff
-     function oe(ee) {}
+     function kt(tt) {
+       this.array = tt
+     }
+     kt.prototype.maxCompressedLength = function() {
+       var tt = this.array.length;
+       return 32 + tt + Math.floor(tt / 6)
+     }, kt.prototype.compressToBuffer = function(tt) {
+       var pt, ht = this.array,
+         Lt = ht.length,
+         Rt = 0,
+         At = 0;
+       for (At = function(tt, pt, ht) {
+           do {
+             pt[ht] = 127 & tt, (tt >>>= 7) > 0 && (pt[ht] += 128), ht += 1
+           } while (tt > 0);
+           return ht
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L50-L166` → after: `L128-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L128-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L128-L138) · [Before (L50-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L50-L166)

```diff
-   39691: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ve,
-       d: () => Ne,
-       g: () => Ve,
-       j: () => ze,
-       n: () => Xe,
-       q: () => Ue,
-       r: () => qe,
-       v: () => ce,
-       z: () => me,
-       D: () => pe,
-       F: () => Be,
-       J: () => de,
-       M: () => Ge,
-       O: () => Ie,
- ... (101 more removed lines; see GitHub link above)
+   44253: (tt, pt) => {
+     var ht = [0, 255, 65535, 16777215, 4294967295];
+ 
+     function Lt(tt, pt, ht, Lt, Rt) {
+       var At;
+       for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
+     }
+ 
+     function Rt(tt, pt, ht, Lt) {
+       var Rt;
+       for (Rt = 0; Rt < Lt; Rt++) tt[pt + Rt] = tt[pt - ht + Rt]
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L171-L174` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L142) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L171-L174)

```diff
-       if (0 === ee) return ne;
-       const Qe = new ae.e(le.Xb);
-       for (let je = 0; je < le.Xb; je++) Qe[je] = ee >>> 8 * je & 255;
-       return Qe
+       this.array = tt, this.pos = 0
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L176-L194` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L144-L148) · [Before (L176-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L176-L194)

```diff
-     class re {
-       constructor(ee, Qe) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Re(Qe, {
-           ptr: () => ee.gi(),
-           capacity: () => ee.Une(),
-           reserve: Qe => ee.aYe(Qe)
-         }), this.net = new Re(Qe, {
-           ptr: () => ee.dne(),
-           capacity: () => ee.bne(),
-           reserve: Qe => ee.RYe(Qe)
-         }), this.worker = new Re(Qe, {
-           ptr: () => ee.qYe(),
-           capacity: () => ee.UYe(),
-           reserve: Qe => ee.nYe(Qe)
-         }), this.cmd = new Re(Qe, {
-           ptr: () => ee.fne(),
- ... (3 more removed lines; see GitHub link above)
+     At.prototype.readUncompressedLength = function() {
+       for (var tt, pt, ht = 0, Lt = 0; Lt < 32 && this.pos < this.array.length;) {
+         if (tt = this.array[this.pos], this.pos += 1, (pt = 127 & tt) << Lt >>> Lt !== pt) return -1;
+         if (ht |= pt << Lt, tt < 128) return ht;
+         Lt += 7
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L196-L232` → after: `L150-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L150-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L150-L182) · [Before (L196-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L196-L232)

```diff
-       reset(ee, Qe, je) {
-         this.input.consume(ee), this.worker.consume(Qe), this.cmd.consume(je)
-       }
-     }
-     var oe = je(5154),
-       Ke = je(39333),
-       ie = je(3852),
-       Ae = je(6827),
-       we = je(39718);
-     const fe = 1 << 24,
-       Ne = "coreFrame",
-       Pe = "fatalStatus",
-       me = "otherCall",
-       pe = "coreRings",
-       ce = "netIn",
-       ve = "abi",
- ... (21 more removed lines; see GitHub link above)
+       return -1
+     }, At.prototype.uncompressToBuffer = function(tt) {
+       for (var pt, At, bt, Ut, Gt = this.array, et = Gt.length, kt = this.pos, mt = 0; kt < Gt.length;)
+         if (pt = Gt[kt], kt += 1, 0 === (3 & pt)) {
+           if ((At = 1 + (pt >>> 2)) > 60) {
+             if (kt + 3 >= et) return !1;
+             bt = At - 60, At = 1 + ((At = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24)) & ht[bt]), kt += bt
+           }
+           if (kt + At > et) return !1;
+           Lt(Gt, kt, tt, mt, At), kt += At, mt += At
+         } else {
+           switch (3 & pt) {
+             case 1:
+               At = 4 + (pt >>> 2 & 7), Ut = Gt[kt] + (pt >>> 5 << 8), kt += 1;
+               break;
+             case 2:
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L234` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L184-L192) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L234)

```diff
-           null === (ne = Qe.mesh) || void 0 === ne || ne.take(je, Me, ae)
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+             (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
+           }
+           var bt = Rt.URL || Rt.webkitURL,
+             Ut = bt.createObjectURL(At),
+             Gt = new Rt[pt](Ut, ht);
+           return bt.revokeObjectURL(Ut), Gt
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L236` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L194) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L236)

```diff
-           ee.crash(qe, Ye)
+           return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L238-L248` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L196-L198) · [Before (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L238-L248)

```diff
-       }))
-     }
-     const We = 1048576;
- 
-     function Ce(ee, Qe) {
-       let je = !1;
-       const le = () => {
-         je = !1, Qe()
-       };
-       return () => {
-         !je && ee.cursor >= We && (je = !0, queueMicrotask(le))
+       } catch (et) {
+         if (!Lt) throw Error("Inline worker is not supported");
+         return new Rt[pt](Lt, ht)
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L251-L265` → after: `L201-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L201-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L201-L245) · [Before (L251-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L251-L265)

```diff
-     const ye = new Set([Pe, me, Ge, qe]);
- 
-     function Ie(ee) {
-       return Te.has(ee.site) ? ee.error instanceof WebAssembly.RuntimeError || (0, Me.l)(ee.error) : !ye.has(ee.site) && ee.error instanceof Error
-     }
-     const He = "events",
-       se = [],
-       be = "debugLog",
-       de = "terrainTextures",
-       ke = "sunShadowTextures",
-       Oe = "joinWarm",
-       Xe = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
+   },
+   44406: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       c: () => Rt,
+       e: () => et,
+       f: () => Ot,
+       i: () => bt,
+       j: () => rt
+     });
+     var Lt = ht(44408);
+     const Rt = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       At = [-1, 1, 2, 3, 4, 5, 6, 8],
+       bt = tt => {
+         if (!tt || tt.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const pt = new Lt.b(tt),
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L267-L282` → after: `L247-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L247-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L247-L301) · [Before (L267-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L267-L282)

```diff
-       xe = new TextDecoder;
- 
-     function Ee(ee, Qe) {
-       const {
-         site: je,
-         error: Me,
-         header: ae
-       } = ee, Re = ae ? (0, le.fe)(ae.lastError) : "noFrame", ne = `CORE-${je===Pe?Re:je}`, Ye = null === Me || void 0 === Me ? "" : ` ${(0,Ke.h)(Me)}`, re = {
-         site: je,
-         wasmBuild: Qe.wasm,
-         clientVersion: Qe.client
-       };
-       return ae && (re.status = String(ae.status), re.lastError = Re, re.lastErrorCode = String(ae.lastError), re.lastErrorDetail = String(ae.lastErrorDetail), re.errorCount = String(ae.errorCount), re.frameIndex = String(ae.frameIndex), re.tickIndex = String(ae.tickIndex)), {
-         code: ne,
-         message: `core ${je}, last error ${Re};${Ye}`,
-         details: re
+       Ut = tt => {
+         const pt = tt.readBits(5);
+         return 31 === pt ? 32 + tt.readBits(6) : pt
+       },
+       Gt = tt => {
+         const pt = tt.readBits(4);
+         return 15 === pt ? {
+           frequencyIndex: pt,
+           sampleRate: tt.readBits(24)
+         } : {
+           frequencyIndex: pt,
+           sampleRate: pt < Rt.length ? Rt[pt] : null
+         }
+       },
+       et = tt => {
+         const pt = 5 === tt.objectType || 29 === tt.objectType,
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L284` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L303-L307) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L284)

```diff
-     }
+   },
+   44408: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt
+     });
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L286-L306` → after: `L309-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L309-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/270.js#L309-L473) · [Before (L286-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/270.js#L286-L306)

```diff
-       constructor(ee, Qe, je) {
-         let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = ee, this.memory = Qe, this.handlers = je, this.webGpu = le, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: se,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new re(ee, Qe)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
-       }
- ... (5 more removed lines; see GitHub link above)
+       constructor(tt) {
+         this.bytes = tt, this.pos = 0
+       }
+       seekToByte(tt) {
+         this.pos = 8 * tt
+       }
+       readBit() {
+         const tt = Math.floor(this.pos / 8),
+           pt = this.bytes[tt] ?? 0,
+           ht = 7 - (7 & this.pos),
+           Lt = (pt & 1 << ht) >> ht;
+         return this.pos++, Lt
+       }
+       readBits(tt) {
+         if (1 === tt) return this.readBit();
+         let pt = 0;
+ ... (149 more added lines; see GitHub link above)
```
